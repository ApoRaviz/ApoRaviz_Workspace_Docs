import { readLessons } from '../.vitepress/review-files.mts';
import { dayInBangkok, selectReviews } from '../.vitepress/reviews.mts';

const args = process.argv.slice(2);
const json = args.includes('--json');
const flags = args.filter(a => a !== '--json');
if (flags.length && (flags.length !== 2 || flags[0] !== '--as-of'))
  throw new Error('Usage: npm run docs:review -- [--as-of YYYY-MM-DD] [--json]');
const report = selectReviews(readLessons(), flags[1] ?? dayInBangkok());
const { asOf, pages, current, due, pending } = report;
if (json) {
  console.log(JSON.stringify({ asOf, pages, currentSections: current.length, due, pending }, null, 2));
} else {
  console.log('WorkDocs · ' + asOf + ' · ' + pages + ' หน้า');
  console.log('ถึงกำหนด ' + due.length + ' ส่วน · ยังไม่ถึง ' + current.length + ' ส่วน · รอตรวจครั้งแรก ' + pending.length + ' หน้า');
  for (const item of due) console.log([item.due, item.file, item.scope, item.checked].join(' | '));
  if (pending.length) console.log('\nรอตรวจครั้งแรก แยกไว้จากงานประจำเดือน');
  for (const page of pending) console.log(page.file);
}
