import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, projects } from './site.mjs';
import { hero } from './cards/hero.mjs';
import { linkTile, kinds } from './cards/links.mjs';
import { about } from './cards/about.mjs';
import { projectsHead, projectCard } from './cards/projects.mjs';
import { stackCard } from './cards/stack.mjs';
import { activity } from './cards/activity.mjs';
import { contactHead, footer, divider } from './cards/contact.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(await readFile(resolve(root, 'data/github.json'), 'utf8'));

const assets = {
  'hero.svg': hero(),
  'about.svg': about(),
  'projects.svg': projectsHead(),
  'stack.svg': stackCard(),
  'activity.svg': activity(data),
  'contact.svg': contactHead(),
  'footer.svg': footer(),
  'divider.svg': divider(),
};
kinds.forEach((k, i) => {
  assets[`link-${k}.svg`] = linkTile(k, false, i * 0.4);
  assets[`contact-${k}.svg`] = linkTile(k, true, i * 0.5);
});
projects.forEach((p, i) => {
  assets[`project-${p.id}.svg`] = projectCard(p, i);
});

await mkdir(resolve(root, 'assets'), { recursive: true });
for (const [name, markup] of Object.entries(assets)) {
  await writeFile(resolve(root, 'assets', name), markup);
}

const img = (file, alt, width = '100%') => `<img src="assets/${file}" alt="${alt}" width="${width}">`;
const tiles = (prefix, label) =>
  kinds
    .map((k) => {
      const l = profile.links[k];
      return `<a href="${l.url}">${img(`${prefix}-${k}.svg`, `${l.label}: ${l.value}`, '33%')}</a>`;
    })
    .join('');
const projectLink = (p) => `<a href="${p.url}">${img(`project-${p.id}.svg`, `${p.name}: ${p.lines.join(' ')} Built with ${p.tags.join(', ')}.`)}</a>`;
const gap = '<img src="assets/divider.svg" alt="" width="100%">';

const readme = `<div align="center">

${img('hero.svg', `${profile.name}, full stack developer and systems administrator. Animated terminal and pixel grid.`)}
<br>
${tiles('link', 'link')}
<br>
${gap}
<br>
${img('about.svg', 'About: web applications, REST APIs, PHP and JavaScript, Python automation, Windows Server, IIS, Cloudflare and networking.')}
<br>
${gap}
<br>
${img('projects.svg', 'Selected projects')}
<br>
${projects.map(projectLink).join('\n<br>\n')}
<br>
${gap}
<br>
${img('stack.svg', 'Tech stack: PHP, JavaScript, Python, HTML, CSS, Node.js, REST APIs, JSON, MVC, Windows Server, IIS, Linux, Cloudflare, networking, Git, GitHub, VS Code, Vite and Three.js.')}
<br>
${gap}
<br>
${img('activity.svg', `GitHub activity: ${data.contributions} contributions in the last year across ${data.publicRepos} public repositories.`)}
<br>
${gap}
<br>
${img('contact.svg', `Contact. © ${profile.year} ${profile.name}`)}
<br>
${tiles('contact', 'contact')}
<br>
${img('footer.svg', 'Built with Node.js and plain SVG')}

</div>
`;
await writeFile(resolve(root, 'README.md'), readme);
console.log(`${Object.keys(assets).length} assets + README.md written`);
