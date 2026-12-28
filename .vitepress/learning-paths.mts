import { existsSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';

export type Lesson = { text: string; link: string };

// Only the locations of the syllabi live here. Order and labels live in Markdown.
export const syllabi = [
  'angular/teach/index.md', 'nodejs/index.md', 'nestjs/index.md',
  'aspnet-core/index.md', 'postgresql/index.md', 'inno-setup/index.md'
];

export function readLessons(source: string, markdown: string, exists = existsSync): Lesson[] {
  const parts = markdown.split(/^<!-- tutorial:(start|end) -->\r?$/m);
  if (parts.length !== 5 || parts[1] !== 'start' || parts[3] !== 'end') {
    throw new Error(source + ': expected one tutorial:start/end pair');
  }
  const seen = new Set<string>();
  const lessons: Lesson[] = [];
  // The marked section accepts numbered list items and numbered table rows.
  // Headings and links outside the section are never part of the pager.
  for (const row of parts[2].split(/\r?\n/)) {
    if (!/^\s*(?:\d+\.\s|\|\s*\d+\s*\|)/.test(row)) continue;
    const links = row.matchAll(/\[((?:[^`\[\]]|`[^`]+`)+)\]\(([^)]+)\)/g);
    const before = lessons.length;
    for (const [, label, href] of links) {
      if (href.includes('#')) continue;
      const path = posix.join(posix.dirname(source), href);
      if (!/^(?:\.\/)?[\w/-]+\.md$/.test(href) || path === source ||
          path.endsWith('/index.md') || !exists(path)) {
        throw new Error(source + ': invalid or missing lesson ' + href);
      }
      const link = '/' + path.slice(0, -3);
      if (seen.has(link)) throw new Error(source + ': duplicate lesson ' + link);
      seen.add(link);
      // The default theme renders navigation titles as HTML.
      const text = label.replaceAll('`', '').replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      lessons.push({ text, link });
    }
    if (before === lessons.length) throw new Error(source + ': no lesson in ' + row);
  }
  if (!lessons.length) throw new Error(source + ': empty tutorial');
  return lessons;
}

export const tutorials = new Map(syllabi.map(source => [
  '/' + source.split('/')[0] + '/', readLessons(source, readFileSync(source, 'utf8'))
]));

export function lessonPager(route: string, lessons: Lesson[]) {
  const index = lessons.findIndex(item => item.link === route);
  return {
    prev: index > 0 ? lessons[index - 1] : false,
    next: index >= 0 && index + 1 < lessons.length ? lessons[index + 1] : false
  };
}
