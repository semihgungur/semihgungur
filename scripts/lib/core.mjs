export const W = 840;

export const COLOR = {
  bg: '#090b0f',
  surface: '#0f1319',
  line: '#232b36',
  dim: '#121820',
  mute: '#5b6674',
  sub: '#98a4b3',
  text: '#eef3f8',
  cyan: '#38d6ff',
  hi: '#a6ecff',
  mid: '#1790b3',
  deep: '#0c3a4b',
};

export const LEVELS = [COLOR.dim, COLOR.deep, COLOR.mid, COLOR.cyan, COLOR.hi];

export const FONT = {
  mono: "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace",
  sans: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif",
};

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const n = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100));

export function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const cellPath = (cells, size) =>
  cells.map(([x, y]) => `M${n(x)} ${n(y)}h${size}v${size}h-${size}z`).join('');

export function bitmap(rows, x, y, pitch, gap = 1) {
  const cells = [];
  rows.forEach((row, r) => [...row].forEach((ch, c) => ch === '#' && cells.push([x + c * pitch, y + r * pitch])));
  return cellPath(cells, pitch - gap);
}

export function frame(w, h, fill = COLOR.bg, notch = 8) {
  const d = `M${notch} 0H${w - notch}V${notch}H${w}V${h - notch}H${w - notch}V${h}H${notch}V${h - notch}H0V${notch}H${notch}z`;
  return `<path d="${d}" fill="${fill}" stroke="${COLOR.line}" stroke-width="2"/>`;
}

const BASE_CSS = `
.pop{animation:pop .5s ease-out both}
.rise{animation:rise .7s ease-out both}
.wv{opacity:0;animation:wave 7s linear infinite both}
.tw{opacity:.1;animation:twinkle 4s ease-in-out infinite}
.fm{animation:form 9s linear infinite both}
.st{opacity:.18;animation:strip 3.6s ease-in-out infinite}
.cover{transform-box:fill-box;transform-origin:100% 50%}
.cur{opacity:0}
.bl{animation:blink 1.1s steps(1,end) infinite}
@keyframes pop{0%{opacity:0}35%{opacity:1;fill:#a6ecff}100%{opacity:1}}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes blink{0%,54%{opacity:1}55%,100%{opacity:0}}
@keyframes wave{0%{opacity:0}6%{opacity:.3}20%{opacity:0}100%{opacity:0}}
@keyframes twinkle{0%,100%{opacity:.08}50%{opacity:.6}}
@keyframes form{0%{opacity:0}10%{opacity:1}68%{opacity:1}84%{opacity:0}100%{opacity:0}}
@keyframes strip{0%,100%{opacity:.18}12%{opacity:1}36%{opacity:.18}}
@keyframes unfurl{to{transform:scaleX(0)}}
@keyframes show{to{opacity:1}}
@keyframes span{0%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.cover{display:none}}
`;

export function svg({ w, h, title, desc, css = [], body }) {
  const style = (BASE_CSS + css.join('')).replace(/\n/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>${style}</style>
${body}
</svg>
`;
}

export function typedLine(css, id, { parts, x, y, size = 18, cw = 11, start, per = 0.045, last = false, cover = COLOR.bg }) {
  const count = parts.reduce((sum, [t]) => sum + t.length, 0);
  const width = count * cw;
  const dur = n(count * per);
  css.push(`@keyframes cx${id}{to{transform:translateX(${width}px)}}`);
  const spans = parts.map(([t, fill]) => `<tspan fill="${fill}">${esc(t)}</tspan>`).join('');
  const caretY = y - size * 0.82;
  const caretH = size * 1.02;
  const caret = last
    ? `<g class="cur" style="animation:show .01s steps(1,end) ${n(start)}s forwards"><rect class="bl" x="${x}" y="${n(caretY)}" width="${cw - 1}" height="${n(caretH)}" fill="${COLOR.cyan}" style="animation-delay:${n(start + count * per)}s"/></g>`
    : `<g class="cur" style="animation:span ${dur}s steps(1,end) ${n(start)}s forwards"><rect x="${x}" y="${n(caretY)}" width="${cw - 1}" height="${n(caretH)}" fill="${COLOR.cyan}"/></g>`;
  return (
    `<text x="${x}" y="${y}" font-family="${FONT.mono}" font-size="${size}" textLength="${width}" lengthAdjust="spacing" xml:space="preserve">${spans}</text>` +
    `<rect class="cover" x="${x}" y="${n(y - size)}" width="${width}" height="${n(size * 1.4)}" fill="${cover}" style="animation:unfurl ${dur}s steps(${count},end) ${n(start)}s both"/>` +
    `<g style="animation:cx${id} ${dur}s steps(${count},end) ${n(start)}s both">${caret}</g>`
  );
}
