import { JUMP_VEL, MOVE_SPEED } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();

  canvas.addEventListener('mousedown', () => {
    const state = getState();
    if (state.showHelp) { state.showHelp = false; return; }
    if (state.status === 'level_clear') { onNextLevel(); return; }
    if (state.status === 'victory' || state.status === 'gameover') { onRestart(); }
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();
    if (key === 'r') { onRestart(); return; }
    if (key === 'h' || key === 'escape') { state.showHelp = !state.showHelp; return; }
    if (key === ' ' && state.status === 'level_clear') { onNextLevel(); return; }

    if ((key === 'w' || key === 'arrowup' || key === ' ') && (state.player.onGround || state.player.stuck)) {
      state.player.stuck = false;
      state.player.vy = JUMP_VEL;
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
    p.wantStick = keys.has('shift') || keys.has(' ');
  };
}
