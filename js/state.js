import { getLevelData } from './levels.js';

export function createGameState(level = 1, carryScore = 0) {
  const data = getLevelData(level);
  return {
    status: 'playing',
    showHelp: false,
    level,
    name: data.name,
    subtitle: data.subtitle,
    timeLeft: data.timeLimit,
    score: carryScore,
    player: {
      x: data.start.x,
      y: data.start.y,
      w: 26,
      h: 26,
      vx: 0,
      vy: 0,
      onGround: false,
      stuck: false,
      wantStick: false,
    },
    platforms: data.platforms,
    cores: data.cores,
    hazards: data.hazards,
    exit: data.exit,
    failReason: '',
  };
}
