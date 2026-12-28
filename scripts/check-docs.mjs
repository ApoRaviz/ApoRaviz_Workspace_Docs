import { globSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import config from '../.vitepress/config.mts';

import { tutorials, syllabi } from '../.vitepress/learning-paths.mts';
import { checkRenderedPage } from './rendered-navigation.mjs';

// Check the generated site: Markdown checks alone miss sidebar links and fragments.
const output = resolve('.vitepress/dist');
const base = config.base;
const origin = 'https://docs.invalid';
// A filesystem lookup alone accepts wrong-case links on Windows.
const assets = new Set(globSync('**/*', { cwd: output, withFileTypes: true })
  .filter(item => item.isFile()).map(item => relative(output, join(item.parentPath, item.name)).replaceAll('\\', '/')));
const files = [...assets].filter(file => file.endsWith('.html'));
if (!files.length) throw new Error('Run npm run docs:build before checking links.');
const pages = new Map(files.map(file => {
  const html = readFileSync(join(output, file), 'utf8');
  return [file.replaceAll('\\', '/'), {
    html,
    ids: new Set([...html.matchAll(/\bid="([^"]*)"/g)].map(match => decode(match[1]))),
  }];
}));
const errors = new Set();
let checked = 0;

function decode(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function check(href, source, sourceUrl) {
  if (href.includes('\\')) errors.add(source + ': backslash in URL: ' + href);
  const url = new URL(decode(href), sourceUrl);
  if (url.origin !== origin) return;
  checked++;
  if (!url.pathname.startsWith(base)) {
    errors.add(`${source}: escapes site base: ${href}`);
    return;
  }
  const relative = decodeURIComponent(url.pathname.slice(base.length));
  const candidates = relative.endsWith('/') || !relative
    ? [relative + 'index.html']
    : [relative, relative + '.html', relative + '/index.html'];
  const file = candidates.find(candidate => pages.has(candidate)) ?? candidates.find(candidate => assets.has(candidate));
  if (!file) errors.add(`${source}: missing destination: ${href}`);
  else if (url.hash && pages.has(file) && !pages.get(file).ids.has(decodeURIComponent(url.hash.slice(1)))) {
    errors.add(`${source}: missing fragment: ${href}`);
  }
}

for (const [file, { html }] of pages) {
  const route = file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    check(href, file, origin + base + route);
  }
}

function checkNavigation(items) {
  for (const item of items) {
    if (item.link) check(base + item.link.replace(/^\//, ''), 'navigation', origin + base);
    if (item.items) checkNavigation(item.items);
  }
}
checkNavigation(config.themeConfig.nav);
for (const items of Object.values(config.themeConfig.sidebar)) checkNavigation(items);

let topicPages = 0;
let lessonCount = 0;
for (const section of Object.keys(config.themeConfig.sidebar)) {
  if (section === '/') continue;
  const syllabus = syllabi.find(source => ('/' + source).startsWith(section));
  const index = syllabus && '/' + syllabus.replace(/index\.md$/, '');
  const chapters = (tutorials.get(section) ?? []).map(item => item.link);
  lessonCount += chapters.length;
  for (const route of [section, ...(index ? [index] : []), ...chapters]) {
    const file = route.slice(1) + (route.endsWith('/') ? 'index.html' : '.html');
    if (!pages.has(file)) errors.add(section + ': missing page ' + route);
  }
  for (const [file, { html }] of pages) {
    if (!('/' + file).startsWith(section)) continue;
    topicPages++;
    const route = '/' + file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
    if ((route.includes('/teach/') || section === '/inno-setup/') && !route.endsWith('/') && !chapters.includes(route)) {
      errors.add(route + ': missing from ' + syllabus);
    }
    for (const error of checkRenderedPage(html, route, base, section, index, chapters)) errors.add(error);
  }
}

if (errors.size) {
  console.error([...errors].join('\n'));
  console.error(`${errors.size} errors across ${pages.size} pages and ${checked} internal links.`);
  process.exitCode = 1;
} else {
  console.log('PASS:', topicPages, 'topic pages,', tutorials.size, 'tutorials,', lessonCount, 'lessons and their pagers.');
  console.log(`PASS: ${pages.size} pages and ${checked} internal links; destinations and fragments resolve.`);
}
