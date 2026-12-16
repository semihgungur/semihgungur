import { GLYPHS } from './font.mjs';
import { COLOR, cellPath, n, prng } from './core.mjs';

export function layoutWord(text) {
  const cells = [];
  let col = 0;
  [...text].forEach((ch, i) => {
    const glyph = GLYPHS[ch];
    if (!glyph) {
      col += 3;
      return;
    }
    const top = 7 - glyph.length;
    glyph.forEach((row, r) => {
      for (let c = 0; c < 5; c++) if (row[c] === '1') cells.push({ c: col + c, r: r + top, i });
    });
    col += 6;
  });
  return { cells, cols: Math.max(0, col - 1) };
}

export const wordWidth = (text, pitch) => layoutWord(text).cols * pitch;

export function pixelWord(text, { x, y, pitch, gap = 1, fill = COLOR.text, delay = 0, stagger = 0.08, split = 1, seed = 1 }) {
  const { cells } = layoutWord(text);
  const size = pitch - gap;
  const rand = prng(seed);
  const groups = new Map();
  for (const { c, r, i } of cells) {
    const key = `${i}:${Math.floor(rand() * split)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push([x + c * pitch, y + r * pitch]);
  }
  return [...groups]
    .map(([key, list]) => {
      const [i, s] = key.split(':').map(Number);
      return `<path class="pop" style="animation-delay:${n(delay + i * stagger + s * 0.07)}s" fill="${fill}" d="${cellPath(list, size)}"/>`;
    })
    .join('');
}

export function strip(css, { x, y, count, pitch = 12, size = 8, delay = 0, step = 0.12, fill = COLOR.cyan }) {
  let out = '';
  for (let k = 0; k < count; k++) {
    out += `<rect class="st" x="${x + k * pitch}" y="${y}" width="${size}" height="${size}" fill="${fill}" style="animation-delay:${n(delay + k * step)}s"/>`;
  }
  return out;
}
