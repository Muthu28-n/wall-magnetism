import { CANVAS_HEIGHT, CANVAS_WIDTH, GRAVITY, MAX_LEVEL } from './constants.js';

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function updateGame(state, dt) {
  if (state.status !== 'playing' || state.showHelp) return;

  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'gameover';
    state.failReason = "Time's Up!";
    return;
  }

  const p = state.player;
  const gDir = p.gravityDir || 1;
  if (!p.stuck) {
    p.vy += GRAVITY * gDir * dt;
  } else {
    p.vy = 0;
  }

  // Horizontal move
  p.x += p.vx * dt;
  p.x = Math.max(0, Math.min(CANVAS_WIDTH - p.w, p.x));
  let touchingMag = false;

  for (const plat of state.platforms) {
    if (rectsOverlap(p, plat)) {
      if (p.vx > 0) p.x = plat.x - p.w;
      else if (p.vx < 0) p.x = plat.x + plat.w;
      if (plat.mag) touchingMag = true;
    }
  }

  // Vertical move
  p.y += p.vy * dt;
  p.onGround = false;
  for (const plat of state.platforms) {
    if (rectsOverlap(p, plat)) {
      if (p.vy > 0) {
        p.y = plat.y - p.h;
        p.vy = 0;
        p.onGround = true;
      } else if (p.vy < 0) {
        p.y = plat.y + plat.h;
        p.vy = 0;
        if (plat.mag) touchingMag = true;
      }
    }
  }

  // Check proximity to magnetic walls/ceilings for sticking
  if (p.wantStick) {
    const probe = { x: p.x - 4, y: p.y - 4, w: p.w + 8, h: p.h + 8 };
    for (const plat of state.platforms) {
      if (plat.mag && rectsOverlap(probe, plat)) {
        touchingMag = true;
        break;
      }
    }
    p.stuck = touchingMag;
  } else {
    p.stuck = false;
  }

  if (p.y > CANVAS_HEIGHT) {
    state.status = 'gameover';
    state.failReason = 'Fell into the abyss!';
    return;
  }

  // Move hazards & check collision
  for (const h of state.hazards) {
    h.x += h.vx * dt;
    if (h.x < 40 || h.x + h.w > CANVAS_WIDTH - 40) h.vx *= -1;
    if (rectsOverlap(p, h)) {
      state.status = 'gameover';
      state.failReason = 'Hit a laser hazard!';
      return;
    }
  }

  // Collect Energy Cores
  for (const c of state.cores) {
    if (!c.collected) {
      const dx = p.x + p.w / 2 - c.x;
      const dy = p.y + p.h / 2 - c.y;
      if (Math.hypot(dx, dy) < 28) {
        c.collected = true;
        state.score += 150;
      }
    }
  }

  // Check Exit
  const allCores = state.cores.every((c) => c.collected);
  if (allCores) {
    const dx = p.x + p.w / 2 - state.exit.x;
    const dy = p.y + p.h / 2 - state.exit.y;
    if (Math.hypot(dx, dy) < 32) {
      state.score += Math.round(state.timeLeft * 10);
      state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
    }
  }
}
