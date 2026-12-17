import { CANVAS_HEIGHT, CANVAS_WIDTH, MOVE_SPEED } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((e.clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    };
  }

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) { state.showHelp = false; return; }
    if (state.status === 'level_clear') { onNextLevel(); return; }
    if (state.status === 'victory' || state.status === 'gameover') { onRestart(); return; }

    const pos = toCanvasCoords(e);
    // Click on a cyan magnetic wall to magnet-snap toward it
    for (const plat of state.platforms) {
      if (plat.mag && pos.x >= plat.x - 20 && pos.x <= plat.x + plat.w + 20 && pos.y >= plat.y - 20 && pos.y <= plat.y + plat.h + 20) {
        const p = state.player;
        const targetX = Math.max(plat.x - p.w, Math.min(plat.x + plat.w, pos.x - p.w / 2));
        const targetY = Math.max(plat.y - p.h, Math.min(plat.y + plat.h, pos.y - p.h / 2));
        p.vx = (targetX - p.x) * 6;
        p.vy = (targetY - p.y) * 6;
        p.stuck = false;
        return;
      }
    }

    // Otherwise click flips magnetic gravity polarity
    state.player.gravityDir = (state.player.gravityDir || 1) * -1;
    state.player.stuck = false;
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();
    if (key === 'r') { onRestart(); return; }
    if (key === 'h' || key === 'escape') { state.showHelp = !state.showHelp; return; }
    if (key === ' ' && state.status === 'level_clear') { onNextLevel(); return; }

    if (key === ' ' || key === 'w' || key === 'arrowup') {
      e.preventDefault();
      state.player.gravityDir = (state.player.gravityDir || 1) * -1;
      state.player.stuck = false;
    }
    keys.add(key);
  });

  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  return function applyInput() {
    const state = getState();
    const p = state.player;
    if (state.status !== 'playing' || state.showHelp) { p.vx = 0; return; }

    p.vx = 0;
    if (keys.has('a') || keys.has('arrowleft')) p.vx -= MOVE_SPEED;
    if (keys.has('d') || keys.has('arrowright')) p.vx += MOVE_SPEED;
    p.wantStick = keys.has('shift');
  };
}
