import { COLOR, FONT, W, svg, frame, typedLine } from '../lib/core.mjs';
import { pixelWord, strip } from '../lib/pixel.mjs';
import { profile } from '../site.mjs';

export function contactHead() {
  const css = [];
  const sig = `© ${profile.year} ${profile.name}`;
  const body =
    frame(W, 120) +
    pixelWord('CONTACT', { x: 36, y: 36, pitch: 6, delay: 0.1, stagger: 0.08, split: 2, seed: 61 }) +
    strip(css, { x: 36, y: 94, count: 12, pitch: 12, size: 4, step: 0.14 }) +
    typedLine(css, 's', { parts: [[sig, COLOR.sub]], x: W - 36 - sig.length * 10, y: 100, size: 17, cw: 10, start: 0.8, per: 0.07, last: true, cover: COLOR.bg });
  return svg({ w: W, h: 120, title: 'Contact', desc: `Contact section heading with the signature ${sig}.`, css, body });
}

export function footer() {
  const css = [];
  const levels = [COLOR.dim, COLOR.deep, COLOR.mid, COLOR.cyan];
  let cells = '';
  for (let i = 0; i < 28; i++) {
    const lv = Math.min(3, Math.floor((i / 27) * 4));
    cells += `<rect class="pop" style="animation-delay:${(i * 0.05).toFixed(2)}s" x="${i * 12}" y="22" width="8" height="8" fill="${levels[lv]}"/>`;
  }
  const body =
    cells +
    `<text x="${W}" y="31" text-anchor="end" font-family="${FONT.mono}" font-size="13" fill="${COLOR.mute}">Built with Node.js and plain SVG</text>`;
  return svg({ w: W, h: 52, title: 'Footer', desc: 'Pixel gradient strip and a note that the page is built with Node.js and plain SVG.', css, body });
}

export function divider() {
  const css = ['@keyframes run{to{transform:translateX(828px)}}'];
  let dots = '';
  for (let i = 0; i < 70; i++) dots += `M${i * 12} 10h4v4h-4z`;
  const body =
    `<path fill="${COLOR.line}" d="${dots}"/>` +
    `<g style="animation:run 12s steps(69,end) infinite"><rect x="0" y="10" width="4" height="4" fill="${COLOR.cyan}"/><rect x="-12" y="10" width="4" height="4" fill="${COLOR.cyan}" opacity=".45"/><rect x="-24" y="10" width="4" height="4" fill="${COLOR.cyan}" opacity=".2"/></g>`;
  return svg({ w: W, h: 24, title: 'Divider', desc: 'Dotted separator with a small square travelling along it.', css, body });
}
