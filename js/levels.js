export function getLevelData(level) {
  const baseFloor = { x: 0, y: 560, w: 960, h: 40, mag: false };
  const baseCeil = { x: 0, y: 80, w: 960, h: 24, mag: level >= 2 };

  switch (level) {
    case 1:
      return {
        name: 'Level 1: Magnetic Basics',
        subtitle: 'Press SPACE or Click to flip gravity, or Click the cyan wall to Magnet-Snap!',
        timeLimit: 120,
        start: { x: 80, y: 510 },
        exit: { x: 850, y: 150 },
        cores: [{ x: 460, y: 210, collected: false }],
        platforms: [
          baseFloor,
          { x: 0, y: 80, w: 960, h: 24, mag: true },
          { x: 240, y: 420, w: 140, h: 24, mag: false },
          { x: 440, y: 250, w: 32, h: 220, mag: true },
          { x: 700, y: 200, w: 240, h: 24, mag: false },
        ],
        hazards: [],
      };
    case 2:
      return {
        name: 'Level 2: Ceiling Walk',
        subtitle: 'Stick to the cyan ceiling to cross the gap!',
        timeLimit: 120,
        start: { x: 80, y: 510 },
        exit: { x: 860, y: 510 },
        cores: [{ x: 480, y: 140, collected: false }],
        platforms: [
          { x: 0, y: 560, w: 260, h: 40, mag: false },
          { x: 700, y: 560, w: 260, h: 40, mag: false },
          baseCeil,
          { x: 180, y: 340, w: 28, h: 180, mag: true },
          { x: 750, y: 340, w: 28, h: 180, mag: true },
        ],
        hazards: [{ x: 300, y: 575, w: 360, h: 25, vx: 0 }],
      };
    case 3:
      return {
        name: 'Level 3: Dual Cores',
        subtitle: 'Collect both Energy Cores using magnetic walls!',
        timeLimit: 120,
        start: { x: 80, y: 510 },
        exit: { x: 870, y: 160 },
        cores: [
          { x: 240, y: 160, collected: false },
          { x: 680, y: 490, collected: false },
        ],
        platforms: [
          baseFloor,
          baseCeil,
          { x: 220, y: 220, w: 26, h: 240, mag: true },
          { x: 500, y: 300, w: 26, h: 220, mag: true },
          { x: 760, y: 210, w: 160, h: 24, mag: false },
        ],
        hazards: [{ x: 340, y: 536, w: 90, h: 24, vx: 110 }],
      };
    case 4:
      return {
        name: 'Level 4: Moving Hazards',
        subtitle: 'Dodge patrolling laser drones while sticking to walls!',
        timeLimit: 120,
        start: { x: 70, y: 510 },
        exit: { x: 880, y: 510 },
        cores: [
          { x: 300, y: 140, collected: false },
          { x: 660, y: 140, collected: false },
        ],
        platforms: [
          baseFloor,
          baseCeil,
          { x: 220, y: 200, w: 26, h: 260, mag: true },
          { x: 470, y: 260, w: 26, h: 220, mag: true },
          { x: 720, y: 200, w: 26, h: 260, mag: true },
        ],
        hazards: [
          { x: 280, y: 340, w: 80, h: 20, vx: 140 },
          { x: 540, y: 440, w: 80, h: 20, vx: -150 },
        ],
      };
    case 5:
      return {
        name: 'Level 5: Vertical Shaft',
        subtitle: 'Climb the twin magnetic shafts and grab 3 Cores!',
        timeLimit: 120,
        start: { x: 80, y: 510 },
        exit: { x: 880, y: 150 },
        cores: [
          { x: 280, y: 360, collected: false },
          { x: 480, y: 150, collected: false },
          { x: 680, y: 360, collected: false },
        ],
        platforms: [
          baseFloor,
          baseCeil,
          { x: 260, y: 180, w: 26, h: 300, mag: true },
          { x: 470, y: 240, w: 26, h: 260, mag: true },
          { x: 670, y: 180, w: 26, h: 300, mag: true },
          { x: 800, y: 200, w: 140, h: 24, mag: false },
        ],
        hazards: [
          { x: 320, y: 536, w: 100, h: 24, vx: 160 },
          { x: 540, y: 280, w: 80, h: 20, vx: -160 },
        ],
      };
    case 6:
    default:
      return {
        name: 'Level 6: Mag-Core Gauntlet',
        subtitle: 'Final Stage: 3 Cores, fast hazards, precision magnetism!',
        timeLimit: 120,
        start: { x: 70, y: 510 },
        exit: { x: 880, y: 150 },
        cores: [
          { x: 240, y: 140, collected: false },
          { x: 480, y: 490, collected: false },
          { x: 720, y: 140, collected: false },
        ],
        platforms: [
          baseFloor,
          baseCeil,
          { x: 220, y: 180, w: 24, h: 280, mag: true },
          { x: 470, y: 180, w: 24, h: 260, mag: true },
          { x: 710, y: 180, w: 24, h: 280, mag: true },
          { x: 820, y: 200, w: 120, h: 24, mag: false },
        ],
        hazards: [
          { x: 260, y: 310, w: 90, h: 20, vx: 190 },
          { x: 520, y: 410, w: 90, h: 20, vx: -190 },
          { x: 360, y: 536, w: 100, h: 24, vx: 170 },
        ],
      };
  }
}
