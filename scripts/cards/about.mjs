import { COLOR, FONT, W, svg, frame, cellPath, esc, n } from '../lib/core.mjs';
import { pixelWord } from '../lib/pixel.mjs';
import { interests, profile } from '../site.mjs';

const H = 384;

const statements = [
  ['Web applications and REST APIs,', 'built with PHP and JavaScript.'],
  ['I run what I build: Windows Server,', 'IIS, Cloudflare and the network.'],
  ['Python covers the rest: desktop', 'tools and automation.'],
];

export function about() {
  const css = [
    `@keyframes lit{0%,100%{fill:${COLOR.sub}}7%,15%{fill:${COLOR.text}}22%{fill:${COLOR.sub}}}`,
    `@keyframes litbox{0%,100%{fill:${COLOR.deep}}7%,15%{fill:${COLOR.cyan}}22%{fill:${COLOR.deep}}}`,
    '@keyframes scan{0%{transform:translateY(0);opacity:0}10%{opacity:1}80%{transform:translateY(190px);opacity:1}100%{transform:translateY(200px);opacity:0}}',
    '.ro{animation:lit 9s linear infinite}.rb{animation:litbox 9s linear infinite}',
    '.sc{opacity:0;animation:scan 6s linear 2.6s infinite}',
  ];

  const left = statements
    .map(([a, b], i) => {
      const y = 140 + i * 74;
      const d = 0.9 + i * 0.35;
      return (
        `<rect class="rise" style="animation-delay:${n(d)}s" x="36" y="${y - 11}" width="8" height="8" fill="${COLOR.cyan}"/>` +
        `<text class="rise" style="animation-delay:${n(d)}s" x="60" y="${y}" font-family="${FONT.sans}" font-size="20" fill="${COLOR.text}">${esc(a)}</text>` +
        `<text class="rise" style="animation-delay:${n(d + 0.08)}s" x="60" y="${y + 28}" font-family="${FONT.sans}" font-size="20" fill="${COLOR.text}">${esc(b)}</text>`
      );
    })
    .join('');

  const rows = interests
    .map((label, i) => {
      const y = 48 + i * 30 + (i >= 5 ? 14 : 0);
      const delay = n(i * 0.45);
      return (
        `<rect class="rb" style="animation-delay:${delay}s" x="480" y="${y - 10}" width="10" height="10" fill="${COLOR.deep}"/>` +
        `<text class="ro" style="animation-delay:${delay}s" x="504" y="${y}" font-family="${FONT.mono}" font-size="16" fill="${COLOR.sub}">${esc(label)}</text>`
      );
    })
    .join('');

  const body =
    frame(W, H) +
    pixelWord('ABOUT', { x: 36, y: 36, pitch: 6, delay: 0.1, stagger: 0.09, split: 2, seed: 11 }) +
    left +
    `<g class="sc"><rect x="36" y="82" width="408" height="18" fill="url(#ab)"/><rect x="36" y="100" width="408" height="1" fill="${COLOR.cyan}" opacity=".35"/></g>` +
    `<defs><linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${COLOR.cyan}" stop-opacity="0"/><stop offset="1" stop-color="${COLOR.cyan}" stop-opacity=".14"/></linearGradient></defs>` +
    `<path d="M456 36V${H - 36}" stroke="${COLOR.line}" stroke-width="1"/>` +
    rows +
    `<rect x="36" y="${H - 46}" width="8" height="8" fill="${COLOR.mid}"/>` +
    `<text x="54" y="${H - 38}" font-family="${FONT.mono}" font-size="14" fill="${COLOR.mute}">${esc(profile.location)}</text>`;

  return svg({
    w: W,
    h: H,
    title: 'About',
    desc: 'Short introduction and a list of interests: full-stack and backend work, REST APIs, PHP, JavaScript, Python, server administration, Windows Server, IIS, Cloudflare and networking.',
    css,
    body,
  });
}
