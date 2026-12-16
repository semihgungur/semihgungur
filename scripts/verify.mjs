import { readFile, readdir, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readme = await readFile(resolve(root, 'README.md'), 'utf8');
const files = (await readdir(resolve(root, 'assets'))).filter((f) => f.endsWith('.svg'));
const problems = [];

const referenced = [...readme.matchAll(/src="assets\/([^"]+)"/g)].map((m) => m[1]);
for (const ref of new Set(referenced)) if (!files.includes(ref)) problems.push(`README points at missing assets/${ref}`);
for (const f of files) if (!referenced.includes(f)) problems.push(`assets/${f} is not used by the README`);

for (const img of readme.matchAll(/<img [^>]*>/g)) {
  if (!/alt="/.test(img[0])) problems.push(`image without alt: ${img[0]}`);
}

let total = 0;
for (const f of files) {
  const path = resolve(root, 'assets', f);
  const text = await readFile(path, 'utf8');
  const { size } = await stat(path);
  total += size;
  if (/<script|\son[a-z]+=|<foreignObject|<image/i.test(text)) problems.push(`${f}: contains script, handler, foreignObject or image`);
  if (/(?:href|src)="(?!#)/i.test(text) || /url\((?!#)/i.test(text)) problems.push(`${f}: external reference`);
  if (/Güngür/.test(text)) problems.push(`${f}: wrong name spelling`);
  if (size > 60000) problems.push(`${f}: ${size} bytes is heavier than expected`);
  try {
    execFileSync('xmllint', ['--noout', path], { stdio: 'pipe' });
  } catch (err) {
    if (err.code !== 'ENOENT') problems.push(`${f}: ${String(err.stderr).split('\n')[0]}`);
  }
}

const hrefs = [...new Set([...readme.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]))];
const allowed = new Set([
  'https://semihgungur.com',
  'https://github.com/semihgungur',
  'https://www.instagram.com/semihgungur/',
  'https://github.com/semihgungur/reychi-legal',
  'https://github.com/semihgungur/semihgungur',
]);
for (const h of hrefs) if (!allowed.has(h)) problems.push(`unexpected link ${h}`);
if (!hrefs.includes('https://www.instagram.com/semihgungur/')) problems.push('Instagram link missing');
if (/semihlucas|Fethiye/i.test(readme)) problems.push('README contains a forbidden term');

console.log(`${files.length} SVGs, ${(total / 1024).toFixed(1)} KB total`);
console.log(`links: ${hrefs.join(', ')}`);
if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'));
  process.exit(1);
}
console.log('verify: ok');
