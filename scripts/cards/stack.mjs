import { COLOR, FONT, W, svg, frame, esc, n } from '../lib/core.mjs';
import { layoutWord, pixelWord } from '../lib/pixel.mjs';
import { cellPath } from '../lib/core.mjs';
import { stack } from '../site.mjs';

const H = 424;
const COL_W = 183;

function monogram(text, x, y) {
  const { cells, cols } = layoutWord(text);
  const pitch = 3;
  const ox = x + (40 - cols * pitch) / 2;
  const oy = y + (40 - 7 * pitch) / 2;
  return cellPath(cells.map(({ c, r }) => [ox + c * pitch, oy + r * pitch]), pitch - 0.5 > 2 ? 3 : 2);
}

export function stackCard() {
  const css = [
    `@keyframes tile{0%,100%{opacity:0}6%,14%{opacity:1}24%{opacity:0}}`,
    `@keyframes ink{0%,100%{fill:${COLOR.sub}}6%,14%{fill:${COLOR.hi}}24%{fill:${COLOR.sub}}}`,
    '.tl{opacity:0;animation:tile 9s linear infinite}.ik{animation:ink 9s linear infinite}',
  ];
  let k = 0;
  const groups = stack
    .map((group, gi) => {
      const x = 36 + gi * (COL_W + 12);
      const head =
        `<text class="rise" style="animation-delay:${n(0.3 + gi * 0.12)}s" x="${x}" y="116" font-family="${FONT.sans}" font-size="18" font-weight="600" fill="${COLOR.text}">${esc(group.title)}</text>` +
        `<rect x="${x}" y="126" width="${COL_W - 20}" height="1" fill="${COLOR.line}"/>`;
      const items = group.items
        .map(([mono, name], ri) => {
          const y = 146 + ri * 52;
          const delay = n(0.6 + k++ * 0.34);
          return (
            `<rect x="${x}" y="${y}" width="40" height="40" fill="${COLOR.surface}" stroke="${COLOR.line}" stroke-width="1"/>` +
            `<rect class="tl" style="animation-delay:${delay}s" x="${x}" y="${y}" width="40" height="40" fill="${COLOR.deep}" stroke="${COLOR.cyan}" stroke-width="1"/>` +
            `<path class="ik" style="animation-delay:${delay}s" d="${monogram(mono, x, y)}"/>` +
            `<text x="${x + 52}" y="${y + 26}" font-family="${FONT.sans}" font-size="16" fill="${COLOR.text}">${esc(name)}</text>`
          );
        })
        .join('');
      return head + items;
    })
    .join('');

  const body = frame(W, H) + pixelWord('STACK', { x: 36, y: 36, pitch: 6, delay: 0.1, stagger: 0.09, split: 2, seed: 31 }) + groups;

  return svg({
    w: W,
    h: H,
    title: 'Tech stack',
    desc: 'Technologies in four groups. Languages: PHP, JavaScript, Python, HTML, CSS. Backend: Node.js, REST APIs, JSON, MVC. Infrastructure: Windows Server, IIS, Linux, Cloudflare, networking. Tools: Git, GitHub, VS Code, Vite, Three.js.',
    css,
    body,
  });
}
