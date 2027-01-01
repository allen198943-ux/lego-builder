// Curated kid-friendly LEGO blueprints!
// Every coordinate is verified collision-free on the 20x20 stud grid.
// Remember: standard brick h = 3 layers, thin plate h = 1 layer.
// Footprints:
//  brick_1x2: rot=0 -> 2(X) x 1(Z), rot=1 -> 1(X) x 2(Z)
//  brick_1x4: rot=0 -> 4(X) x 1(Z), rot=1 -> 1(X) x 4(Z)
//  brick_2x4: rot=0 -> 4(X) x 2(Z), rot=1 -> 2(X) x 4(Z)
//  wheel_1x2: rot=0 -> 1(X) x 2(Z) (rolls along Z)
//  slope_2x2: rot=0 -> slopes down toward +Z; rot=1 -> toward -X; rot=2 -> toward -Z; rot=3 -> toward +X
//  eye_1x1:   rot=0 -> looks toward +Z

const C = {
  red: '#e11d48',
  orange: '#f97316',
  yellow: '#facc15',
  lime: '#84cc16',
  green: '#16a34a',
  cyan: '#06b6d4',
  blue: '#2563eb',
  purple: '#9333ea',
  pink: '#ec4899',
  white: '#f8fafc',
  gray: '#94a3b8',
  darkgray: '#475569',
  brown: '#92400e',
  black: '#1e293b',
};

export const BLUEPRINTS = [
  {
    id: 'ultraman',
    name: '光之巨人·奥特曼',
    emoji: '🦸',
    difficulty: '大师级',
    scene: 'space',
    desc: '经典红银战甲、发光黄眼睛、胸口蓝色能量灯，还举手发射斯派修姆光线！',
    bricks: [
      // Red boots (layer 0, toes pointing +Z)
      { type: 'brick_2x3', color: C.red, gx: 6, gy: 0, gz: 9, rot: 1 },
      { type: 'brick_2x3', color: C.red, gx: 12, gy: 0, gz: 9, rot: 1 },

      // Lower shins (layer 3)
      { type: 'brick_2x2', color: C.red, gx: 6, gy: 3, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.red, gx: 12, gy: 3, gz: 9, rot: 0 },

      // Silver knees (layer 6)
      { type: 'brick_2x2', color: C.gray, gx: 6, gy: 6, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.gray, gx: 12, gy: 6, gz: 9, rot: 0 },

      // Red thighs stepping inward (layer 9)
      { type: 'brick_2x2', color: C.red, gx: 7, gy: 9, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.red, gx: 11, gy: 9, gz: 9, rot: 0 },

      // Belt / Waist (layer 12)
      { type: 'brick_2x4', color: C.red, gx: 8, gy: 12, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.gray, gx: 7, gy: 12, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.gray, gx: 12, gy: 12, gz: 9, rot: 1 },
      // Left forearm & energy fist
      { type: 'brick_1x2', color: C.gray, gx: 5, gy: 12, gz: 9, rot: 1 },
      { type: 'brick_1x1', color: C.red, gx: 5, gy: 12, gz: 11, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 5, gy: 12, gz: 12, rot: 0 },

      // Lower torso stripes (layer 15)
      { type: 'brick_1x4', color: C.gray, gx: 8, gy: 15, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 7, gy: 15, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 12, gy: 15, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 7, gy: 15, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 8, gy: 15, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.red, gx: 9, gy: 15, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 11, gy: 15, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 12, gy: 15, gz: 10, rot: 0 },
      // Left upper arm
      { type: 'brick_1x2', color: C.red, gx: 5, gy: 15, gz: 9, rot: 1 },

      // Upper chest + Glowing Cyan Color Timer (layer 18)
      { type: 'brick_1x4', color: C.red, gx: 8, gy: 18, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 7, gy: 18, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.red, gx: 12, gy: 18, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.red, gx: 7, gy: 18, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 9, gy: 18, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 10, gy: 18, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.red, gx: 11, gy: 18, gz: 10, rot: 0 },
      // Broad shoulders (left & right)
      { type: 'brick_2x2', color: C.gray, gx: 5, gy: 18, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.gray, gx: 13, gy: 18, gz: 9, rot: 0 },

      // Armored shoulder pauldrons & neck (layer 21)
      { type: 'slope_2x2', color: C.red, gx: 6, gy: 21, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.red, gx: 8, gy: 21, gz: 9, rot: 1 },
      { type: 'brick_2x2', color: C.gray, gx: 9, gy: 21, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.red, gx: 11, gy: 21, gz: 9, rot: 1 },
      { type: 'slope_2x2', color: C.red, gx: 12, gy: 21, gz: 9, rot: 3 },
      // Right arm raised up to fire Spacium Beam
      { type: 'brick_1x2', color: C.red, gx: 14, gy: 21, gz: 9, rot: 1 },

      // Lower face & raised beam wrist + Spacium Beam! (layer 24)
      { type: 'brick_2x4', color: C.gray, gx: 8, gy: 24, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.gray, gx: 14, gy: 24, gz: 9, rot: 1 },
      { type: 'glow_1x1', color: C.cyan, gx: 14, gy: 24, gz: 11, rot: 0 },
      { type: 'glow_1x1', color: C.white, gx: 14, gy: 24, gz: 12, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 14, gy: 24, gz: 13, rot: 0 },
      { type: 'glow_1x1', color: C.white, gx: 14, gy: 24, gz: 14, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 14, gy: 24, gz: 15, rot: 0 },

      // Iconic Glowing Yellow Ultraman Eyes & Ears (layer 27)
      { type: 'brick_1x4', color: C.gray, gx: 8, gy: 27, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 7, gy: 27, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 12, gy: 27, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 8, gy: 27, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 9, gy: 27, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 10, gy: 27, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.gray, gx: 11, gy: 27, gz: 10, rot: 0 },

      // Silver helmet dome (layer 30)
      { type: 'slope_2x2', color: C.gray, gx: 7, gy: 30, gz: 9, rot: 1 },
      { type: 'brick_2x2', color: C.gray, gx: 9, gy: 30, gz: 9, rot: 0 },
      { type: 'slope_2x2', color: C.gray, gx: 11, gy: 30, gz: 9, rot: 3 },

      // Iconic Ultraman Head Fin Crest! (layer 33)
      { type: 'slope_2x2', color: C.white, gx: 9, gy: 33, gz: 9, rot: 2 },
    ],
  },

  {
    id: 'excavator',
    name: '超级挖掘机·工程车',
    emoji: '🚜',
    difficulty: '大师级',
    scene: 'track',
    desc: '双排黑色履带、透明玻璃驾驶室、闪烁警示灯，还有超长多节大铲斗挖土臂！',
    bricks: [
      // Left caterpillar track (layer 0)
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 4, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 8, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 10, rot: 0 },
      // Right caterpillar track (layer 0)
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 4, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 8, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 10, rot: 0 },
      // Undercarriage & inner track guards
      { type: 'brick_1x4', color: C.darkgray, gx: 7, gy: 0, gz: 5, rot: 1 },
      { type: 'brick_1x2', color: C.darkgray, gx: 7, gy: 0, gz: 9, rot: 1 },
      { type: 'brick_1x4', color: C.darkgray, gx: 11, gy: 0, gz: 5, rot: 1 },
      { type: 'brick_1x2', color: C.darkgray, gx: 11, gy: 0, gz: 9, rot: 1 },
      { type: 'brick_2x3', color: C.darkgray, gx: 8, gy: 0, gz: 6, rot: 0 },
      { type: 'brick_2x3', color: C.darkgray, gx: 8, gy: 0, gz: 8, rot: 0 },
      // Little dirt & stone pile in front being dug!
      { type: 'brick_2x2', color: C.brown, gx: 9, gy: 0, gz: 17, rot: 0 },
      { type: 'slope_2x2', color: C.brown, gx: 7, gy: 0, gz: 17, rot: 1 },
      { type: 'brick_1x2', color: C.gray, gx: 11, gy: 0, gz: 17, rot: 1 },

      // Track top armor plates & turntable (layer 3)
      { type: 'plate_2x4', color: C.black, gx: 6, gy: 3, gz: 4, rot: 1 },
      { type: 'plate_2x4', color: C.black, gx: 6, gy: 3, gz: 8, rot: 1 },
      { type: 'plate_2x4', color: C.black, gx: 11, gy: 3, gz: 4, rot: 1 },
      { type: 'plate_2x4', color: C.black, gx: 11, gy: 3, gz: 8, rot: 1 },
      { type: 'plate_2x4', color: C.darkgray, gx: 8, gy: 3, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.darkgray, gx: 10, gy: 3, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.darkgray, gx: 10, gy: 3, gz: 8, rot: 1 },

      // Yellow Main Body Deck & Rear Counterweight (layer 4)
      { type: 'brick_2x4', color: C.yellow, gx: 7, gy: 4, gz: 4, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 4, gz: 4, rot: 0 },
      { type: 'brick_2x4', color: C.yellow, gx: 7, gy: 4, gz: 6, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 4, gz: 6, rot: 0 },
      { type: 'brick_2x4', color: C.yellow, gx: 7, gy: 4, gz: 8, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 4, gz: 8, rot: 0 },
      { type: 'brick_1x4', color: C.black, gx: 7, gy: 4, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.black, gx: 11, gy: 4, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.red, gx: 7, gy: 4, gz: 3, rot: 0 },
      { type: 'brick_1x4', color: C.darkgray, gx: 8, gy: 4, gz: 3, rot: 0 },
      { type: 'glow_1x1', color: C.red, gx: 12, gy: 4, gz: 3, rot: 0 },
      // Heavy Toothed Scoop Bucket hovering over dirt pile!
      { type: 'brick_2x3', color: C.darkgray, gx: 10, gy: 4, gz: 14, rot: 0 },
      { type: 'slope_2x2', color: C.black, gx: 10, gy: 4, gz: 16, rot: 0 },
      { type: 'brick_1x1', color: C.black, gx: 12, gy: 4, gz: 16, rot: 0 },

      // Glass Cab, Engine Hood & Boom Mount (layer 7)
      { type: 'brick_2x4', color: C.yellow, gx: 7, gy: 7, gz: 4, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 7, gz: 4, rot: 0 },
      { type: 'brick_1x3', color: C.yellow, gx: 7, gy: 7, gz: 6, rot: 0 },
      { type: 'window_1x2', color: C.yellow, gx: 7, gy: 7, gz: 7, rot: 1 },
      { type: 'window_1x2', color: C.yellow, gx: 7, gy: 7, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.yellow, gx: 9, gy: 7, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.darkgray, gx: 9, gy: 7, gz: 7, rot: 1 },
      { type: 'glow_1x1', color: C.yellow, gx: 10, gy: 7, gz: 9, rot: 0 },
      // Boom Base & Wrist Joint
      { type: 'brick_2x2', color: C.darkgray, gx: 11, gy: 7, gz: 6, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 7, gz: 8, rot: 0 },
      { type: 'brick_2x2', color: C.darkgray, gx: 11, gy: 7, gz: 14, rot: 0 },

      // Cab Roof, Engine Slopes, Exhaust & Boom Arm (layer 10)
      { type: 'slope_2x2', color: C.black, gx: 7, gy: 10, gz: 4, rot: 2 },
      { type: 'slope_2x2', color: C.yellow, gx: 9, gy: 10, gz: 4, rot: 2 },
      { type: 'cyl_1x1', color: C.darkgray, gx: 12, gy: 10, gz: 4, rot: 0 },
      { type: 'plate_2x4', color: C.yellow, gx: 7, gy: 10, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.yellow, gx: 9, gy: 10, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.yellow, gx: 9, gy: 10, gz: 8, rot: 1 },
      // Rising & Descending Boom Arm
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 10, gz: 8, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 10, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 10, gz: 14, rot: 0 },

      // Flashing Roof Warning Beacon (layer 11)
      { type: 'glow_1x1', color: C.orange, gx: 8, gy: 11, gz: 7, rot: 0 },
      { type: 'tile_2x2', color: C.yellow, gx: 7, gy: 11, gz: 8, rot: 0 },

      // Upper Exhaust & High Boom Segments (layer 13)
      { type: 'cyl_1x1', color: C.black, gx: 12, gy: 13, gz: 4, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 13, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 13, gz: 12, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 13, gz: 14, rot: 0 },

      // Top Hydraulic Elbow Joint (layer 16)
      { type: 'brick_2x2', color: C.darkgray, gx: 11, gy: 16, gz: 12, rot: 0 },
      { type: 'brick_2x2', color: C.yellow, gx: 11, gy: 16, gz: 14, rot: 0 },
    ],
  },

  {
    id: 'tank',
    name: '重装主战坦克',
    emoji: '🪖',
    difficulty: '大师级',
    scene: 'track',
    desc: '十轮重型履带、倾斜反应装甲、指挥官炮塔、雷达天线和超长加农炮管！',
    bricks: [
      // 10 Heavy Track Wheels (layer 0)
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 4, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 8, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 10, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 6, gy: 0, gz: 12, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 13, gy: 0, gz: 4, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 13, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 13, gy: 0, gz: 8, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 13, gy: 0, gz: 10, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 13, gy: 0, gz: 12, rot: 0 },
      // Inner armored chassis belly
      { type: 'brick_2x4', color: C.darkgray, gx: 8, gy: 0, gz: 5, rot: 0 },
      { type: 'brick_2x4', color: C.darkgray, gx: 8, gy: 0, gz: 7, rot: 0 },
      { type: 'brick_2x4', color: C.darkgray, gx: 8, gy: 0, gz: 9, rot: 0 },
      { type: 'brick_2x4', color: C.darkgray, gx: 8, gy: 0, gz: 11, rot: 0 },

      // Armored Side Skirts, Main Hull & Sloped Front Armor (layer 3)
      { type: 'brick_1x4', color: C.green, gx: 6, gy: 3, gz: 4, rot: 1 },
      { type: 'brick_1x4', color: C.green, gx: 6, gy: 3, gz: 8, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 6, gy: 3, gz: 12, rot: 1 },
      { type: 'brick_1x4', color: C.green, gx: 13, gy: 3, gz: 4, rot: 1 },
      { type: 'brick_1x4', color: C.green, gx: 13, gy: 3, gz: 8, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 13, gy: 3, gz: 12, rot: 1 },
      // Hull core
      { type: 'brick_2x3', color: C.green, gx: 7, gy: 3, gz: 4, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 10, gy: 3, gz: 4, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 7, gy: 3, gz: 6, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 10, gy: 3, gz: 6, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 7, gy: 3, gz: 8, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 10, gy: 3, gz: 8, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 7, gy: 3, gz: 10, rot: 0 },
      { type: 'brick_2x3', color: C.green, gx: 10, gy: 3, gz: 10, rot: 0 },
      // Sloped front glacis & headlights
      { type: 'brick_1x1', color: C.green, gx: 7, gy: 3, gz: 12, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 7, gy: 3, gz: 13, rot: 0 },
      { type: 'slope_2x2', color: C.green, gx: 8, gy: 3, gz: 12, rot: 0 },
      { type: 'slope_2x2', color: C.green, gx: 10, gy: 3, gz: 12, rot: 0 },
      { type: 'brick_1x1', color: C.green, gx: 12, gy: 3, gz: 12, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 12, gy: 3, gz: 13, rot: 0 },
      // Rear engine exhaust & taillights
      { type: 'glow_1x1', color: C.red, gx: 7, gy: 3, gz: 3, rot: 0 },
      { type: 'brick_1x4', color: C.darkgray, gx: 8, gy: 3, gz: 3, rot: 0 },
      { type: 'glow_1x1', color: C.red, gx: 12, gy: 3, gz: 3, rot: 0 },

      // Heavy Rotating Turret & Muzzle Brake (layer 6)
      { type: 'tile_2x2', color: C.darkgray, gx: 8, gy: 6, gz: 4, rot: 0 },
      { type: 'tile_2x2', color: C.darkgray, gx: 10, gy: 6, gz: 4, rot: 0 },
      { type: 'brick_1x2', color: C.darkgray, gx: 7, gy: 6, gz: 6, rot: 1 },
      { type: 'brick_2x4', color: C.green, gx: 8, gy: 6, gz: 6, rot: 0 },
      { type: 'brick_1x2', color: C.darkgray, gx: 12, gy: 6, gz: 6, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 7, gy: 6, gz: 8, rot: 1 },
      { type: 'brick_2x4', color: C.green, gx: 8, gy: 6, gz: 8, rot: 0 },
      { type: 'brick_1x2', color: C.green, gx: 12, gy: 6, gz: 8, rot: 1 },
      { type: 'slope_2x2', color: C.green, gx: 7, gy: 6, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.darkgray, gx: 9, gy: 6, gz: 10, rot: 0 },
      { type: 'slope_2x2', color: C.green, gx: 11, gy: 6, gz: 10, rot: 0 },
      // Chunky Cannon Muzzle Brake at tip!
      { type: 'brick_1x2', color: C.black, gx: 9, gy: 6, gz: 18, rot: 0 },

      // Long Cannon Barrel & Bore Evacuator (layers 7 & 8)
      { type: 'plate_2x4', color: C.darkgray, gx: 9, gy: 7, gz: 12, rot: 1 },
      { type: 'plate_2x2', color: C.darkgray, gx: 9, gy: 7, gz: 16, rot: 0 },
      { type: 'tile_2x2', color: C.black, gx: 9, gy: 8, gz: 12, rot: 0 },

      // Turret Roof Armor & Radio Antenna Base (layer 9)
      { type: 'plate_2x4', color: C.green, gx: 8, gy: 9, gz: 6, rot: 0 },
      { type: 'plate_2x4', color: C.green, gx: 8, gy: 9, gz: 8, rot: 0 },
      { type: 'plate_2x2', color: C.darkgray, gx: 9, gy: 9, gz: 10, rot: 0 },
      { type: 'cyl_1x1', color: C.black, gx: 7, gy: 9, gz: 6, rot: 0 },

      // Commander's Cupola Hatch & Laser Sight (layer 10)
      { type: 'cyl_2x2', color: C.darkgray, gx: 8, gy: 10, gz: 7, rot: 0 },
      { type: 'glow_1x1', color: C.red, gx: 11, gy: 10, gz: 9, rot: 0 },

      // Tall Radio Whip Antenna (layers 12 & 15)
      { type: 'cyl_1x1', color: C.black, gx: 7, gy: 12, gz: 6, rot: 0 },
      { type: 'glow_1x1', color: C.orange, gx: 7, gy: 15, gz: 6, rot: 0 },
    ],
  },

  {
    id: 'minecraft',
    name: '我的世界·史蒂夫与苦力怕',
    emoji: '⛏️',
    difficulty: '大师级',
    scene: 'meadow',
    desc: '手拿发光钻石剑的史蒂夫、经典像素脸苦力怕、方块橡树、钻石矿和发光火把！',
    bricks: [
      // === LAYER 0 ===
      // Steve's boots (left side)
      { type: 'brick_1x2', color: C.darkgray, gx: 4, gy: 0, gz: 11, rot: 1 },
      { type: 'brick_1x2', color: C.darkgray, gx: 5, gy: 0, gz: 11, rot: 1 },
      // Creeper's 4 boxy feet (right side)
      { type: 'brick_1x2', color: C.lime, gx: 12, gy: 0, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.green, gx: 14, gy: 0, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.green, gx: 13, gy: 0, gz: 11, rot: 0 },
      { type: 'brick_1x2', color: C.green, gx: 12, gy: 0, gz: 13, rot: 0 },
      { type: 'brick_1x2', color: C.lime, gx: 14, gy: 0, gz: 13, rot: 0 },
      // Minecraft Oak Tree trunk (back center)
      { type: 'brick_2x2', color: C.brown, gx: 8, gy: 0, gz: 4, rot: 0 },
      // Glowing Diamond Ore Block (back left)
      { type: 'brick_1x2', color: C.darkgray, gx: 3, gy: 0, gz: 5, rot: 0 },
      { type: 'brick_1x1', color: C.darkgray, gx: 3, gy: 0, gz: 6, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 4, gy: 0, gz: 6, rot: 0 },

      // === LAYER 3 ===
      // Steve jeans
      { type: 'brick_2x2', color: C.blue, gx: 4, gy: 3, gz: 11, rot: 0 },
      // Creeper lower body
      { type: 'brick_2x2', color: C.lime, gx: 13, gy: 3, gz: 11, rot: 0 },
      // Oak Tree trunk
      { type: 'brick_2x2', color: C.brown, gx: 8, gy: 3, gz: 4, rot: 0 },
      // Diamond Ore upper half
      { type: 'brick_1x2', color: C.gray, gx: 3, gy: 3, gz: 5, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 3, gy: 3, gz: 6, rot: 0 },
      { type: 'brick_1x1', color: C.darkgray, gx: 4, gy: 3, gz: 6, rot: 0 },

      // === LAYER 6 ===
      // Steve upper jeans
      { type: 'brick_2x2', color: C.blue, gx: 4, gy: 6, gz: 11, rot: 0 },
      // Creeper mid body
      { type: 'brick_2x2', color: C.green, gx: 13, gy: 6, gz: 11, rot: 0 },
      // Oak Tree trunk
      { type: 'brick_2x2', color: C.brown, gx: 8, gy: 6, gz: 4, rot: 0 },
      // Minecraft Torch stick on Diamond Ore
      { type: 'brick_1x1', color: C.brown, gx: 4, gy: 6, gz: 5, rot: 0 },

      // === LAYER 9 ===
      // Steve cyan shirt & left forearm
      { type: 'brick_1x2', color: C.orange, gx: 3, gy: 9, gz: 11, rot: 1 },
      { type: 'brick_2x2', color: C.cyan, gx: 4, gy: 9, gz: 11, rot: 0 },
      // Creeper upper body
      { type: 'brick_2x2', color: C.lime, gx: 13, gy: 9, gz: 11, rot: 0 },
      // Oak Tree blocky leaf canopy (4x4 cube!)
      { type: 'brick_2x4', color: C.green, gx: 7, gy: 9, gz: 3, rot: 0 },
      { type: 'brick_2x4', color: C.lime, gx: 7, gy: 9, gz: 5, rot: 0 },
      // Glowing Minecraft Torch flame!
      { type: 'glow_1x1', color: C.orange, gx: 4, gy: 9, gz: 5, rot: 0 },

      // === LAYER 12 ===
      // Steve shoulders & sword hand
      { type: 'brick_1x2', color: C.cyan, gx: 3, gy: 12, gz: 11, rot: 1 },
      { type: 'brick_2x2', color: C.cyan, gx: 4, gy: 12, gz: 11, rot: 0 },
      { type: 'brick_1x2', color: C.cyan, gx: 6, gy: 12, gz: 11, rot: 1 },
      { type: 'brick_1x1', color: C.orange, gx: 6, gy: 12, gz: 13, rot: 0 },
      // Oak Tree upper canopy
      { type: 'brick_2x4', color: C.lime, gx: 7, gy: 12, gz: 3, rot: 0 },
      { type: 'brick_2x4', color: C.green, gx: 7, gy: 12, gz: 5, rot: 0 },
      // Creeper Head Row 1 (Iconic black frown mouth on z=13!)
      { type: 'brick_2x3', color: C.green, gx: 11, gy: 12, gz: 11, rot: 0 },
      { type: 'brick_2x2', color: C.lime, gx: 14, gy: 12, gz: 11, rot: 0 },
      { type: 'brick_1x1', color: C.green, gx: 11, gy: 12, gz: 13, rot: 0 },
      { type: 'brick_1x3', color: C.black, gx: 12, gy: 12, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.lime, gx: 15, gy: 12, gz: 13, rot: 0 },

      // === LAYER 15 ===
      // Steve lower head & Diamond Sword hilt
      { type: 'brick_2x2', color: C.orange, gx: 4, gy: 15, gz: 11, rot: 0 },
      { type: 'brick_1x1', color: C.brown, gx: 6, gy: 15, gz: 13, rot: 0 },
      // Oak Tree leaf crown
      { type: 'brick_2x2', color: C.green, gx: 8, gy: 15, gz: 4, rot: 0 },
      // Creeper Head Row 2 (Center black nose bridge!)
      { type: 'brick_2x3', color: C.lime, gx: 11, gy: 15, gz: 11, rot: 0 },
      { type: 'brick_2x2', color: C.green, gx: 14, gy: 15, gz: 11, rot: 0 },
      { type: 'brick_1x2', color: C.lime, gx: 11, gy: 15, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.black, gx: 13, gy: 15, gz: 13, rot: 0 },
      { type: 'brick_1x2', color: C.green, gx: 14, gy: 15, gz: 13, rot: 0 },

      // === LAYER 18 ===
      // Steve eyes & Diamond Sword glowing blade
      { type: 'brick_1x2', color: C.brown, gx: 4, gy: 18, gz: 11, rot: 0 },
      { type: 'eye_1x1', color: C.orange, gx: 4, gy: 18, gz: 12, rot: 0 },
      { type: 'eye_1x1', color: C.orange, gx: 5, gy: 18, gz: 12, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 6, gy: 18, gz: 13, rot: 0 },
      // Creeper Head Row 3 (Two iconic inset black pixel eyes!)
      { type: 'brick_2x3', color: C.green, gx: 11, gy: 18, gz: 11, rot: 0 },
      { type: 'brick_2x2', color: C.lime, gx: 14, gy: 18, gz: 11, rot: 0 },
      { type: 'brick_1x1', color: C.green, gx: 11, gy: 18, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.black, gx: 12, gy: 18, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.lime, gx: 13, gy: 18, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.black, gx: 14, gy: 18, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.green, gx: 15, gy: 18, gz: 13, rot: 0 },

      // === LAYER 21 ===
      // Steve hair & Diamond Sword upper blade
      { type: 'plate_2x2', color: C.brown, gx: 4, gy: 21, gz: 11, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 6, gy: 21, gz: 14, rot: 0 },
      // Creeper Head Row 4 (Green pixel forehead!)
      { type: 'brick_2x3', color: C.lime, gx: 11, gy: 21, gz: 11, rot: 0 },
      { type: 'brick_2x2', color: C.green, gx: 14, gy: 21, gz: 11, rot: 0 },
      { type: 'brick_1x3', color: C.lime, gx: 11, gy: 21, gz: 13, rot: 0 },
      { type: 'brick_1x2', color: C.green, gx: 14, gy: 21, gz: 13, rot: 0 },

      // === LAYER 24 ===
      // Diamond Sword glowing tip!
      { type: 'glow_1x1', color: C.cyan, gx: 6, gy: 24, gz: 15, rot: 0 },
    ],
  },

  {
    id: 'rocket',
    name: '太空火箭',
    emoji: '🚀',
    difficulty: '简单',
    scene: 'space',
    desc: '带着喷火引擎和红白涂装的超级火箭，准备发射！',
    bricks: [
      // Glowing engine boosters (layer 0)
      { type: 'glow_1x1', color: C.orange, gx: 9, gy: 0, gz: 9, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 10, gy: 0, gz: 9, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 9, gy: 0, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.orange, gx: 10, gy: 0, gz: 10, rot: 0 },

      // Four red side fins (layer 0 & layer 3)
      { type: 'slope_2x2', color: C.red, gx: 7, gy: 0, gz: 9, rot: 1 },  // slopes -X
      { type: 'slope_2x2', color: C.red, gx: 11, gy: 0, gz: 9, rot: 3 }, // slopes +X
      { type: 'slope_2x2', color: C.red, gx: 9, gy: 0, gz: 11, rot: 0 }, // slopes +Z
      { type: 'slope_2x2', color: C.red, gx: 9, gy: 0, gz: 7, rot: 2 },  // slopes -Z

      // Rocket lower body (cylinders stacked)
      { type: 'cyl_2x2', color: C.darkgray, gx: 9, gy: 3, gz: 9, rot: 0 },
      { type: 'cyl_2x2', color: C.white, gx: 9, gy: 6, gz: 9, rot: 0 },
      { type: 'cyl_2x2', color: C.red, gx: 9, gy: 9, gz: 9, rot: 0 },

      // Cockpit section with window
      { type: 'window_1x2', color: C.white, gx: 9, gy: 12, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.white, gx: 9, gy: 12, gz: 9, rot: 0 },

      // Upper body & nose cone
      { type: 'cyl_2x2', color: C.white, gx: 9, gy: 15, gz: 9, rot: 0 },
      { type: 'cone_2x2', color: C.red, gx: 9, gy: 18, gz: 9, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 9, gy: 21, gz: 9, rot: 0 },
    ],
  },

  {
    id: 'racecar',
    name: '超级赛车',
    emoji: '🏎️',
    difficulty: '简单',
    scene: 'track',
    desc: '流线型红色F1赛车，带四个大轮胎、酷炫尾翼和发光车灯！',
    bricks: [
      // 4 wheels (front & rear, rolling along Z)
      { type: 'wheel_1x2', color: C.black, gx: 7, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 6, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 7, gy: 0, gz: 11, rot: 0 },
      { type: 'wheel_1x2', color: C.black, gx: 12, gy: 0, gz: 11, rot: 0 },

      // Chassis floor (layer 3 — rests across wheels & spans center)
      { type: 'plate_2x4', color: C.darkgray, gx: 8, gy: 3, gz: 6, rot: 0 },
      { type: 'plate_2x4', color: C.darkgray, gx: 8, gy: 3, gz: 8, rot: 0 },
      { type: 'plate_2x4', color: C.darkgray, gx: 8, gy: 3, gz: 10, rot: 0 },
      { type: 'plate_2x4', color: C.darkgray, gx: 8, gy: 3, gz: 12, rot: 0 },
      // Side wheel arches
      { type: 'plate_1x2', color: C.red, gx: 7, gy: 3, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.red, gx: 12, gy: 3, gz: 6, rot: 1 },
      { type: 'plate_1x2', color: C.red, gx: 7, gy: 3, gz: 11, rot: 1 },
      { type: 'plate_1x2', color: C.red, gx: 12, gy: 3, gz: 11, rot: 1 },

      // Body (layer 4)
      { type: 'brick_2x4', color: C.red, gx: 8, gy: 4, gz: 6, rot: 0 },
      { type: 'brick_2x4', color: C.red, gx: 8, gy: 4, gz: 8, rot: 0 },
      { type: 'brick_2x4', color: C.red, gx: 8, gy: 4, gz: 10, rot: 0 },
      // Sloped front hood & headlights (+Z is front)
      { type: 'slope_2x2', color: C.yellow, gx: 9, gy: 4, gz: 12, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 8, gy: 4, gz: 13, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 11, gy: 4, gz: 13, rot: 0 },

      // Cockpit windshield & roof (layer 7)
      { type: 'window_1x2', color: C.white, gx: 9, gy: 7, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.red, gx: 9, gy: 7, gz: 8, rot: 0 },
      { type: 'tile_2x2', color: C.yellow, gx: 9, gy: 10, gz: 8, rot: 0 },

      // Cool Rear Spoiler!
      { type: 'cyl_1x1', color: C.black, gx: 8, gy: 7, gz: 6, rot: 0 },
      { type: 'cyl_1x1', color: C.black, gx: 11, gy: 7, gz: 6, rot: 0 },
      { type: 'plate_2x4', color: C.yellow, gx: 8, gy: 10, gz: 5, rot: 0 },
    ],
  },

  {
    id: 'robot',
    name: '超级机器人',
    emoji: '🤖',
    difficulty: '中等',
    scene: 'meadow',
    desc: '有发光能量核心和大眼睛的蓝黄机器人，超帅气！',
    bricks: [
      // Feet (layer 0)
      { type: 'brick_2x2', color: C.darkgray, gx: 7, gy: 0, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.darkgray, gx: 11, gy: 0, gz: 9, rot: 0 },
      // Legs (layer 3)
      { type: 'cyl_2x2', color: C.blue, gx: 7, gy: 3, gz: 9, rot: 0 },
      { type: 'cyl_2x2', color: C.blue, gx: 11, gy: 3, gz: 9, rot: 0 },
      // Waist (layer 6)
      { type: 'brick_2x4', color: C.yellow, gx: 8, gy: 6, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.yellow, gx: 7, gy: 6, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.yellow, gx: 12, gy: 6, gz: 9, rot: 1 },

      // Torso with glowing energy core (layer 9 & 12)
      { type: 'brick_2x4', color: C.blue, gx: 8, gy: 9, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.blue, gx: 8, gy: 12, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.blue, gx: 10, gy: 12, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.blue, gx: 8, gy: 12, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 9, gy: 12, gz: 10, rot: 0 },
      { type: 'glow_1x1', color: C.cyan, gx: 10, gy: 12, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.blue, gx: 11, gy: 12, gz: 10, rot: 0 },

      // Arms (left & right)
      { type: 'brick_1x2', color: C.red, gx: 6, gy: 12, gz: 9, rot: 0 },
      { type: 'cyl_1x1', color: C.gray, gx: 6, gy: 9, gz: 9, rot: 0 },
      { type: 'brick_1x2', color: C.red, gx: 12, gy: 12, gz: 9, rot: 0 },
      { type: 'cyl_1x1', color: C.gray, gx: 13, gy: 9, gz: 9, rot: 0 },

      // Neck & Head with Big Eyes! (layer 15 & 18)
      { type: 'brick_2x2', color: C.gray, gx: 9, gy: 15, gz: 9, rot: 0 },
      { type: 'brick_1x4', color: C.yellow, gx: 8, gy: 18, gz: 9, rot: 0 },
      { type: 'brick_1x1', color: C.yellow, gx: 8, gy: 18, gz: 10, rot: 0 },
      { type: 'eye_1x1', color: C.white, gx: 9, gy: 18, gz: 10, rot: 0 },
      { type: 'eye_1x1', color: C.white, gx: 10, gy: 18, gz: 10, rot: 0 },
      { type: 'brick_1x1', color: C.yellow, gx: 11, gy: 18, gz: 10, rot: 0 },

      // Helmet & Glowing Antenna (layer 21 & 24)
      { type: 'tile_2x2', color: C.red, gx: 9, gy: 21, gz: 9, rot: 0 },
      { type: 'cyl_1x1', color: C.gray, gx: 8, gy: 21, gz: 9, rot: 0 },
      { type: 'glow_1x1', color: C.red, gx: 8, gy: 24, gz: 9, rot: 0 },
    ],
  },

  {
    id: 'dino',
    name: '绿色小恐龙',
    emoji: '🦕',
    difficulty: '简单',
    scene: 'meadow',
    desc: '可爱的小霸王龙，有长尾巴、小短手和圆溜溜的大眼睛！',
    bricks: [
      // Legs (layer 0 & 3)
      { type: 'brick_1x2', color: C.green, gx: 8, gy: 0, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 11, gy: 0, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 8, gy: 3, gz: 9, rot: 1 },
      { type: 'brick_1x2', color: C.green, gx: 11, gy: 3, gz: 9, rot: 1 },

      // Tail stretching toward -Z (layer 3 & 6)
      { type: 'brick_2x2', color: C.lime, gx: 9, gy: 3, gz: 7, rot: 0 },
      { type: 'slope_2x2', color: C.green, gx: 9, gy: 3, gz: 5, rot: 2 },

      // Chunky belly & back (layer 6 & 9)
      { type: 'brick_2x4', color: C.green, gx: 8, gy: 6, gz: 9, rot: 0 },
      { type: 'brick_2x2', color: C.lime, gx: 9, gy: 6, gz: 11, rot: 0 },
      { type: 'brick_2x4', color: C.green, gx: 8, gy: 9, gz: 9, rot: 0 },
      // Tiny cute T-Rex arms sticking out toward +Z!
      { type: 'brick_1x1', color: C.lime, gx: 8, gy: 9, gz: 11, rot: 0 },
      { type: 'brick_1x1', color: C.lime, gx: 11, gy: 9, gz: 11, rot: 0 },

      // Neck & Big Dino Head (layer 12 & 15)
      { type: 'brick_2x2', color: C.green, gx: 9, gy: 12, gz: 10, rot: 0 },
      { type: 'brick_2x2', color: C.green, gx: 9, gy: 15, gz: 10, rot: 0 },
      // Snout sticking forward (+Z)
      { type: 'brick_2x2', color: C.lime, gx: 9, gy: 15, gz: 12, rot: 0 },
      // Cute eyes on top of snout/head
      { type: 'eye_1x1', color: C.green, gx: 9, gy: 18, gz: 11, rot: 0 },
      { type: 'eye_1x1', color: C.green, gx: 10, gy: 18, gz: 11, rot: 0 },
      // Spikes along the back!
      { type: 'slope_1x2', color: C.yellow, gx: 9, gy: 12, gz: 8, rot: 2 },
    ],
  },

  {
    id: 'castle',
    name: '迷你城堡',
    emoji: '🏰',
    difficulty: '挑战',
    scene: 'meadow',
    desc: '四座高高塔楼、红尖顶、坚固城墙和发光魔法门！',
    bricks: [
      // 4 Corner Towers (layers 0, 3, 6, 9 + red cones on 12)
      // Front-Left (6,12)
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 0, gz: 12, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 3, gz: 12, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 6, gz: 12, rot: 0 },
      { type: 'cone_2x2', color: C.blue, gx: 6, gy: 9, gz: 12, rot: 0 },
      // Front-Right (12,12)
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 0, gz: 12, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 3, gz: 12, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 6, gz: 12, rot: 0 },
      { type: 'cone_2x2', color: C.blue, gx: 12, gy: 9, gz: 12, rot: 0 },
      // Back-Left (6,6)
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 0, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 3, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 6, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 6, gy: 9, gz: 6, rot: 0 },
      { type: 'cone_2x2', color: C.red, gx: 6, gy: 12, gz: 6, rot: 0 },
      // Back-Right (12,6)
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 0, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 3, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 6, gz: 6, rot: 0 },
      { type: 'cyl_2x2', color: C.gray, gx: 12, gy: 9, gz: 6, rot: 0 },
      { type: 'cone_2x2', color: C.red, gx: 12, gy: 12, gz: 6, rot: 0 },

      // Back wall (z=6..7, x=8..11)
      { type: 'brick_1x4', color: C.gray, gx: 8, gy: 0, gz: 6, rot: 0 },
      { type: 'brick_1x4', color: C.gray, gx: 8, gy: 3, gz: 6, rot: 0 },
      { type: 'brick_1x4', color: C.darkgray, gx: 8, gy: 6, gz: 6, rot: 0 },

      // Left & Right walls (x=6, z=8..11 and x=13, z=8..11)
      { type: 'brick_1x4', color: C.gray, gx: 6, gy: 0, gz: 8, rot: 1 },
      { type: 'brick_1x4', color: C.gray, gx: 6, gy: 3, gz: 8, rot: 1 },
      { type: 'brick_1x4', color: C.gray, gx: 13, gy: 0, gz: 8, rot: 1 },
      { type: 'brick_1x4', color: C.gray, gx: 13, gy: 3, gz: 8, rot: 1 },

      // Front gate arch (x=8..11, z=13) — gap in middle (9..10) for entrance!
      { type: 'brick_1x1', color: C.darkgray, gx: 8, gy: 0, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.darkgray, gx: 11, gy: 0, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.darkgray, gx: 8, gy: 3, gz: 13, rot: 0 },
      { type: 'brick_1x1', color: C.darkgray, gx: 11, gy: 3, gz: 13, rot: 0 },
      { type: 'brick_1x4', color: C.gray, gx: 8, gy: 6, gz: 13, rot: 0 },
      // Castle torches & golden crown
      { type: 'glow_1x1', color: C.orange, gx: 8, gy: 9, gz: 13, rot: 0 },
      { type: 'glow_1x1', color: C.orange, gx: 11, gy: 9, gz: 13, rot: 0 },
      { type: 'brick_1x2', color: C.yellow, gx: 9, gy: 9, gz: 13, rot: 0 },
    ],
  },

  {
    id: 'house',
    name: '阳光小屋',
    emoji: '🏠',
    difficulty: '中等',
    scene: 'meadow',
    desc: '温馨的红屋顶小房子，有明亮玻璃窗、小烟囱和门口的小树！',
    bricks: [
      // Walls layer 0 (4x6 footprint: x=7..12, z=7..10)
      { type: 'brick_1x4', color: C.white, gx: 7, gy: 0, gz: 7, rot: 0 },
      { type: 'brick_1x2', color: C.white, gx: 11, gy: 0, gz: 7, rot: 0 },
      { type: 'brick_1x3', color: C.white, gx: 7, gy: 0, gz: 8, rot: 1 },
      { type: 'brick_1x3', color: C.white, gx: 12, gy: 0, gz: 8, rot: 1 },
      // Front wall with door gap at x=9
      { type: 'brick_1x1', color: C.white, gx: 8, gy: 0, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.white, gx: 10, gy: 0, gz: 10, rot: 0 },

      // Walls layer 3 with glass windows!
      { type: 'brick_1x4', color: C.white, gx: 7, gy: 3, gz: 7, rot: 0 },
      { type: 'brick_1x2', color: C.white, gx: 11, gy: 3, gz: 7, rot: 0 },
      { type: 'brick_1x3', color: C.white, gx: 7, gy: 3, gz: 8, rot: 1 },
      { type: 'brick_1x3', color: C.white, gx: 12, gy: 3, gz: 8, rot: 1 },
      { type: 'brick_1x1', color: C.white, gx: 8, gy: 3, gz: 10, rot: 0 },
      { type: 'window_1x2', color: C.yellow, gx: 10, gy: 3, gz: 10, rot: 0 },

      // Top wall beam (layer 6)
      { type: 'brick_1x4', color: C.yellow, gx: 7, gy: 6, gz: 7, rot: 0 },
      { type: 'brick_1x2', color: C.yellow, gx: 11, gy: 6, gz: 7, rot: 0 },
      { type: 'brick_1x4', color: C.yellow, gx: 7, gy: 6, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.yellow, gx: 11, gy: 6, gz: 10, rot: 0 },
      { type: 'brick_1x2', color: C.yellow, gx: 7, gy: 6, gz: 8, rot: 1 },
      { type: 'brick_1x2', color: C.yellow, gx: 12, gy: 6, gz: 8, rot: 1 },

      // Sloped Red Roof (layer 9)
      { type: 'slope_2x2', color: C.red, gx: 7, gy: 9, gz: 9, rot: 0 },
      { type: 'slope_2x2', color: C.red, gx: 9, gy: 9, gz: 9, rot: 0 },
      { type: 'slope_2x2', color: C.red, gx: 11, gy: 9, gz: 9, rot: 0 },
      { type: 'slope_2x2', color: C.red, gx: 7, gy: 9, gz: 7, rot: 2 },
      { type: 'slope_2x2', color: C.red, gx: 9, gy: 9, gz: 7, rot: 2 },
      { type: 'slope_2x2', color: C.red, gx: 11, gy: 9, gz: 7, rot: 2 },

      // Chimney & Warm Porch Lamp
      { type: 'brick_1x1', color: C.brown, gx: 11, gy: 12, gz: 8, rot: 0 },
      { type: 'glow_1x1', color: C.yellow, gx: 8, gy: 3, gz: 11, rot: 0 },

      // Cute Tree beside the house!
      { type: 'cyl_1x1', color: C.brown, gx: 15, gy: 0, gz: 10, rot: 0 },
      { type: 'cyl_1x1', color: C.brown, gx: 15, gy: 3, gz: 10, rot: 0 },
      { type: 'cone_2x2', color: C.green, gx: 14, gy: 6, gz: 9, rot: 0 },
    ],
  },
];
