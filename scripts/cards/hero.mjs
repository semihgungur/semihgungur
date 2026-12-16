import { COLOR, FONT, W, svg, frame, cellPath, prng, n, esc, typedLine } from '../lib/core.mjs';
import { pixelWord } from '../lib/pixel.mjs';
import { profile } from '../site.mjs';

const H = 456;
const P = 12;
const S = 10;
const GX = 516;
const GY = 48;
const COLS = 24;
const ROWS = 32;

const at = (c, r) => [GX + c * P, GY + r * P];

function glyphCells() {
  const cells = [];
  for (let r = 0; r < 15; r++) {
    const d = r <= 7 ? r : 14 - r;
    for (let k = 0; k < 3; k++) cells.push({ c: 1 + d + k, r: 9 + r, level: k });
  }
  for (let c = 13; c <= 20; c++) for (const r of [22, 23]) cells.push({ c, r, level: 2 });
  return cells;
}

export function hero() {
  const css = [];
  const glyph = glyphCells();
  const glyphKey = new Set(glyph.map(({ c, r }) => `${c},${r}`));

  const base = [];
  const waves = Array.from({ length: 14 }, () => []);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      base.push(at(c, r));
      waves[Math.min(13, Math.floor((c + r) / 4))].push(at(c, r));
    }
  }

  const shades = [COLOR.mid, COLOR.cyan, COLOR.hi];
  const forms = new Map();
  for (const { c, r, level } of glyph) {
    const key = `${Math.floor(c / 2)}:${level}`;
    if (!forms.has(key)) forms.set(key, []);
    forms.get(key).push(at(c, r));
  }

  const rand = prng(7);
  const sparks = Array.from({ length: 6 }, () => []);
  let placed = 0;
  while (placed < 84) {
    const c = Math.floor(rand() * COLS);
    const r = Math.floor(rand() * ROWS);
    if (glyphKey.has(`${c},${r}`) || [2, 29].includes(r) || c === 22) continue;
    sparks[placed % 6].push(at(c, r));
    placed++;
  }

  const name = profile.heroName;
  const [h1, h2] = name;

  const rails =
    `<g style="animation:railA 10s steps(21,end) infinite"><path fill="${COLOR.hi}" d="${cellPath([at(2, 2)], S)}"/><path fill="${COLOR.cyan}" opacity=".5" d="${cellPath([at(1, 2)], S)}"/><path fill="${COLOR.cyan}" opacity=".22" d="${cellPath([at(0, 2)], S)}"/></g>` +
    `<g style="animation:railB 13s steps(21,end) infinite"><path fill="${COLOR.hi}" d="${cellPath([at(21, 29)], S)}"/><path fill="${COLOR.cyan}" opacity=".5" d="${cellPath([at(22, 29)], S)}"/><path fill="${COLOR.cyan}" opacity=".22" d="${cellPath([at(23, 29)], S)}"/></g>` +
    `<g style="animation:railC 12s steps(24,end) infinite"><path fill="${COLOR.hi}" d="${cellPath([at(22, 4)], S)}"/><path fill="${COLOR.cyan}" opacity=".5" d="${cellPath([at(22, 3)], S)}"/><path fill="${COLOR.cyan}" opacity=".22" d="${cellPath([at(22, 2)], S)}"/></g>`;

  css.push(
    '@keyframes railA{to{transform:translateX(252px)}}',
    '@keyframes railB{to{transform:translateX(-252px)}}',
    '@keyframes railC{to{transform:translateY(288px)}}',
    '@keyframes sweep{0%{transform:translateX(0);opacity:0}8%{opacity:1}62%{transform:translateX(410px);opacity:1}72%,100%{transform:translateX(430px);opacity:0}}',
    '.sw{opacity:0;animation:sweep 7s linear 3.4s infinite}'
  );

  const terminal =
    `<path d="M0 36H${W}" stroke="${COLOR.line}" stroke-width="1"/>` +
    [0, 1, 2].map((k) => `<rect x="${20 + k * 16}" y="14" width="8" height="8" fill="${k === 2 ? COLOR.cyan : COLOR.line}"/>`).join('') +
    `<text x="84" y="23" font-family="${FONT.mono}" font-size="14" fill="${COLOR.mute}">~/semihgungur</text>` +
    `<path d="M492 36V${H}" stroke="${COLOR.line}" stroke-width="1"/>`;

  const body =
    frame(W, H) +
    terminal +
    `<path fill="${COLOR.dim}" d="${cellPath(base, S)}"/>` +
    waves.map((list, i) => `<path class="wv" fill="${COLOR.cyan}" style="animation-delay:${n(i * 0.32)}s" d="${cellPath(list, S)}"/>`).join('') +
    sparks.map((list, i) => `<path class="tw" fill="${COLOR.cyan}" style="animation-duration:${n(3.2 + i * 0.9)}s;animation-delay:${n(i * 0.7)}s" d="${cellPath(list, S)}"/>`).join('') +
    [...forms]
      .map(([key, list]) => {
        const [b, level] = key.split(':').map(Number);
        return `<path class="fm" fill="${shades[level]}" style="animation-delay:${n(1 + b * 0.09)}s" d="${cellPath(list, S)}"/>`;
      })
      .join('') +
    rails +
    typedLine(css, 'p', { parts: [['$ ', COLOR.cyan], ['whoami', COLOR.text]], x: 36, y: 74, size: 17, cw: 10, start: 0.3 }) +
    pixelWord(h1, { x: 36, y: 112, pitch: P, gap: 2, delay: 1, stagger: 0.1, split: 3, seed: 3 }) +
    pixelWord(h2, { x: 36, y: 220, pitch: P, gap: 2, delay: 1.5, stagger: 0.1, split: 3, seed: 5 }) +
    `<defs><linearGradient id="sc" x1="0" x2="1"><stop offset="0" stop-color="${COLOR.cyan}" stop-opacity="0"/><stop offset=".6" stop-color="${COLOR.cyan}" stop-opacity=".2"/><stop offset="1" stop-color="${COLOR.cyan}" stop-opacity="0"/></linearGradient></defs>` +
    `<rect class="sw" x="36" y="88" width="44" height="216" fill="url(#sc)"/>` +
    typedLine(css, 'a', { parts: [['> ', COLOR.cyan], [profile.roles[0], COLOR.text]], x: 36, y: 340, size: 19, cw: 11, start: 2.9 }) +
    typedLine(css, 'b', { parts: [['> ', COLOR.cyan], [profile.roles[1], COLOR.text]], x: 36, y: 366, size: 19, cw: 11, start: 4, last: true }) +
    `<text class="rise" style="animation-delay:5.3s" x="36" y="406" font-family="${FONT.sans}" font-size="17" fill="${COLOR.sub}">${esc(profile.tagline)}</text>` +
    `<rect class="rise" style="animation-delay:5.5s" x="36" y="420" width="8" height="8" fill="${COLOR.cyan}"/>` +
    `<text class="rise" style="animation-delay:5.5s" x="54" y="428" font-family="${FONT.mono}" font-size="14" fill="${COLOR.mute}">${esc(profile.location)}</text>`;

  return svg({
    w: W,
    h: H,
    title: `${profile.name}, ${profile.roles[0].toLowerCase()}`,
    desc: 'Animated hero card: a terminal types the name and roles while a pixel grid forms a command prompt glyph.',
    css,
    body,
  });
}
