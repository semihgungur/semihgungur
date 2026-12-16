import { COLOR, FONT, svg, frame, bitmap, esc, n } from '../lib/core.mjs';
import { ICONS } from '../lib/font.mjs';
import { strip } from '../lib/pixel.mjs';
import { profile } from '../site.mjs';

export function linkTile(kind, big, phase = 0) {
  const link = profile.links[kind];
  const css = [];
  const w = 280;
  const h = big ? 132 : 72;
  const pitch = big ? 8 : 5;
  const iconX = big ? 22 : 16;
  const iconY = big ? 22 : 18;
  const icon = bitmap(ICONS[link.icon], iconX, iconY, pitch);
  const arrow = big ? `<path fill="${COLOR.mute}" d="${bitmap(ICONS.arrow, w - 40, 20, 4)}"/>` : '';
  const text = big
    ? `<text x="98" y="48" font-family="${FONT.sans}" font-size="22" font-weight="600" fill="${COLOR.text}">${esc(link.label)}</text>` +
      `<text x="98" y="76" font-family="${FONT.mono}" font-size="16" fill="${COLOR.cyan}">${esc(link.value)}</text>`
    : `<text x="64" y="30" font-family="${FONT.sans}" font-size="13" fill="${COLOR.sub}">${esc(link.label)}</text>` +
      `<text x="64" y="52" font-family="${FONT.sans}" font-size="19" font-weight="600" fill="${COLOR.text}">${esc(link.value)}</text>`;
  const bar = big
    ? strip(css, { x: 22, y: 100, count: 20, pitch: 12, size: 8, delay: phase, step: 0.13 })
    : strip(css, { x: 16, y: 62, count: 22, pitch: 12, size: 4, delay: phase, step: 0.13 });

  return svg({
    w,
    h,
    title: `${link.label}: ${link.value}`,
    desc: `Link tile for ${link.label}, ${link.value}.`,
    css,
    body: frame(w, h, COLOR.surface, 6) + `<path fill="${COLOR.cyan}" d="${icon}"/>` + arrow + text + bar,
  });
}

export const kinds = ['website', 'github', 'instagram'];
export { n };
