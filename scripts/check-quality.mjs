import { readFileSync, globSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import MiniSearch from 'minisearch';
import config from '../.vitepress/config.mts';
import { projectGuides } from '../.vitepress/navigation.mts';
import { collections, labs } from '../.vitepress/home-entries.mts';
import { readLessons } from '../.vitepress/review-files.mts';

const root = '.vitepress/dist/';
const files = globSync(root + 'assets/**/@localSearchIndexroot.*.js');
if (files.length !== 1) throw new Error('Build WorkDocs first. Expected one VitePress 1.6 search index.');
const data = (await import(pathToFileURL(files[0]).href)).default;
const { options, searchOptions } = config.themeConfig.search.options.miniSearch;
const index = MiniSearch.loadJSON(data, {
  fields: ['title', 'titles', 'text'], storeFields: ['title', 'titles'], ...options, searchOptions,
});

// Exercise the actual build. Many sections can share the same answer page.
const queries = {
  "เปลี่ยนรหัสผ่านแล้วเครื่องเก่ายังเข้าได้": "session-cookie",
  "เปลี่ยนรหัสผ่าน แล้วเครื่องเก่ายังเข้าได้": "session-cookie",
  "ออกจากระบบอีกเครื่อง": "session-cookie",
  "login สองเครื่อง": "session-cookie",
  "คุกกี้": "session-cookie",
  "JWT": "backend/concepts/authentication",
  "กรอกรหัสถูกแล้วทำไมขึ้น429": "rate-limiting",
  "เข้าสู่ระบบแล้วเปิดรายงานไม่ได้": "backend/concepts/authentication",
  "ทำไมมี2Volume": "docker-desktop-ui",
  "ทำไมมีสองวอลุ่ม": "docker-desktop-ui",
  "ต่อจากเครื่องหรือคอนเทนเนอร์": "docker/compose",
  "ready 503": "health-check",
  "สองคนจองเล่มสุดท้าย": "race-condition",
  "จองพร้อมกัน": "race-condition",
  "อยากย้อนงาน": "undo-in-git",
  "git revert": "undo-in-git",
  "แยกสาขาแล้วรวมงาน": "concepts/branch",
  "ไฟล์ออกมาไม่ครบ": "04-file-backup-safety",
  "NestJS รายการยืม": "middleware-and-request-pipeline",
  "ถอนโปรแกรม": "inno-setup/uninstall",
  "แชทยาว": "claude/",
  "ค้นประวัติการยืมช้า": "database-index",
  "คำขอ Angular": "http-client-and-http-testing",
  "แก้บทแล้วเปิดดู": "vitepress/commands",
  "รอบตรวจความรู้": "reviews",
  "รูปแบบข้อมูลผิด": "data-binding-ui-state-and-component-testing",
  "โหลดไม่สำเร็จ": "data-binding-ui-state-and-component-testing",
  "คำสั่ง Git": "git/commands",
  "ลบหนังสือไม่ได้": "foreign-key"
};
const errors = [];
for (const [query, target] of Object.entries(queries)) {
  const top = index.search(query).slice(0, 3).map(r => r.id.split('#')[0]);
  if (!top.some(route => route.endsWith('/' + target))) errors.push(query + ' -> ' + top.join(', '));
}

// Match the first three hits shown to readers, including separate sections on the same page.
const cards = [...collections.flatMap(group => group.articles), ...labs];
const entryChecks = [
  ...cards,
  ...projectGuides.flatMap(group => group.items.map(({ text, link }) => ({ title: text, path: link }))),
  { title: 'เลือกเวอร์ชันเครื่องมือ', path: '/baseline' },
  { title: 'เลือก เวอร์ชั่น เครื่องมือ', path: '/baseline' },
];
for (const { title, path } of entryChecks) {
  const expected = config.base + path.slice(1);
  const hits = index.search(title).slice(0, 3).map(hit => hit.id);
  if (!hits.some(id => path.includes('#') ? id === expected : id.split('#')[0] === expected))
    errors.push(title + ' -> expected ' + path + ', got ' + hits.join(', '));
}

// Both illustrated examples must still explain their starting state without SVG or JavaScript.
const sceneLabels = {
  VolumeLab: [['ระบบเดิม', 'library_books', '1,250 เล่ม'], ['ระบบทดสอบ', 'library-test_books', '3 เล่ม']],
  SessionLab: [['เครื่อง A', 'บัตร 01', 'Session 01'], ['เครื่อง B', 'บัตร 02', 'Session 02']],
};

function checkIllustratedLab(file, page, expected) {
  const section = page.match(/<section class="lesson-lab"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  const cards = section.split('class="lab-card"').slice(1);
  if (cards.length !== expected.length) errors.push(file + ': missing comparison panels');
  cards.forEach((card, i) => {
    const label = card.replace(/<svg\b[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    if (!card.includes('class="scene-labels"') || !/<svg\b[^>]*aria-hidden="true"/.test(card)
        || !expected[i]?.every(value => label.includes(value))) {
      errors.push(file + ': verify illustration and text alternative in panel ' + (i + 1));
    }
  });
}

const lessons = readLessons();
const titles = new Set();
let labCount = 0;
for (const { file, title, updated, reviews } of lessons) {
  const source = readFileSync(file, 'utf8');
  const page = readFileSync(root + file.replace(/\.md$/, '.html'), 'utf8');
  if (titles.has(title)) errors.push(file + ': duplicate lesson title ' + title);
  titles.add(title);
  if (!/สรุปใน 1 นาที/.test(source) || !/^pageClass: workdocs-lesson$/m.test(source))
    errors.push(file + ': missing overview or lesson format');
  if (/^#{1,3} (เช็กตัวเอง|ทดสอบตัวเอง|Self-check|Quiz)(?:\s|$)/im.test(source)) errors.push(file + ': quiz heading');
  if (reviews.length && !page.includes('วันตรวจและรอบทบทวน')) errors.push(file + ': missing review section');
  const dates = [...page.matchAll(/<time class="content-date" datetime="([^"]+)"/g)];
  if (dates.length !== (updated ? 1 : 0) || (dates[0]?.[1] ?? null) !== updated || page.includes('class="VPLastUpdated"'))
    errors.push(file + ': edit date does not match the content record');
  const labName = source.match(/<(\w+Lab) \/>/)?.[1];
  if (labName) {
    labCount++;
    if (sceneLabels[labName]) checkIllustratedLab(file, page, sceneLabels[labName]);
    if (!page.includes('class="lesson-lab"') || !page.includes('role="status"')) errors.push(file + ': missing lab');
    if (!reviews.some(r => r.months === 6 && r.scope.includes('จำลอง'))) errors.push(file + ': check simulation review');
  }
}

const raw = readFileSync(files[0]);
console.log('Local index:', raw.length, 'bytes /', gzipSync(raw).length, 'gzip bytes');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS:', lessons.length, 'topics,', labCount, 'simulations and', Object.keys(queries).length, 'standard queries,', entryChecks.length, 'entry queries including', cards.length, 'home cards');
}
