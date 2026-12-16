import { COLOR, LEVELS, FONT, W, svg, frame, cellPath, esc, n } from '../lib/core.mjs';
import { pixelWord } from '../lib/pixel.mjs';

const H = 424;
const PITCH = 14;
const SIZE = 11;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LANG_COLOR = { JavaScript: '#f1e05a', HTML: '#e34c26', Python: '#3572a5', PHP: '#4f5d95', CSS: '#563d7c' };

const prettyDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

export function activity(data) {
  const days = [...data.days].sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const first = new Date(`${days[0][0]}T00:00:00Z`);
  const offset = first.getUTCDay();
  const dayIndex = (iso) => Math.round((Date.parse(`${iso}T00:00:00Z`) - first) / 864e5) + offset;
  const cols = Math.floor(dayIndex(days.at(-1)[0]) / 7) + 1;
  const gw = cols * PITCH - (PITCH - SIZE);
  const gx = Math.round((W - gw) / 2);
  const gy = 250;

  const buckets = new Map();
  const live = [];
  const monthMarks = [];
  for (const [iso, level] of days) {
    const i = dayIndex(iso);
    const col = Math.floor(i / 7);
    const row = i % 7;
    const pos = [gx + col * PITCH, gy + row * PITCH];
    const key = `${col}:${level}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(pos);
    if (level > 0) live.push(pos);
    if (iso.endsWith('-01')) monthMarks.push([col, MONTHS[Number(iso.slice(5, 7)) - 1]]);
  }

  const cells = [...buckets]
    .map(([key, list]) => {
      const [col, level] = key.split(':').map(Number);
      return `<path class="pop" style="animation-delay:${n(0.5 + col * 0.04)}s" fill="${LEVELS[level]}" d="${cellPath(list, SIZE)}"/>`;
    })
    .join('');

  let lastCol = -9;
  const months = monthMarks
    .filter(([col]) => {
      const ok = col - lastCol >= 3;
      if (ok) lastCol = col;
      return ok;
    })
    .map(([col, name]) => `<text x="${gx + col * PITCH}" y="${gy - 10}" font-family="${FONT.mono}" font-size="13" fill="${COLOR.mute}">${name}</text>`)
    .join('');

  const activeDays = days.filter(([, l]) => l > 0).length;
  const stats = [
    [String(data.contributions), 'contributions', 'in the last year'],
    [String(data.publicRepos), 'public', 'repositories'],
    [String(activeDays), 'days with', 'activity'],
  ]
    .map(([value, a, b], i) => {
      const x = 36 + i * 268;
      return (
        pixelWord(value, { x, y: 104, pitch: 6, delay: 0.4 + i * 0.25, stagger: 0.07, seed: 41 + i, fill: COLOR.cyan }) +
        `<text class="rise" style="animation-delay:${n(0.9 + i * 0.25)}s" x="${x}" y="178" font-family="${FONT.sans}" font-size="16" fill="${COLOR.sub}">${esc(a)}</text>` +
        `<text class="rise" style="animation-delay:${n(1 + i * 0.25)}s" x="${x}" y="198" font-family="${FONT.sans}" font-size="16" fill="${COLOR.sub}">${esc(b)}</text>`
      );
    })
    .join('');

  const langs = [...new Set(data.repos.map((r) => r.language).filter(Boolean))];
  let lx = 36;
  const langRow = langs
    .map((name) => {
      const out =
        `<rect x="${lx}" y="${H - 54}" width="10" height="10" fill="${LANG_COLOR[name] ?? COLOR.mid}"/>` +
        `<text x="${lx + 18}" y="${H - 45}" font-family="${FONT.mono}" font-size="14" fill="${COLOR.sub}">${esc(name)}</text>`;
      lx += 18 + name.length * 8.4 + 24;
      return out;
    })
    .join('');

  const css = [
    `@keyframes band{0%{transform:translateX(0)}100%{transform:translateX(${gw + 60}px)}}`,
    '@keyframes bandfade{0%{opacity:0}6%{opacity:1}94%{opacity:1}100%{opacity:0}}',
    '.bd{animation:band 7s linear 3s infinite,bandfade 7s linear 3s infinite}',
  ];

  const body =
    frame(W, H) +
    pixelWord('ACTIVITY', { x: 36, y: 36, pitch: 6, delay: 0.1, stagger: 0.07, split: 2, seed: 51 }) +
    stats +
    months +
    `<defs><linearGradient id="bg" x1="0" x2="1"><stop offset="0" stop-color="${COLOR.cyan}" stop-opacity="0"/><stop offset=".7" stop-color="${COLOR.cyan}" stop-opacity=".16"/><stop offset="1" stop-color="${COLOR.cyan}" stop-opacity="0"/></linearGradient><clipPath id="gc"><rect x="${gx}" y="${gy - 2}" width="${gw}" height="${7 * PITCH}"/></clipPath></defs>` +
    cells +
    `<path class="tw" style="animation-duration:3.4s;animation-delay:2s" fill="${COLOR.hi}" d="${cellPath(live, SIZE)}"/>` +
    `<g clip-path="url(#gc)"><rect class="bd" x="${gx - 60}" y="${gy - 2}" width="60" height="${7 * PITCH}" fill="url(#bg)"/></g>` +
    langRow +
    `<text x="${W - 36}" y="${H - 45}" text-anchor="end" font-family="${FONT.mono}" font-size="13" fill="${COLOR.mute}">snapshot ${prettyDate(data.fetchedAt)}</text>`;

  return svg({
    w: W,
    h: H,
    title: 'GitHub activity',
    desc: `Contribution calendar for the last year with ${data.contributions} contributions, ${data.publicRepos} public repositories and ${activeDays} active days. Languages: ${langs.join(', ')}. Snapshot taken ${data.fetchedAt}.`,
    css,
    body,
  });
}
