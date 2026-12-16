import { COLOR, FONT, W, svg, frame, bitmap, esc, n } from '../lib/core.mjs';
import { ICONS } from '../lib/font.mjs';
import { pixelWord, strip } from '../lib/pixel.mjs';
import { projects } from '../site.mjs';

export function projectsHead() {
  const css = [];
  const body =
    frame(W, 96) +
    pixelWord('PROJECTS', { x: 36, y: 27, pitch: 6, delay: 0.1, stagger: 0.07, split: 2, seed: 21 }) +
    strip(css, { x: 540, y: 44, count: 22, pitch: 12, size: 8, step: 0.14 });
  return svg({ w: W, h: 96, title: 'Projects', desc: 'Section heading for selected projects.', css, body });
}

export function projectCard(p, index) {
  const css = [];
  const H = 160;
  const cw = 8.4;
  let tx = 112;
  const tags = p.tags
    .map((tag) => {
      const tw = tag.length * cw;
      const out =
        `<rect x="${n(tx)}" y="116" width="${n(tw + 16)}" height="24" fill="none" stroke="${COLOR.line}" stroke-width="1"/>` +
        `<text x="${n(tx + 8)}" y="133" font-family="${FONT.mono}" font-size="14" textLength="${n(tw)}" lengthAdjust="spacing" fill="${COLOR.cyan}">${esc(tag)}</text>`;
      tx += tw + 16 + 8;
      return out;
    })
    .join('');

  const body =
    frame(W, H, COLOR.surface) +
    strip(css, { x: 16, y: 20, count: 9, pitch: 12, size: 4, step: 0.16, delay: index * 0.5 }).replace(/x="16"/g, 'x="16"') +
    `<path fill="${COLOR.cyan}" d="${bitmap(ICONS[p.icon], 40, 48, 7)}"/>` +
    `<text x="112" y="50" font-family="${FONT.sans}" font-size="26" font-weight="600" fill="${COLOR.text}">${esc(p.name)}</text>` +
    `<rect class="tw" style="animation-delay:${n(index * 0.6)}s;animation-duration:2.4s" x="${W - 36 - p.status.length * 8.4 - 18}" y="36" width="8" height="8" fill="${COLOR.cyan}"/>` +
    `<text x="${W - 36}" y="45" text-anchor="end" font-family="${FONT.mono}" font-size="14" fill="${COLOR.sub}">${esc(p.status)}</text>` +
    p.lines.map((line, i) => `<text x="112" y="${80 + i * 22}" font-family="${FONT.sans}" font-size="17" fill="${COLOR.sub}">${esc(line)}</text>`).join('') +
    tags +
    `<text x="${W - 36}" y="133" text-anchor="end" font-family="${FONT.mono}" font-size="14" fill="${COLOR.mute}">${esc(p.path)}</text>`;

  return svg({
    w: W,
    h: H,
    title: p.name,
    desc: `${p.name}: ${p.lines.join(' ')} Built with ${p.tags.join(', ')}.`,
    css,
    body,
  });
}
