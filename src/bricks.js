import * as THREE from 'three';

export const GRID_SIZE = 20;
export const STUD_SIZE = 1.0;
export const PLATE_HEIGHT = 0.4; // 1 layer = 0.4 units; 1 standard brick = 3 layers = 1.2 units

export const LEGO_COLORS = [
  { id: 'red', name: '经典红', hex: '#e11d48' },
  { id: 'orange', name: '活力橙', hex: '#f97316' },
  { id: 'yellow', name: '阳光黄', hex: '#facc15' },
  { id: 'lime', name: '嫩草绿', hex: '#84cc16' },
  { id: 'green', name: '森林绿', hex: '#16a34a' },
  { id: 'cyan', name: '天空青', hex: '#06b6d4' },
  { id: 'blue', name: '乐高蓝', hex: '#2563eb' },
  { id: 'purple', name: '魔法紫', hex: '#9333ea' },
  { id: 'pink', name: '糖果粉', hex: '#ec4899' },
  { id: 'white', name: '纯洁白', hex: '#f8fafc' },
  { id: 'gray', name: '金属灰', hex: '#94a3b8' },
  { id: 'darkgray', name: '太空灰', hex: '#475569' },
  { id: 'brown', name: '木头棕', hex: '#92400e' },
  { id: 'black', name: '酷炫黑', hex: '#1e293b' },
];

export const SCENES = [
  {
    id: 'meadow',
    name: '绿草地',
    icon: '🌿',
    skyTop: '#60a5fa',
    skyBottom: '#e0f2fe',
    fogColor: '#dbeafe',
    plateColor: '#22c55e',
    plateEdgeColor: '#15803d',
    tableColor: '#f0fdf4',
    ambientIntensity: 0.72,
    sunColor: '#fffbeb',
    stars: false,
  },
  {
    id: 'ocean',
    name: '蓝海洋',
    icon: '🌊',
    skyTop: '#0284c7',
    skyBottom: '#bae6fd',
    fogColor: '#bae6fd',
    plateColor: '#0ea5e9',
    plateEdgeColor: '#0369a1',
    tableColor: '#e0f2fe',
    ambientIntensity: 0.75,
    sunColor: '#ffffff',
    stars: false,
  },
  {
    id: 'track',
    name: '赛车场',
    icon: '🏎️',
    skyTop: '#f59e0b',
    skyBottom: '#fef3c7',
    fogColor: '#fef3c7',
    plateColor: '#64748b',
    plateEdgeColor: '#334155',
    tableColor: '#f1f5f9',
    ambientIntensity: 0.76,
    sunColor: '#fff7ed',
    stars: false,
  },
  {
    id: 'space',
    name: '外太空',
    icon: '🌌',
    skyTop: '#0f172a',
    skyBottom: '#312e81',
    fogColor: '#1e1b4b',
    plateColor: '#334155',
    plateEdgeColor: '#1e293b',
    tableColor: '#0f172a',
    ambientIntensity: 0.65,
    sunColor: '#e0e7ff',
    stars: true,
  },
];

export const BRICK_TYPES = [
  // Classic bricks
  { id: 'brick_1x1', name: '1×1 砖', w: 1, d: 1, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_1x2', name: '1×2 砖', w: 2, d: 1, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_1x3', name: '1×3 砖', w: 3, d: 1, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_1x4', name: '1×4 砖', w: 4, d: 1, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_2x2', name: '2×2 砖', w: 2, d: 2, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_2x3', name: '2×3 砖', w: 3, d: 2, h: 3, kind: 'box', cat: 'classic' },
  { id: 'brick_2x4', name: '2×4 大砖', w: 4, d: 2, h: 3, kind: 'box', cat: 'classic' },

  // Special fun pieces
  { id: 'eye_1x1', name: '大眼睛', w: 1, d: 1, h: 3, kind: 'eye', cat: 'special' },
  { id: 'wheel_1x2', name: '赛车轮', w: 1, d: 2, h: 3, kind: 'wheel', cat: 'special' },
  { id: 'window_1x2', name: '玻璃窗', w: 2, d: 1, h: 3, kind: 'window', cat: 'special' },
  { id: 'glow_1x1', name: '发光灯', w: 1, d: 1, h: 3, kind: 'glow', cat: 'special' },
  { id: 'cone_2x2', name: '火箭头', w: 2, d: 2, h: 3, kind: 'cone', cat: 'special' },
  { id: 'cyl_1x1', name: '小圆柱', w: 1, d: 1, h: 3, kind: 'cylinder', cat: 'special' },
  { id: 'cyl_2x2', name: '大圆柱', w: 2, d: 2, h: 3, kind: 'cylinder', cat: 'special' },

  // Plates & Slopes
  { id: 'plate_1x2', name: '1×2 薄板', w: 2, d: 1, h: 1, kind: 'box', cat: 'plate' },
  { id: 'plate_2x2', name: '2×2 薄板', w: 2, d: 2, h: 1, kind: 'box', cat: 'plate' },
  { id: 'plate_2x4', name: '2×4 薄板', w: 4, d: 2, h: 1, kind: 'box', cat: 'plate' },
  { id: 'tile_2x2', name: '2×2 光面', w: 2, d: 2, h: 1, kind: 'tile', cat: 'plate' },
  { id: 'slope_1x2', name: '1×2 斜坡', w: 1, d: 2, h: 3, kind: 'slope', cat: 'plate' },
  { id: 'slope_2x2', name: '2×2 斜坡', w: 2, d: 2, h: 3, kind: 'slope', cat: 'plate' },
];

export const BRICK_MAP = Object.fromEntries(BRICK_TYPES.map((b) => [b.id, b]));

export function getEffectiveSize(typeId, rot = 0) {
  const def = BRICK_MAP[typeId];
  if (!def) return { ew: 1, ed: 1, h: 3 };
  const r = ((rot % 4) + 4) % 4;
  return r % 2 === 1
    ? { ew: def.d, ed: def.w, h: def.h }
    : { ew: def.w, ed: def.d, h: def.h };
}

export function gridToWorldCenter(gx, gy, gz, ew, ed) {
  return new THREE.Vector3(
    (gx + ew / 2 - GRID_SIZE / 2) * STUD_SIZE,
    gy * PLATE_HEIGHT,
    (gz + ed / 2 - GRID_SIZE / 2) * STUD_SIZE
  );
}

// Cached shared geometries & textures for silky 60fps on iPad
const studGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.18, 16);
const studTopRingGeo = new THREE.CylinderGeometry(0.28, 0.3, 0.03, 16);
const materialCache = new Map();
let eyeTexture = null;

function getEyeTexture() {
  if (eyeTexture) return eyeTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Background (transparent/white circle)
  ctx.clearRect(0, 0, 256, 256);

  // Cute white eyeball
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(128, 128, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  // Pupil
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(134, 132, 52, 0, Math.PI * 2);
  ctx.fill();

  // Big glossy catchlight
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(110, 102, 22, 0, Math.PI * 2);
  ctx.fill();

  // Small secondary catchlight
  ctx.beginPath();
  ctx.arc(154, 152, 9, 0, Math.PI * 2);
  ctx.fill();

  eyeTexture = new THREE.CanvasTexture(canvas);
  eyeTexture.colorSpace = THREE.SRGBColorSpace;
  return eyeTexture;
}

export function getPlasticMaterial(hex, options = {}) {
  const key = `${hex}_${options.ghost ? 'g' : ''}_${options.guide ? 'u' : ''}_${options.glow ? 'l' : ''}_${options.opacity ?? 1}`;
  if (materialCache.has(key)) return materialCache.get(key);

  let mat;
  if (options.ghost) {
    mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      transparent: true,
      opacity: options.opacity ?? 0.52,
      roughness: 0.3,
      metalness: 0.05,
      depthWrite: false,
    });
  } else if (options.guide) {
    mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      emissive: new THREE.Color(hex),
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.38,
      roughness: 0.35,
      metalness: 0.0,
      depthWrite: false,
    });
  } else if (options.glow) {
    const col = new THREE.Color(hex);
    mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.72,
      roughness: 0.15,
      metalness: 0.05,
      transparent: true,
      opacity: 0.9,
    });
  } else {
    // Classic glossy ABS LEGO plastic look
    mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      roughness: 0.24,
      metalness: 0.04,
    });
  }

  materialCache.set(key, mat);
  return mat;
}

const rubberMat = new THREE.MeshStandardMaterial({
  color: '#1e293b',
  roughness: 0.82,
  metalness: 0.05,
});

const rimMat = new THREE.MeshStandardMaterial({
  color: '#e2e8f0',
  roughness: 0.22,
  metalness: 0.65,
});

const glassMat = new THREE.MeshStandardMaterial({
  color: '#7dd3fc',
  emissive: '#38bdf8',
  emissiveIntensity: 0.12,
  roughness: 0.08,
  metalness: 0.15,
  transparent: true,
  opacity: 0.56,
});

function addStuds(group, w, d, topY, mat, skipFilter = null, castShadow = true) {
  for (let ix = 0; ix < w; ix++) {
    for (let iz = 0; iz < d; iz++) {
      if (skipFilter && skipFilter(ix, iz)) continue;
      const sx = (ix - (w - 1) / 2) * STUD_SIZE;
      const sz = (iz - (d - 1) / 2) * STUD_SIZE;
      const stud = new THREE.Mesh(studGeo, mat);
      stud.position.set(sx, topY + 0.09, sz);
      stud.castShadow = castShadow;
      stud.receiveShadow = true;
      group.add(stud);
    }
  }
}

export function createBrickMesh(typeId, colorHex, options = {}) {
  const def = BRICK_MAP[typeId] || BRICK_MAP.brick_2x2;
  const { w, d, h, kind } = def;
  const height = h * PLATE_HEIGHT;
  const gap = 0.03; // Crisp realistic LEGO seam between adjacent bricks
  const bw = w * STUD_SIZE - gap;
  const bd = d * STUD_SIZE - gap;

  const isOverlay = Boolean(options.ghost || options.guide);
  const castShadow = !isOverlay;
  const mat = getPlasticMaterial(colorHex, {
    ghost: options.ghost,
    guide: options.guide,
    glow: kind === 'glow' && !isOverlay,
    opacity: options.opacity,
  });

  const group = new THREE.Group();

  if (kind === 'box' || kind === 'tile' || kind === 'glow' || kind === 'eye') {
    const bodyGeo = new THREE.BoxGeometry(bw, height, bd);
    const body = new THREE.Mesh(bodyGeo, mat);
    body.position.y = height / 2;
    body.castShadow = castShadow;
    body.receiveShadow = true;
    group.add(body);

    if (kind !== 'tile') {
      addStuds(group, w, d, height, mat, null, castShadow);
    }

    if (kind === 'eye' && !isOverlay) {
      const eyePlane = new THREE.PlaneGeometry(bw * 0.86, Math.min(bw, height) * 0.86);
      const eyeMat = new THREE.MeshBasicMaterial({
        map: getEyeTexture(),
        transparent: true,
      });
      const eyeMesh = new THREE.Mesh(eyePlane, eyeMat);
      eyeMesh.position.set(0, height * 0.52, bd / 2 + 0.012);
      group.add(eyeMesh);
    }
  } else if (kind === 'cylinder') {
    const radius = (w * STUD_SIZE) / 2 - 0.03;
    const cylGeo = new THREE.CylinderGeometry(radius, radius, height, 24);
    const cyl = new THREE.Mesh(cylGeo, mat);
    cyl.position.y = height / 2;
    cyl.castShadow = castShadow;
    cyl.receiveShadow = true;
    group.add(cyl);

    if (w === 1) {
      addStuds(group, 1, 1, height, mat, null, castShadow);
    } else {
      addStuds(group, 2, 2, height, mat, null, castShadow);
    }
  } else if (kind === 'cone') {
    // 2x2 rocket nose / castle spire
    const baseRadius = (w * STUD_SIZE) / 2 - 0.03;
    const topRadius = 0.34;
    const coneGeo = new THREE.CylinderGeometry(topRadius, baseRadius, height, 24);
    const cone = new THREE.Mesh(coneGeo, mat);
    cone.position.y = height / 2;
    cone.castShadow = castShadow;
    cone.receiveShadow = true;
    group.add(cone);

    // Single cute stud on top
    const topStud = new THREE.Mesh(studGeo, mat);
    topStud.position.set(0, height + 0.09, 0);
    topStud.castShadow = castShadow;
    topStud.receiveShadow = true;
    group.add(topStud);
  } else if (kind === 'slope') {
    // Authentic LEGO slope: flat back row (-Z) with studs, angled face sloping down toward +Z
    const shape = new THREE.Shape();
    const halfD = bd / 2;
    const ledge = 0.24; // front lip height
    // Draw 2D profile in (z, y) coordinates where x-axis of shape maps to Z
    shape.moveTo(-halfD, 0);
    shape.lineTo(halfD, 0);
    shape.lineTo(halfD, ledge);
    shape.lineTo(-halfD + STUD_SIZE - 0.04, height);
    shape.lineTo(-halfD, height);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: bw,
      bevelEnabled: false,
    });
    // Map shape X -> +Z, shape Y -> +Y, extrude Z -> X centered
    extrudeGeo.translate(0, 0, -bw / 2);
    extrudeGeo.rotateY(-Math.PI / 2);

    const slopeMesh = new THREE.Mesh(extrudeGeo, mat);
    slopeMesh.castShadow = castShadow;
    slopeMesh.receiveShadow = true;
    group.add(slopeMesh);

    // Studs only on back row (iz === 0)
    addStuds(group, w, d, height, mat, (_ix, iz) => iz > 0, castShadow);
  } else if (kind === 'window') {
    const frameThick = 0.16;
    // Bottom bar
    const bot = new THREE.Mesh(new THREE.BoxGeometry(bw, frameThick, bd), mat);
    bot.position.y = frameThick / 2;
    bot.castShadow = castShadow;
    bot.receiveShadow = true;
    group.add(bot);

    // Top bar
    const top = new THREE.Mesh(new THREE.BoxGeometry(bw, frameThick, bd), mat);
    top.position.y = height - frameThick / 2;
    top.castShadow = castShadow;
    top.receiveShadow = true;
    group.add(top);

    // Left & Right pillars
    const sideH = height - frameThick * 2;
    const left = new THREE.Mesh(new THREE.BoxGeometry(frameThick, sideH, bd), mat);
    left.position.set(-bw / 2 + frameThick / 2, height / 2, 0);
    left.castShadow = castShadow;
    left.receiveShadow = true;
    group.add(left);

    const right = new THREE.Mesh(new THREE.BoxGeometry(frameThick, sideH, bd), mat);
    right.position.set(bw / 2 - frameThick / 2, height / 2, 0);
    right.castShadow = castShadow;
    right.receiveShadow = true;
    group.add(right);

    // Translucent glass pane
    const paneMat = isOverlay ? mat : glassMat;
    const pane = new THREE.Mesh(
      new THREE.BoxGeometry(bw - frameThick * 1.8, sideH + 0.02, bd * 0.28),
      paneMat
    );
    pane.position.set(0, height / 2, 0);
    group.add(pane);

    addStuds(group, w, d, height, mat, null, castShadow);
  } else if (kind === 'wheel') {
    // Top connector plate so bricks snap right above the wheel
    const plateH = PLATE_HEIGHT;
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(bw, plateH, bd), mat);
    topBar.position.y = height - plateH / 2;
    topBar.castShadow = castShadow;
    topBar.receiveShadow = true;
    group.add(topBar);
    addStuds(group, w, d, height, mat, null, castShadow);

    // Wheel arch / axle block
    const axle = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.52, height - plateH, bd * 0.36), mat);
    axle.position.y = (height - plateH) / 2;
    axle.castShadow = castShadow;
    group.add(axle);

    // Chunky rubber tire (rolls along Z, axle along X)
    const tireRadius = 0.54;
    const tireWidth = bw * 0.86;
    const tireGeo = new THREE.CylinderGeometry(tireRadius, tireRadius, tireWidth, 24);
    tireGeo.rotateZ(Math.PI / 2);
    const tire = new THREE.Mesh(tireGeo, isOverlay ? mat : rubberMat);
    tire.position.y = tireRadius;
    tire.castShadow = castShadow;
    tire.receiveShadow = true;
    group.add(tire);

    // Metallic rim hubcap on both sides
    const rimGeo = new THREE.CylinderGeometry(tireRadius * 0.56, tireRadius * 0.56, tireWidth + 0.04, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, isOverlay ? mat : rimMat);
    rim.position.y = tireRadius;
    group.add(rim);
  }

  // Subtle wireframe edge highlight for guide bricks so kids clearly see the exact outline
  if (options.guide) {
    const wireGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(bw, height, bd));
    const wireMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.9,
    });
    const wire = new THREE.LineSegments(wireGeo, wireMat);
    wire.position.y = height / 2;
    group.add(wire);
  }

  return group;
}

// Generate crisp colorful SVG preview icons for the bottom brick tray
export function getBrickIconSVG(def, colorHex) {
  const c = colorHex || '#e11d48';
  if (def.kind === 'eye') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <rect x="14" y="14" width="36" height="32" rx="5" fill="${c}" stroke="rgba(0,0,0,0.18)" stroke-width="2"/>
      <rect x="24" y="7" width="16" height="8" rx="3" fill="${c}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
      <circle cx="32" cy="30" r="11" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <circle cx="33" cy="31" r="6" fill="#0f172a"/>
      <circle cx="30" cy="27" r="2.5" fill="#fff"/>
    </svg>`;
  }
  if (def.kind === 'wheel') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <rect x="10" y="9" width="44" height="11" rx="3" fill="${c}" stroke="rgba(0,0,0,0.18)" stroke-width="1.5"/>
      <rect x="18" y="4" width="10" height="5" rx="2" fill="${c}"/>
      <rect x="36" y="4" width="10" height="5" rx="2" fill="${c}"/>
      <circle cx="32" cy="32" r="16" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <circle cx="32" cy="32" r="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <circle cx="32" cy="32" r="3" fill="#64748b"/>
    </svg>`;
  }
  if (def.kind === 'window') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <rect x="10" y="13" width="44" height="32" rx="4" fill="${c}" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
      <rect x="17" y="19" width="30" height="20" rx="2" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="20" y1="35" x2="29" y2="22" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <rect x="18" y="7" width="10" height="6" rx="2" fill="${c}"/>
      <rect x="36" y="7" width="10" height="6" rx="2" fill="${c}"/>
    </svg>`;
  }
  if (def.kind === 'glow') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <circle cx="32" cy="28" r="22" fill="${c}" opacity="0.28"/>
      <rect x="17" y="15" width="30" height="28" rx="5" fill="${c}" stroke="#ffffff" stroke-width="2"/>
      <rect x="25" y="8" width="14" height="7" rx="3" fill="${c}" stroke="#ffffff" stroke-width="1.5"/>
      <path d="M32 20 L35 27 L42 28 L36 32 L38 39 L32 35 L26 39 L28 32 L22 28 L29 27 Z" fill="#fff" opacity="0.9"/>
    </svg>`;
  }
  if (def.kind === 'cone') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <polygon points="32,8 52,44 12,44" fill="${c}" stroke="rgba(0,0,0,0.2)" stroke-width="2" stroke-linejoin="round"/>
      <rect x="27" y="4" width="10" height="6" rx="2" fill="${c}" stroke="rgba(0,0,0,0.18)" stroke-width="1.5"/>
    </svg>`;
  }
  if (def.kind === 'cylinder') {
    const rw = def.w === 2 ? 36 : 22;
    const x = (64 - rw) / 2;
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <rect x="${x}" y="14" width="${rw}" height="30" rx="6" fill="${c}" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
      <ellipse cx="32" cy="15" rx="${rw / 2}" ry="5" fill="${c}" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
      <rect x="26" y="7" width="12" height="7" rx="3" fill="${c}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
    </svg>`;
  }
  if (def.kind === 'slope') {
    return `<svg viewBox="0 0 64 52" class="brick-svg">
      <polygon points="14,14 32,14 52,38 52,45 14,45" fill="${c}" stroke="rgba(0,0,0,0.2)" stroke-width="2" stroke-linejoin="round"/>
      <rect x="18" y="8" width="11" height="6" rx="2" fill="${c}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
    </svg>`;
  }

  // Box / Plate / Tile isometric-feel front view
  const isThin = def.h === 1;
  const rectH = isThin ? 13 : 26;
  const rectY = isThin ? 29 : 18;
  const rectW = Math.min(52, 16 + def.w * 9);
  const rectX = (64 - rectW) / 2;
  const studCount = Math.min(4, def.w);
  let studs = '';
  if (def.kind !== 'tile') {
    const gap = rectW / studCount;
    for (let i = 0; i < studCount; i++) {
      const sx = rectX + gap * i + gap / 2 - 4;
      studs += `<rect x="${sx}" y="${rectY - 6}" width="8" height="6" rx="2" fill="${c}" stroke="rgba(0,0,0,0.18)" stroke-width="1.2"/>`;
    }
  }
  const depthTag = def.d > 1 ? `<text x="32" y="${rectY + rectH / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="rgba(255,255,255,0.92)" style="text-shadow:0 1px 2px rgba(0,0,0,0.45)">${def.w}×${def.d}</text>` : '';
  return `<svg viewBox="0 0 64 52" class="brick-svg">
    ${studs}
    <rect x="${rectX}" y="${rectY}" width="${rectW}" height="${rectH}" rx="4" fill="${c}" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
    <rect x="${rectX + 3}" y="${rectY + 2}" width="${rectW - 6}" height="4" rx="2" fill="rgba(255,255,255,0.32)"/>
    ${depthTag}
  </svg>`;
}
