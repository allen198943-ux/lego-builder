import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './styles.css';
import {
  GRID_SIZE,
  STUD_SIZE,
  PLATE_HEIGHT,
  LEGO_COLORS,
  SCENES,
  BRICK_TYPES,
  BRICK_MAP,
  getEffectiveSize,
  gridToWorldCenter,
  createBrickMesh,
  getBrickIconSVG,
} from './bricks.js';
import { BLUEPRINTS } from './blueprints.js';
import { sound } from './sound.js';

const AUTOSAVE_KEY = 'lego_studio_autosave_v1';
const GALLERY_KEY = 'lego_studio_gallery_v1';
const MAX_HISTORY = 60;

// ==================== APPLICATION STATE ====================
const state = {
  mode: 'build', // 'build' | 'delete' | 'paint'
  category: 'classic',
  selectedBrick: 'brick_2x4',
  selectedColor: LEGO_COLORS[0].hex,
  rotation: 0, // 0, 1, 2, 3 (x 90 deg)
  sceneIndex: 0,
  soundEnabled: true,

  // Placed bricks
  bricks: new Map(), // id -> { id, type, color, gx, gy, gz, rot, mesh, anim }
  occupancy: new Map(), // "x,y,z" -> brickId
  nextId: 1,

  // Undo / Redo snapshots
  history: [],
  historyIndex: -1,

  // Blueprint Guide Mode
  activeGuide: null, // { blueprint, ghosts: Map<index, { def, mesh, placed }> }

  // Active particle bursts & pop animations
  particles: [],
  popAnims: [],
};

// ==================== THREE.JS SCENE SETUP ====================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  42,
  window.innerWidth / window.innerHeight,
  0.1,
  300
);
camera.position.set(16, 15, 19);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true, // enables instant Snapshot & Gallery thumbnails
  powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 2.2, 0);
controls.minDistance = 8;
controls.maxDistance = 48;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.rotateSpeed = 0.72;
controls.zoomSpeed = 0.9;
controls.panSpeed = 0.75;
// Explicit touch mapping for iPad ergonomics
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN,
};

// ==================== LIGHTING ====================
const hemiLight = new THREE.HemisphereLight('#ffffff', '#cbd5e1', 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#fffbeb', 1.35);
sunLight.position.set(18, 28, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 80;
const d = 18;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight('#dbeafe', 0.45);
fillLight.position.set(-16, 14, -14);
scene.add(fillLight);

// ==================== BASEPLATE, SKY & STARS ====================
const baseplateGroup = new THREE.Group();
scene.add(baseplateGroup);

// Main baseplate slab (top at y = 0)
const plateThickness = 0.65;
const plateMat = new THREE.MeshStandardMaterial({
  color: '#22c55e',
  roughness: 0.34,
  metalness: 0.04,
});
const plateEdgeMat = new THREE.MeshStandardMaterial({
  color: '#15803d',
  roughness: 0.42,
  metalness: 0.04,
});

const baseplateMesh = new THREE.Mesh(
  new THREE.BoxGeometry(GRID_SIZE * STUD_SIZE, plateThickness, GRID_SIZE * STUD_SIZE),
  plateMat
);
baseplateMesh.position.y = -plateThickness / 2;
baseplateMesh.receiveShadow = true;
baseplateMesh.name = 'baseplate';
baseplateGroup.add(baseplateMesh);

// Decorative outer border rim
const borderMesh = new THREE.Mesh(
  new THREE.BoxGeometry(GRID_SIZE * STUD_SIZE + 0.7, plateThickness * 0.86, GRID_SIZE * STUD_SIZE + 0.7),
  plateEdgeMat
);
borderMesh.position.y = -plateThickness / 2 - 0.05;
borderMesh.receiveShadow = true;
baseplateGroup.add(borderMesh);

// Ground table plane beneath baseplate
const tableMat = new THREE.MeshStandardMaterial({
  color: '#f0fdf4',
  roughness: 0.9,
  metalness: 0.0,
});
const tableMesh = new THREE.Mesh(new THREE.CircleGeometry(90, 48), tableMat);
tableMesh.rotation.x = -Math.PI / 2;
tableMesh.position.y = -plateThickness - 0.02;
tableMesh.receiveShadow = true;
baseplateGroup.add(tableMesh);

// 400 crisp baseplate studs rendered in 1 InstancedMesh draw call!
const baseStudGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.16, 14);
const baseStuds = new THREE.InstancedMesh(baseStudGeo, plateMat, GRID_SIZE * GRID_SIZE);
baseStuds.receiveShadow = true;
const dummy = new THREE.Object3D();
let sIdx = 0;
for (let gx = 0; gx < GRID_SIZE; gx++) {
  for (let gz = 0; gz < GRID_SIZE; gz++) {
    dummy.position.set(
      (gx + 0.5 - GRID_SIZE / 2) * STUD_SIZE,
      0.08,
      (gz + 0.5 - GRID_SIZE / 2) * STUD_SIZE
    );
    dummy.updateMatrix();
    baseStuds.setMatrixAt(sIdx++, dummy.matrix);
  }
}
baseStuds.instanceMatrix.needsUpdate = true;
baseplateGroup.add(baseStuds);

// Subtle stud grid helper lines (very faint so kids can count studs cleanly)
const gridLines = new THREE.GridHelper(GRID_SIZE * STUD_SIZE, GRID_SIZE, '#000000', '#000000');
gridLines.position.y = 0.008;
gridLines.material.transparent = true;
gridLines.material.opacity = 0.075;
baseplateGroup.add(gridLines);

// Space starfield (only visible in Space theme)
const starCount = 420;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const r = 55 + Math.random() * 65;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.random() * Math.PI * 0.55;
  starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  starPositions[i * 3 + 1] = r * Math.cos(phi) + 4;
  starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMat = new THREE.PointsMaterial({
  color: '#ffffff',
  size: 0.65,
  transparent: true,
  opacity: 0.9,
});
const starField = new THREE.Points(starGeo, starMat);
starField.visible = false;
scene.add(starField);

// Groups for bricks, guide ghosts, and hover ghost
const bricksGroup = new THREE.Group();
scene.add(bricksGroup);

const guideGroup = new THREE.Group();
scene.add(guideGroup);

let hoverGhost = null;

function createSkyTexture(topHex, bottomHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.62, bottomHex);
  grad.addColorStop(1, bottomHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function applySceneTheme(index) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  const theme = SCENES[state.sceneIndex];
  scene.background = createSkyTexture(theme.skyTop, theme.skyBottom);
  scene.fog = new THREE.Fog(theme.fogColor, 46, 118);
  plateMat.color.set(theme.plateColor);
  plateEdgeMat.color.set(theme.plateEdgeColor);
  tableMat.color.set(theme.tableColor);
  hemiLight.intensity = theme.ambientIntensity;
  sunLight.color.set(theme.sunColor);
  starField.visible = theme.stars;

  document.getElementById('scene-icon').textContent = theme.icon;
}

// ==================== OCCUPANCY & BRICK ENGINE ====================
function cellKey(x, y, z) {
  return `${x},${y},${z}`;
}

function getBrickCells(type, gx, gy, gz, rot) {
  const { ew, ed, h } = getEffectiveSize(type, rot);
  const cells = [];
  for (let x = gx; x < gx + ew; x++) {
    for (let z = gz; z < gz + ed; z++) {
      for (let y = gy; y < gy + h; y++) {
        cells.push([x, y, z]);
      }
    }
  }
  return cells;
}

function isInsideGrid(type, gx, gy, gz, rot) {
  const { ew, ed } = getEffectiveSize(type, rot);
  return gx >= 0 && gz >= 0 && gy >= 0 && gx + ew <= GRID_SIZE && gz + ed <= GRID_SIZE && gy <= 45;
}

function canPlace(type, gx, gy, gz, rot) {
  if (!isInsideGrid(type, gx, gy, gz, rot)) return false;
  const cells = getBrickCells(type, gx, gy, gz, rot);
  for (const [x, y, z] of cells) {
    if (state.occupancy.has(cellKey(x, y, z))) return false;
  }
  return true;
}

function addBrickInternal(data, animate = true) {
  const { type, color, gx, gy, gz, rot } = data;
  if (!BRICK_MAP[type]) return null;
  if (!canPlace(type, gx, gy, gz, rot)) return null;

  const id = state.nextId++;
  const { ew, ed } = getEffectiveSize(type, rot);
  const mesh = createBrickMesh(type, color);
  const pos = gridToWorldCenter(gx, gy, gz, ew, ed);
  mesh.position.copy(pos);
  mesh.rotation.y = -rot * (Math.PI / 2);

  // Tag every child mesh with brickId for instant raycasting
  mesh.userData.brickId = id;
  mesh.traverse((child) => {
    child.userData.brickId = id;
  });

  bricksGroup.add(mesh);

  const record = { id, type, color, gx, gy, gz, rot, mesh };
  state.bricks.set(id, record);

  const cells = getBrickCells(type, gx, gy, gz, rot);
  for (const [x, y, z] of cells) {
    state.occupancy.set(cellKey(x, y, z), id);
  }

  if (animate) {
    mesh.scale.set(0.3, 0.3, 0.3);
    mesh.position.y = pos.y + 0.7;
    state.popAnims.push({
      mesh,
      targetY: pos.y,
      t: 0,
    });
  }

  updateBrickCounter();
  return record;
}

function removeBrickInternal(id, withBurst = true) {
  const record = state.bricks.get(id);
  if (!record) return false;

  if (withBurst) {
    spawnBurst(record.mesh.position, record.color);
  }

  const cells = getBrickCells(record.type, record.gx, record.gy, record.gz, record.rot);
  for (const [x, y, z] of cells) {
    if (state.occupancy.get(cellKey(x, y, z)) === id) {
      state.occupancy.delete(cellKey(x, y, z));
    }
  }

  bricksGroup.remove(record.mesh);
  state.bricks.delete(id);
  updateBrickCounter();
  return true;
}

function recolorBrickInternal(id, newHex) {
  const record = state.bricks.get(id);
  if (!record || record.color === newHex) return false;

  const { type, gx, gy, gz, rot } = record;
  const { ew, ed } = getEffectiveSize(type, rot);
  const pos = gridToWorldCenter(gx, gy, gz, ew, ed);

  bricksGroup.remove(record.mesh);
  const newMesh = createBrickMesh(type, newHex);
  newMesh.position.copy(pos);
  newMesh.rotation.y = -rot * (Math.PI / 2);
  newMesh.userData.brickId = id;
  newMesh.traverse((c) => (c.userData.brickId = id));
  bricksGroup.add(newMesh);

  record.color = newHex;
  record.mesh = newMesh;

  // Cute bounce
  newMesh.scale.set(1.12, 0.88, 1.12);
  state.popAnims.push({ mesh: newMesh, targetY: pos.y, t: 0.35 });
  return true;
}

function clearAllBricksInternal() {
  for (const record of state.bricks.values()) {
    bricksGroup.remove(record.mesh);
  }
  state.bricks.clear();
  state.occupancy.clear();
  updateBrickCounter();
}

function serializeBricks() {
  return Array.from(state.bricks.values()).map(({ type, color, gx, gy, gz, rot }) => ({
    type,
    color,
    gx,
    gy,
    gz,
    rot,
  }));
}

function restoreBricks(list, animate = false) {
  clearAllBricksInternal();
  for (const item of list) {
    addBrickInternal(item, animate);
  }
  syncGuideProgress();
  saveAutoSave();
}

// ==================== HISTORY (UNDO / REDO) ====================
function pushHistory() {
  const snapshot = serializeBricks();
  state.history = state.history.slice(0, state.historyIndex + 1);
  state.history.push(snapshot);
  if (state.history.length > MAX_HISTORY) {
    state.history.shift();
  }
  state.historyIndex = state.history.length - 1;
  updateHistoryButtons();
  saveAutoSave();
}

function undo() {
  if (state.historyIndex <= 0) return;
  state.historyIndex--;
  restoreBricks(state.history[state.historyIndex], false);
  sound.playTick();
  updateHistoryButtons();
}

function redo() {
  if (state.historyIndex >= state.history.length - 1) return;
  state.historyIndex++;
  restoreBricks(state.history[state.historyIndex], false);
  sound.playTick();
  updateHistoryButtons();
}

function updateHistoryButtons() {
  document.getElementById('btn-undo').disabled = state.historyIndex <= 0;
  document.getElementById('btn-redo').disabled = state.historyIndex >= state.history.length - 1;
}

function saveAutoSave() {
  try {
    const payload = {
      sceneIndex: state.sceneIndex,
      bricks: serializeBricks(),
    };
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

// ==================== PARTICLES & CONFETTI ====================
const burstGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);

function spawnBurst(origin, hex) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.35 });
  for (let i = 0; i < 9; i++) {
    const p = new THREE.Mesh(burstGeo, mat);
    p.position.set(
      origin.x + (Math.random() - 0.5) * 0.7,
      origin.y + 0.5 + Math.random() * 0.5,
      origin.z + (Math.random() - 0.5) * 0.7
    );
    scene.add(p);
    state.particles.push({
      mesh: p,
      vx: (Math.random() - 0.5) * 6,
      vy: 3.5 + Math.random() * 4,
      vz: (Math.random() - 0.5) * 6,
      life: 0.55,
    });
  }
}

// Rainbow 2D Confetti for Blueprint Completion!
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();

function launchConfetti() {
  const colors = ['#e11d48', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#f97316'];
  confettiPieces = [];
  for (let i = 0; i < 130; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 240,
      w: 8 + Math.random() * 7,
      h: 5 + Math.random() * 5,
      color: colors[i % colors.length],
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
    });
  }
}

function updateConfetti() {
  if (confettiPieces.length === 0) return;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = 0;
  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y < confettiCanvas.height + 30) {
      alive++;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();
    }
  }
  if (alive === 0) {
    confettiPieces = [];
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// ==================== BLUEPRINT GUIDE ENGINE ====================
function clearGuide() {
  while (guideGroup.children.length > 0) {
    guideGroup.remove(guideGroup.children[0]);
  }
  state.activeGuide = null;
  document.getElementById('guide-banner').classList.add('hidden');
}

function startBlueprintGuide(bp) {
  clearGuide();
  clearAllBricksInternal();
  pushHistory();

  const themeIdx = SCENES.findIndex((s) => s.id === bp.scene);
  if (themeIdx >= 0) applySceneTheme(themeIdx);

  const items = bp.bricks.map((def, idx) => ({
    idx,
    def,
    placed: false,
    mesh: null,
  }));

  state.activeGuide = {
    blueprint: bp,
    items,
    won: false,
  };

  document.getElementById('guide-title').textContent = `${bp.emoji} ${bp.name}`;
  document.getElementById('guide-banner').classList.remove('hidden');

  setMode('build');
  syncGuideProgress();
  autoSelectNextGuideBrick(false);
  fitCameraToBricks(bp.bricks);
  showToast(`开始拼搭「${bp.name}」！点发光的半透明积木就能拼上去哦！`);
}

function loadBlueprintInstant(bp) {
  clearGuide();
  const themeIdx = SCENES.findIndex((s) => s.id === bp.scene);
  if (themeIdx >= 0) applySceneTheme(themeIdx);

  clearAllBricksInternal();
  const stepDelay = Math.min(28, Math.max(12, Math.floor(1100 / Math.max(1, bp.bricks.length))));
  // Staggered cheerful drop-in
  bp.bricks.forEach((b, i) => {
    setTimeout(() => {
      addBrickInternal(b, true);
      if (i % 5 === 0) sound.playSnap(0.95 + (i % 5) * 0.06);
      if (i === bp.bricks.length - 1) {
        pushHistory();
      }
    }, i * stepDelay);
  });

  fitCameraToBricks(bp.bricks);
  showToast(`已打开「${bp.name}」（共 ${bp.bricks.length} 块）！你可以自由改造它哦！`);
}

function isGuideItemSatisfied(def) {
  // Check if every cell of this guide brick is occupied by placed brick(s)
  const cells = getBrickCells(def.type, def.gx, def.gy, def.gz, def.rot);
  for (const [x, y, z] of cells) {
    if (!state.occupancy.has(cellKey(x, y, z))) return false;
  }
  return true;
}

function syncGuideProgress() {
  if (!state.activeGuide) return;
  const { items, blueprint } = state.activeGuide;

  // Clear old ghost meshes
  while (guideGroup.children.length > 0) {
    guideGroup.remove(guideGroup.children[0]);
  }

  let completed = 0;
  let minUnplacedGy = Infinity;

  for (const item of items) {
    item.placed = isGuideItemSatisfied(item.def);
    item.mesh = null;
    if (item.placed) {
      completed++;
    } else if (item.def.gy < minUnplacedGy) {
      minUnplacedGy = item.def.gy;
    }
  }

  // Show current layer's unplaced bricks as glowing clickable ghosts!
  if (minUnplacedGy < Infinity) {
    for (const item of items) {
      if (item.placed) continue;
      if (item.def.gy === minUnplacedGy) {
        const { type, color, gx, gy, gz, rot } = item.def;
        const { ew, ed } = getEffectiveSize(type, rot);
        const ghostMesh = createBrickMesh(type, color, { guide: true });
        ghostMesh.position.copy(gridToWorldCenter(gx, gy, gz, ew, ed));
        ghostMesh.rotation.y = -rot * (Math.PI / 2);
        ghostMesh.userData.guideIndex = item.idx;
        ghostMesh.traverse((c) => (c.userData.guideIndex = item.idx));
        guideGroup.add(ghostMesh);
        item.mesh = ghostMesh;
      }
    }
  }

  const total = items.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  document.getElementById('guide-progress-fill').style.width = `${pct}%`;
  document.getElementById('guide-count').textContent = `${completed} / ${total}`;

  if (completed === total && total > 0 && !state.activeGuide.won) {
    state.activeGuide.won = true;
    sound.playWin();
    launchConfetti();
    document.getElementById('win-message').textContent =
      `你成功完成了「${blueprint.emoji} ${blueprint.name}」（共 ${total} 块积木）！你真是个小小乐高大师！`;
    setTimeout(() => {
      openModal('modal-win');
    }, 350);
  }
}

function autoSelectNextGuideBrick(notify = true) {
  if (!state.activeGuide) return;
  const next = state.activeGuide.items.find((it) => !it.placed && it.mesh);
  if (!next) return;
  const def = next.def;
  const brickMeta = BRICK_MAP[def.type];
  if (brickMeta) {
    state.category = brickMeta.cat;
    state.selectedBrick = def.type;
    state.selectedColor = def.color;
    state.rotation = def.rot;
    setMode('build');
    renderCategoryTabs();
    renderColorBar();
    renderBrickTray();
    updateRotateLabel();
    rebuildHoverGhost();
    if (notify) {
      sound.playTick();
      showToast(`已帮你选好：${brickMeta.name}！点发光的位置放上去吧！`);
    }
  }
}

// ==================== SMART PLACEMENT & RAYCASTING ====================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

function setNDCFromEvent(ev) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
}

function computePlacementFromHit(hit, type, rot) {
  const { ew, ed, h } = getEffectiveSize(type, rot);
  const worldNormal = hit.face.normal
    .clone()
    .transformDirection(hit.object.matrixWorld)
    .normalize();

  // Slightly step outside the hit surface
  const p = hit.point.clone().addScaledVector(worldNormal, 0.08);
  const hitBrickId = hit.object.userData.brickId;
  const hitBrick = hitBrickId ? state.bricks.get(hitBrickId) : null;

  // Convert world point to fractional grid stud indices
  const fx = p.x / STUD_SIZE + GRID_SIZE / 2;
  const fz = p.z / STUD_SIZE + GRID_SIZE / 2;

  let gy = 0;
  if (hitBrick) {
    if (worldNormal.y > 0.5) {
      gy = hitBrick.gy + BRICK_MAP[hitBrick.type].h;
    } else if (worldNormal.y < -0.5) {
      gy = Math.max(0, hitBrick.gy - h);
    } else {
      gy = hitBrick.gy;
    }
  } else {
    gy = 0;
  }

  let gx = Math.round(fx - ew / 2);
  let gz = Math.round(fz - ed / 2);

  // Align flush when tapping the side of an existing brick
  if (hitBrick && Math.abs(worldNormal.y) <= 0.5) {
    const { ew: hew, ed: hed } = getEffectiveSize(hitBrick.type, hitBrick.rot);
    if (worldNormal.x > 0.5) {
      gx = hitBrick.gx + hew;
    } else if (worldNormal.x < -0.5) {
      gx = hitBrick.gx - ew;
    } else if (worldNormal.z > 0.5) {
      gz = hitBrick.gz + hed;
    } else if (worldNormal.z < -0.5) {
      gz = hitBrick.gz - ed;
    }
  }

  // Clamp cleanly to board boundaries
  gx = Math.max(0, Math.min(GRID_SIZE - ew, gx));
  gz = Math.max(0, Math.min(GRID_SIZE - ed, gz));

  // 1. Exact spot
  if (canPlace(type, gx, gy, gz, rot)) {
    return { gx, gy, gz };
  }

  // 2. Gentle ±1 stud nudge if finger tapped near a wall
  const offsets = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
  ];
  for (const [dx, dz] of offsets) {
    const nx = Math.max(0, Math.min(GRID_SIZE - ew, gx + dx));
    const nz = Math.max(0, Math.min(GRID_SIZE - ed, gz + dz));
    if (canPlace(type, nx, gy, nz, rot)) {
      return { gx: nx, gy, gz: nz };
    }
  }

  // 3. Stack directly above the obstacle so tapping never feels stuck
  for (let lift = gy + 1; lift <= gy + 9; lift++) {
    if (canPlace(type, gx, lift, gz, rot)) {
      return { gx, gy: lift, gz };
    }
  }

  return null;
}

function handleTap(ev) {
  hideTouchHint();
  setNDCFromEvent(ev);
  raycaster.setFromCamera(pointerNDC, camera);

  // DELETE MODE
  if (state.mode === 'delete') {
    const hits = raycaster.intersectObjects(bricksGroup.children, true);
    if (hits.length > 0) {
      const id = hits[0].object.userData.brickId;
      if (id && removeBrickInternal(id, true)) {
        sound.playDelete();
        syncGuideProgress();
        pushHistory();
      }
    }
    return;
  }

  // PAINT MODE
  if (state.mode === 'paint') {
    const hits = raycaster.intersectObjects(bricksGroup.children, true);
    if (hits.length > 0) {
      const id = hits[0].object.userData.brickId;
      if (id && recolorBrickInternal(id, state.selectedColor)) {
        sound.playPaint();
        pushHistory();
      }
    }
    return;
  }

  // BUILD MODE: first check if tapping a glowing Blueprint Guide ghost!
  if (state.activeGuide && guideGroup.children.length > 0) {
    const guideHits = raycaster.intersectObjects(guideGroup.children, true);
    if (guideHits.length > 0) {
      const gIdx = guideHits[0].object.userData.guideIndex;
      const item = state.activeGuide.items[gIdx];
      if (item && !item.placed) {
        const def = item.def;
        // If holding the right shape, place in kid's chosen color (or guide color)!
        if (state.selectedBrick === def.type) {
          const placed = addBrickInternal(
            {
              type: def.type,
              color: state.selectedColor,
              gx: def.gx,
              gy: def.gy,
              gz: def.gz,
              rot: def.rot,
            },
            true
          );
          if (placed) {
            sound.playStepMatch();
            syncGuideProgress();
            pushHistory();
            // Auto-switch to the next needed piece smoothly if current type is no longer on this layer
            const stillNeedsSame = state.activeGuide.items.some(
              (it) => !it.placed && it.mesh && it.def.type === state.selectedBrick
            );
            if (!stillNeedsSame) {
              autoSelectNextGuideBrick(false);
            }
            return;
          }
        } else {
          // Friendly nudge to switch to the required brick shape!
          const needed = BRICK_MAP[def.type];
          sound.playBlocked();
          showToast(`这里需要「${needed ? needed.name : def.type}」，点上方「✨ 帮我选积木」一键选好！`);
          const autoBtn = document.getElementById('btn-guide-auto');
          autoBtn.classList.remove('pulse');
          void autoBtn.offsetWidth;
          autoBtn.classList.add('pulse');
          return;
        }
      }
    }
  }

  // Standard Free-Build placement on existing bricks or baseplate
  const targets = [...bricksGroup.children, baseplateMesh];
  const hits = raycaster.intersectObjects(targets, true);
  if (hits.length === 0) return;

  const spot = computePlacementFromHit(hits[0], state.selectedBrick, state.rotation);
  if (!spot) {
    sound.playBlocked();
    showToast('这里放不下啦，试试转一下积木或换个位置！');
    return;
  }

  const placed = addBrickInternal(
    {
      type: state.selectedBrick,
      color: state.selectedColor,
      gx: spot.gx,
      gy: spot.gy,
      gz: spot.gz,
      rot: state.rotation,
    },
    true
  );

  if (placed) {
    sound.playSnap(0.95 + Math.random() * 0.14);
    syncGuideProgress();
    pushHistory();
  }
}

// ==================== HOVER GHOST PREVIEW (DESKTOP MOUSE) ====================
function rebuildHoverGhost() {
  if (hoverGhost) {
    scene.remove(hoverGhost);
    hoverGhost = null;
  }
  hoverGhost = createBrickMesh(state.selectedBrick, state.selectedColor, {
    ghost: true,
    opacity: 0.48,
  });
  hoverGhost.visible = false;
  scene.add(hoverGhost);
}

function updateHoverGhost(ev) {
  if (ev.pointerType !== 'mouse' || state.mode !== 'build' || !hoverGhost) {
    if (hoverGhost) hoverGhost.visible = false;
    return;
  }
  setNDCFromEvent(ev);
  raycaster.setFromCamera(pointerNDC, camera);
  const targets = [...bricksGroup.children, baseplateMesh];
  const hits = raycaster.intersectObjects(targets, true);
  if (hits.length === 0) {
    hoverGhost.visible = false;
    return;
  }
  const spot = computePlacementFromHit(hits[0], state.selectedBrick, state.rotation);
  if (!spot) {
    hoverGhost.visible = false;
    return;
  }
  const { ew, ed } = getEffectiveSize(state.selectedBrick, state.rotation);
  hoverGhost.position.copy(gridToWorldCenter(spot.gx, spot.gy, spot.gz, ew, ed));
  hoverGhost.rotation.y = -state.rotation * (Math.PI / 2);
  hoverGhost.visible = true;
}

// ==================== IPAD-SAFE POINTER / TAP DETECTOR ====================
const activePointers = new Set();
let tapCandidate = null;
let multiTouchOccurred = false;

renderer.domElement.addEventListener('pointerdown', (ev) => {
  activePointers.add(ev.pointerId);
  if (activePointers.size > 1) {
    multiTouchOccurred = true;
    tapCandidate = null;
    return;
  }
  // Only primary mouse button or touch
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;

  multiTouchOccurred = false;
  tapCandidate = {
    id: ev.pointerId,
    x: ev.clientX,
    y: ev.clientY,
    time: performance.now(),
  };
});

renderer.domElement.addEventListener('pointermove', (ev) => {
  if (tapCandidate && ev.pointerId === tapCandidate.id) {
    const dx = ev.clientX - tapCandidate.x;
    const dy = ev.clientY - tapCandidate.y;
    if (Math.hypot(dx, dy) > 14) {
      tapCandidate = null; // User is orbiting camera
    }
  }
  updateHoverGhost(ev);
});

renderer.domElement.addEventListener('pointerup', (ev) => {
  activePointers.delete(ev.pointerId);
  if (
    tapCandidate &&
    ev.pointerId === tapCandidate.id &&
    !multiTouchOccurred &&
    performance.now() - tapCandidate.time < 460
  ) {
    handleTap(ev);
  }
  tapCandidate = null;
  if (activePointers.size === 0) {
    multiTouchOccurred = false;
  }
});

renderer.domElement.addEventListener('pointercancel', (ev) => {
  activePointers.delete(ev.pointerId);
  tapCandidate = null;
});

renderer.domElement.addEventListener('pointerleave', () => {
  if (hoverGhost) hoverGhost.visible = false;
});

// ==================== CAMERA HELPERS ====================
function resetCamera() {
  camera.position.set(16, 15, 19);
  controls.target.set(0, 2.2, 0);
  controls.update();
}

function fitCameraToBricks(brickList) {
  if (!brickList || brickList.length === 0) {
    resetCamera();
    return;
  }
  let maxLayer = 0;
  for (const b of brickList) {
    const def = BRICK_MAP[b.type];
    const top = b.gy + (def ? def.h : 3);
    if (top > maxLayer) maxLayer = top;
  }
  const maxWorldY = maxLayer * PLATE_HEIGHT;
  const targetY = Math.max(2.2, maxWorldY * 0.44);
  const distScale = Math.max(1, maxWorldY / 9.5);
  camera.position.set(15.5 * distScale, Math.max(14, targetY + 8.5 * distScale), 18.5 * distScale);
  controls.target.set(0, targetY, 0);
  controls.update();
}

function orbitCameraBy(angleRad) {
  const offset = camera.position.clone().sub(controls.target);
  offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), angleRad);
  camera.position.copy(controls.target).add(offset);
  controls.update();
  sound.playTick();
}

function zoomCameraBy(factor) {
  const offset = camera.position.clone().sub(controls.target);
  const newLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
  offset.setLength(newLen);
  camera.position.copy(controls.target).add(offset);
  controls.update();
  sound.playTick();
}

// ==================== UI RENDERING & BINDINGS ====================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 2600);
}

let hintHidden = false;
function hideTouchHint() {
  if (hintHidden) return;
  hintHidden = true;
  const el = document.getElementById('touch-hint');
  el.classList.add('fade-out');
  setTimeout(() => el.classList.add('hidden'), 600);
}

function updateBrickCounter() {
  document.getElementById('brick-counter').textContent = `${state.bricks.size} 块`;
}

function updateRotateLabel() {
  document.getElementById('rotate-label').textContent = `旋转 ${state.rotation * 90}°`;
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.tool-btn[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  if (hoverGhost && mode !== 'build') {
    hoverGhost.visible = false;
  }
}

function renderColorBar() {
  const bar = document.getElementById('color-bar');
  bar.innerHTML = '';
  for (const col of LEGO_COLORS) {
    const btn = document.createElement('button');
    btn.className = 'color-swatch' + (col.hex === state.selectedColor ? ' active' : '');
    btn.style.backgroundColor = col.hex;
    btn.title = col.name;
    btn.setAttribute('aria-label', col.name);
    btn.addEventListener('click', () => {
      state.selectedColor = col.hex;
      sound.playTick();
      renderColorBar();
      renderBrickTray();
      rebuildHoverGhost();
      if (state.mode === 'delete') setMode('build');
    });
    bar.appendChild(btn);
  }
}

function renderCategoryTabs() {
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.cat === state.category);
  });
}

function renderBrickTray() {
  const tray = document.getElementById('brick-tray');
  tray.innerHTML = '';
  const filtered = BRICK_TYPES.filter((b) => b.cat === state.category);
  for (const def of filtered) {
    const card = document.createElement('button');
    card.className = 'brick-card' + (def.id === state.selectedBrick ? ' active' : '');
    card.innerHTML = `${getBrickIconSVG(def, state.selectedColor)}<span class="brick-name">${def.name}</span>`;
    card.addEventListener('click', () => {
      state.selectedBrick = def.id;
      setMode('build');
      sound.playTick();
      renderBrickTray();
      rebuildHoverGhost();
    });
    tray.appendChild(card);
  }
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) backdrop.classList.add('hidden');
  });
});

// Blueprints Modal
function renderBlueprintsModal() {
  const grid = document.getElementById('blueprint-grid');
  grid.innerHTML = '';
  for (const bp of BLUEPRINTS) {
    const card = document.createElement('div');
    card.className = 'bp-card';
    card.innerHTML = `
      <div class="bp-top">
        <span class="bp-emoji">${bp.emoji}</span>
        <span class="bp-badge">${bp.difficulty} · ${bp.bricks.length} 块</span>
      </div>
      <div class="bp-name">${bp.name}</div>
      <div class="bp-desc">${bp.desc}</div>
      <div class="bp-actions">
        <button class="bp-guide-btn">✨ 图纸拼搭</button>
        <button class="bp-load-btn">⚡ 直接打开</button>
      </div>
    `;
    card.querySelector('.bp-guide-btn').addEventListener('click', () => {
      closeModal('modal-blueprints');
      startBlueprintGuide(bp);
    });
    card.querySelector('.bp-load-btn').addEventListener('click', () => {
      closeModal('modal-blueprints');
      loadBlueprintInstant(bp);
    });
    grid.appendChild(card);
  }
}

// Gallery / LocalStorage Creations
function getGallery() {
  try {
    return JSON.parse(localStorage.getItem(GALLERY_KEY) || '[]');
  } catch {
    return [];
  }
}

function setGallery(list) {
  try {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(list));
  } catch {
    showToast('作品库空间满啦，可以先删掉一个旧作品哦！');
  }
}

function captureThumbnail() {
  if (hoverGhost) hoverGhost.visible = false;
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.7);
}

function renderGalleryModal() {
  const grid = document.getElementById('gallery-grid');
  const items = getGallery();
  if (items.length === 0) {
    grid.innerHTML = '<div class="gallery-empty">还没有保存的作品哦！搭好后输入名字点「保存当前作品」吧！</div>';
    return;
  }
  grid.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.innerHTML = `
      <img class="gallery-thumb" src="${item.thumb || ''}" alt="${item.name}" />
      <div class="gallery-body">
        <div class="gallery-name">${item.name}</div>
        <div class="gallery-meta">${item.bricks.length} 块积木 · ${item.date}</div>
        <div class="gallery-btns">
          <button class="primary-btn" style="padding:8px;font-size:13px">打开</button>
          <button class="secondary-btn" style="padding:8px;font-size:13px;color:#e11d48">删除</button>
        </div>
      </div>
    `;
    const [openBtn, delBtn] = card.querySelectorAll('button');
    openBtn.addEventListener('click', () => {
      clearGuide();
      if (typeof item.sceneIndex === 'number') applySceneTheme(item.sceneIndex);
      restoreBricks(item.bricks, true);
      pushHistory();
      closeModal('modal-gallery');
      sound.playSnap();
      showToast(`已打开作品「${item.name}」！`);
    });
    delBtn.addEventListener('click', () => {
      const next = getGallery().filter((x) => x.id !== item.id);
      setGallery(next);
      renderGalleryModal();
      sound.playDelete();
    });
    grid.appendChild(card);
  });
}

// ==================== BUTTON EVENT LISTENERS ====================
document.querySelectorAll('.tool-btn[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMode(btn.dataset.mode);
    sound.playTick();
  });
});

document.getElementById('btn-rotate').addEventListener('click', () => {
  state.rotation = (state.rotation + 1) % 4;
  updateRotateLabel();
  sound.playTick();
  showToast(`积木已旋转到 ${state.rotation * 90}°`);
});

document.getElementById('btn-undo').addEventListener('click', undo);
document.getElementById('btn-redo').addEventListener('click', redo);

document.getElementById('btn-clear').addEventListener('click', () => {
  if (state.bricks.size === 0 && !state.activeGuide) {
    showToast('底板已经是空的啦！');
    return;
  }
  openModal('modal-clear');
});

document.getElementById('btn-confirm-clear').addEventListener('click', () => {
  closeModal('modal-clear');
  clearGuide();
  clearAllBricksInternal();
  pushHistory();
  sound.playDelete();
  showToast('底板已清空，开始新的创作吧！');
});

document.getElementById('btn-blueprints').addEventListener('click', () => {
  renderBlueprintsModal();
  openModal('modal-blueprints');
  sound.playTick();
});

document.getElementById('btn-gallery').addEventListener('click', () => {
  renderGalleryModal();
  openModal('modal-gallery');
  sound.playTick();
});

document.getElementById('btn-save-now').addEventListener('click', () => {
  if (state.bricks.size === 0) {
    showToast('先搭几块积木再保存哦！');
    return;
  }
  const input = document.getElementById('save-name-input');
  const name = input.value.trim() || `我的乐高作品 #${getGallery().length + 1}`;
  const entry = {
    id: Date.now(),
    name,
    date: new Date().toLocaleDateString('zh-CN'),
    sceneIndex: state.sceneIndex,
    bricks: serializeBricks(),
    thumb: captureThumbnail(),
  };
  const list = [entry, ...getGallery()];
  setGallery(list);
  input.value = '';
  renderGalleryModal();
  sound.playStepMatch();
  showToast(`作品「${name}」已保存！`);
});

document.getElementById('btn-scene').addEventListener('click', () => {
  applySceneTheme(state.sceneIndex + 1);
  saveAutoSave();
  sound.playTick();
  showToast(`已切换场景：${SCENES[state.sceneIndex].icon} ${SCENES[state.sceneIndex].name}`);
});

document.getElementById('btn-photo').addEventListener('click', () => {
  if (hoverGhost) hoverGhost.visible = false;
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `乐高小工坊-${Date.now()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  sound.playPaint();
  showToast('📸 照片已拍好并保存！');
});

document.getElementById('btn-sound').addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  sound.setEnabled(state.soundEnabled);
  document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
  if (state.soundEnabled) sound.playTick();
});

// Guide controls
document.getElementById('btn-guide-auto').addEventListener('click', () => {
  autoSelectNextGuideBrick(true);
});

document.getElementById('btn-guide-exit').addEventListener('click', () => {
  clearGuide();
  sound.playTick();
  showToast('已退出图纸模式，现在可以自由搭建啦！');
});

document.getElementById('btn-win-keep').addEventListener('click', () => {
  closeModal('modal-win');
  clearGuide();
});

document.getElementById('btn-win-next').addEventListener('click', () => {
  closeModal('modal-win');
  renderBlueprintsModal();
  openModal('modal-blueprints');
});

// Category tabs
document.querySelectorAll('.cat-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    state.category = tab.dataset.cat;
    renderCategoryTabs();
    renderBrickTray();
    sound.playTick();
  });
});

// Camera buttons
document.getElementById('btn-cam-left').addEventListener('click', () => orbitCameraBy(Math.PI / 4));
document.getElementById('btn-cam-right').addEventListener('click', () => orbitCameraBy(-Math.PI / 4));
document.getElementById('btn-cam-in').addEventListener('click', () => zoomCameraBy(0.8));
document.getElementById('btn-cam-out').addEventListener('click', () => zoomCameraBy(1.25));
document.getElementById('btn-cam-reset').addEventListener('click', () => {
  resetCamera();
  sound.playTick();
});

// Keyboard shortcuts (helpful on Mac or iPad keyboard)
window.addEventListener('keydown', (ev) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  if (ev.key === 'r' || ev.key === 'R') {
    state.rotation = (state.rotation + 1) % 4;
    updateRotateLabel();
    sound.playTick();
  } else if (ev.key === '1') {
    setMode('build');
  } else if (ev.key === '2') {
    setMode('delete');
  } else if (ev.key === '3') {
    setMode('paint');
  } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') {
    ev.preventDefault();
    if (ev.shiftKey) redo();
    else undo();
  }
});

// Resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  resizeConfetti();
});

// ==================== ANIMATION LOOP ====================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  controls.update();

  // Gentle pulse on blueprint guide ghosts so kids easily spot where to tap!
  if (state.activeGuide && guideGroup.children.length > 0) {
    const pulse = 1 + Math.sin(elapsed * 4.2) * 0.028;
    for (const ghost of guideGroup.children) {
      ghost.scale.set(pulse, pulse, pulse);
    }
  }

  // Pop-in spring animations for placed/painted bricks
  for (let i = state.popAnims.length - 1; i >= 0; i--) {
    const anim = state.popAnims[i];
    anim.t += dt * 7.5;
    if (anim.t >= 1) {
      anim.mesh.scale.set(1, 1, 1);
      anim.mesh.position.y = anim.targetY;
      state.popAnims.splice(i, 1);
    } else {
      // Elastic ease-out overshoot
      const s = 1 + Math.sin(anim.t * Math.PI) * 0.14 * (1 - anim.t);
      const scale = Math.min(1.15, 0.3 + anim.t * 0.7) * s;
      anim.mesh.scale.set(scale, scale, scale);
      anim.mesh.position.y = anim.targetY + (1 - anim.t) * 0.45;
    }
  }

  // Delete scatter particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      scene.remove(p.mesh);
      state.particles.splice(i, 1);
    } else {
      p.vy -= 16 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += 7 * dt;
      p.mesh.rotation.y += 5 * dt;
      const sc = Math.max(0.01, p.life / 0.55);
      p.mesh.scale.setScalar(sc);
    }
  }

  updateConfetti();
  renderer.render(scene, camera);
}

// ==================== INITIALIZATION ====================
function init() {
  applySceneTheme(0);
  renderColorBar();
  renderCategoryTabs();
  renderBrickTray();
  updateRotateLabel();
  rebuildHoverGhost();

  // Restore auto-saved work, or greet with the cute Green Dinosaur starter!
  let restored = false;
  try {
    const saved = JSON.parse(localStorage.getItem(AUTOSAVE_KEY) || 'null');
    if (saved && Array.isArray(saved.bricks) && saved.bricks.length > 0) {
      if (typeof saved.sceneIndex === 'number') applySceneTheme(saved.sceneIndex);
      restoreBricks(saved.bricks, false);
      restored = true;
    }
  } catch {
    // Ignore parse errors
  }

  if (!restored) {
    // Start with the cute little dinosaur on the meadow so the 3D scene immediately delights a 7-year-old!
    const dino = BLUEPRINTS.find((b) => b.id === 'dino');
    if (dino) {
      dino.bricks.forEach((b) => addBrickInternal(b, false));
    }
  }

  pushHistory();
  animate();

  // Register Offline Service Worker so iPad can play anywhere without internet!
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

init();
