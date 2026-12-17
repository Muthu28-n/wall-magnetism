import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function renderGame(ctx, state) {
  ctx.fillStyle = '#09101a';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Platforms & magnetic surfaces
  for (const plat of state.platforms) {
    ctx.fillStyle = plat.mag ? '#0ea5e9' : '#263547';
    ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
    if (plat.mag) {
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2;
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(plat.x - 4, plat.y - 4, plat.w + 8, plat.h + 8);
      ctx.setLineDash([]);
    }
  }

  // Hazards
  for (const h of state.hazards) {
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(h.x, h.y, h.w, h.h);
  }

  // Energy Cores
  for (const c of state.cores) {
    if (c.collected) continue;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(c.x, c.y, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Exit Gate
  const allCores = state.cores.every((c) => c.collected);
  ctx.fillStyle = allCores ? '#4ade80' : '#475569';
  ctx.beginPath();
  ctx.arc(state.exit.x, state.exit.y, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#09101a';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT', state.exit.x, state.exit.y + 1);

  // Player
  const p = state.player;
  ctx.fillStyle = p.stuck ? '#38bdf8' : '#e2e8f0';
  ctx.fillRect(p.x, p.y, p.w, p.h);
  if (p.stuck) {
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 3;
    ctx.strokeRect(p.x - 3, p.y - 3, p.w + 6, p.h + 6);
  }

  // HUD
  ctx.fillStyle = 'rgba(12, 19, 30, 0.88)';
  ctx.fillRect(14, 14, CANVAS_WIDTH - 28, 56);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
  ctx.strokeRect(14, 14, CANVAS_WIDTH - 28, 56);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f8fbff';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(state.name, 28, 34);
  ctx.fillStyle = '#bfd4e6';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.subtitle, 28, 54);

  const coresDone = state.cores.filter((c) => c.collected).length;
  ctx.textAlign = 'right';
  ctx.fillStyle = state.timeLeft <= 10 ? '#ff4d6d' : '#38bdf8';
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillText(`${state.timeLeft.toFixed(1)}s`, CANVAS_WIDTH - 28, 35);
  ctx.fillStyle = '#f8fbff';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(`Cores: ${coresDone}/${state.cores.length}  |  Score: ${state.score}`, CANVAS_WIDTH - 28, 55);

  if (state.showHelp) {
    drawOverlay(ctx, 'How to Play: Wall Magnetism', 'Move with A/D, jump with W/Space. Hold SHIFT (or Space in mid-air) to stick to glowing cyan walls & ceilings!', 'Click or press H / ESC to resume', '#38bdf8');
  } else if (state.status === 'level_clear') {
    drawOverlay(ctx, `Level ${state.level} Complete!`, `Score: ${state.score}`, `Press SPACE or Click for Level ${state.level + 1}`, '#4ade80');
  } else if (state.status === 'victory') {
    drawOverlay(ctx, 'Magnetism Master! You Win!', `Final Score: ${state.score}`, 'Press R or Click to play again', '#4ade80');
  } else if (state.status === 'gameover') {
    drawOverlay(ctx, 'Game Over!', state.failReason, 'Press R or Click to try again', '#ff4d6d');
  }
}

function drawOverlay(ctx, title, sub, action, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(6, 10, 16, 0.88)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 30);
  ctx.fillStyle = '#f8fbff';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(sub, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 12);
  ctx.fillStyle = '#bfd4e6';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText(action, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}
