export type Review = { scope: string; checked: string; months: number; due: string };
export type Lesson = {
  file: string; title: string; created: string | null; updated: string | null; reviews: Review[];
};

export function dayInBangkok(date = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

function checkDay(value: string) {
  const day = new Date(value + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(day.getTime())
    || day.toISOString().slice(0, 10) !== value) throw new Error('Invalid date: ' + value);
  return day;
}

// Move to the first day, then clamp dates such as 31 August to the last day in February.
export function nextReview(checked: string, months: number) {
  const day = checkDay(checked);
  if (months !== 6 && months !== 12) throw new Error('Expected a 6 or 12 month review');
  const original = day.getUTCDate();
  day.setUTCMonth(day.getUTCMonth() + months + 1, 0);
  day.setUTCDate(Math.min(original, day.getUTCDate()));
  return day.toISOString().slice(0, 10);
}

const end = '<!-- /workdocs-review -->';
const header = '| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |';

// Fenced examples in a writing guide are never evidence of a review.
function prose(markdown: string) {
  let fence = '';
  return markdown.split(/\r?\n/).filter(line => {
    const match = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (match && match[1].startsWith(fence) && !match[2].trim()) fence = '';
      return false;
    }
    if (!match) return true;
    fence = match[1];
    return false;
  }).join('\n');
}

export function parseLesson(file: string, markdown: string): Lesson {
  const fail = (message: string): never => { throw new Error(file + ': ' + message); };
  const clean = prose(markdown);
  const title = clean.match(/^# (.+)$/m)?.[1].replace(/\s*\{#.*?\}\s*$/, '').replaceAll('`', '') ?? file;
  const lesson: Lesson = { file, title, created: null, updated: null, reviews: [] };
  const sections = clean.split(/^<!-- workdocs-review -->$/m);
  if (sections.length === 1 && !clean.includes(end)) {
    if (clean.includes(header) || /<!--\s*\/?workdocs-review/.test(clean)) fail('Invalid review marker');
    return lesson;
  }
  if (sections.length !== 2 || clean.split(/^<!-- \/workdocs-review -->$/m).length !== 2 || sections[0].includes(end))
    fail('Expected one review block');
  const rows = sections[1].split(end)[0].split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  function take(label: string) {
    if (!rows[0]?.startsWith(label + ' ')) return null;
    const value = rows.shift()!.slice(label.length + 1);
    checkDay(value);
    return value;
  }
  lesson.created = take('สร้าง');
  lesson.updated = take('แก้เนื้อหา');
  if (lesson.updated && lesson.created && lesson.updated < lesson.created) fail('Updated before creation');
  if (!rows.length && (lesson.created || lesson.updated)) return lesson;
  if (rows.shift() !== header || !/^\|(?:\s*-{3,}\s*\|){4}$/.test(rows.shift() ?? '') || !rows.length)
    fail('Invalid review table');
  for (const row of rows) {
    const cells = row.split('|').map(cell => cell.trim());
    const [, scope, checked, interval, due] = cells;
    if (cells.length !== 6 || cells[0] || cells[5] || !scope || !/^(6|12)$/.test(interval)
      || lesson.reviews.some(r => r.scope === scope)) fail('Invalid or duplicate review: ' + row);
    const months = Number(interval);
    if (lesson.created && checked < lesson.created) fail('Checked before creation');
    const expected = nextReview(checked, months);
    if (due !== expected) fail(scope + ' expected ' + expected + ' instead of ' + due);
    lesson.reviews.push({ scope, checked, months, due });
  }
  return lesson;
}

export function selectReviews(lessons: Lesson[], asOf: string) {
  checkDay(asOf);
  const pending = lessons.filter(lesson => !lesson.reviews.length);
  const sections = lessons.flatMap(({ file, title, reviews }) =>
    reviews.map(r => ({ file, title, ...r }))).sort((a, b) => a.due.localeCompare(b.due) || a.file.localeCompare(b.file));
  const due = sections.filter(r => r.due <= asOf);
  const current = sections.filter(r => r.due > asOf);
  return { asOf, pages: lessons.length, due, pending, current };
}
