import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LOGIN = 'semihgungur';
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../data/github.json');
const headers = { 'user-agent': 'Mozilla/5.0 (profile-readme-generator)' };

async function page(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

const calendar = await page(`https://github.com/users/${LOGIN}/contributions`);
const days = [...calendar.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
  .map(([, date, level]) => [date, Number(level)])
  .sort((a, b) => (a[0] < b[0] ? -1 : 1));
const totalMatch = calendar.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/);
if (!days.length || !totalMatch) throw new Error('contribution calendar markup changed');

const list = await page(`https://github.com/${LOGIN}?tab=repositories`);
const repos = list
  .split('itemprop="owns"')
  .slice(1)
  .map((block) => ({
    name: block.match(/itemprop="name codeRepository"\s*>\s*([^<\s]+)/)?.[1],
    language: block.match(/itemprop="programmingLanguage">([^<]+)/)?.[1] ?? null,
    fork: /Forked from/.test(block),
  }))
  .filter((r) => r.name);

const data = {
  login: LOGIN,
  fetchedAt: new Date().toISOString().slice(0, 10),
  contributions: Number(totalMatch[1].replace(/,/g, '')),
  publicRepos: repos.length,
  repos,
  days,
};

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(data) + '\n');
console.log(`${data.contributions} contributions, ${repos.length} repos, ${days.length} days -> data/github.json`);
