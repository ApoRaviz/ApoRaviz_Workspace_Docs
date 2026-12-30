import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dayInBangkok, nextReview, parseLesson, selectReviews } from '../.vitepress/reviews.mts';

const file = 'git/concepts/branch.md';
const heading = '# แยกงานด้วย Git';
const begin = '<!-- workdocs-review -->';
const end = '<!-- /workdocs-review -->';
const dates = 'สร้าง 2026-12-29\nแก้เนื้อหา 2026-12-30';
const header = '| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |\n|---|---|---|---|';
const principle = '| หลักการ | 2026-12-30 | 12 | 2027-12-30 |';
const demo = '| ตัวอย่างจำลอง | 2026-12-30 | 6 | 2027-06-30 |';
const source = [heading, '', begin, dates, '', header, principle, demo, end].join('\n');

test('review dates use calendar months and clamp to the last valid day', () => {
  assert.equal(nextReview('2026-12-30', 6), '2027-06-30');
  assert.equal(nextReview('2026-03-31', 6), '2026-09-30');
  assert.equal(nextReview('2027-08-31', 6), '2028-02-29');
  assert.equal(nextReview('2028-02-29', 12), '2029-02-28');
  assert.equal(nextReview('2099-08-31', 6), '2100-02-28');
});

test('invalid dates and unsupported review cycles cannot roll into another month', () => {
  for (const date of ['2027-02-29', '2026-04-31', '2026-13-01', '2026-01-00', '2026-1-15']) {
    assert.throws(() => nextReview(date, 6), date);
  }
  for (const months of [-6, 0, 3, 6.5, 18]) {
    assert.throws(() => nextReview('2026-12-30', months), String(months));
  }
});

test('one lesson can have two independent reviews on Windows and Unix', () => {
  for (const text of [source, source.replaceAll('\n', '\r\n')]) {
    const lesson = parseLesson(file, text);
    assert.equal(lesson.file, file);
    assert.equal(lesson.title, 'แยกงานด้วย Git');
    assert.equal(lesson.created, '2026-12-29');
    assert.equal(lesson.updated, '2026-12-30');
    assert.equal(lesson.reviews.length, 2);
    for (const [scope, months, due] of [['หลักการ', 12, '2027-12-30'], ['ตัวอย่างจำลอง', 6, '2027-06-30']]) {
      const record = lesson.reviews.find(row => row.scope === scope);
      assert.equal(record?.checked, '2026-12-30');
      assert.equal(record.months, months);
      assert.equal(record.due, due);
    }
  }
});

test('prose, file names, code samples and editing dates never count as verified reviews', () => {
  const unverified = parseLesson('demo/2026-12-29.md', [
    heading, '', 'ตรวจยืนยัน 2026-12-30', '', '```md', source, '```',
  ].join('\n'));
  assert.equal(unverified.created, null);
  assert.equal(unverified.updated, null);
  const edited = parseLesson(file, [heading, '', begin, dates, end].join('\n'));
  assert.equal(edited.updated, '2026-12-30');
  for (const lesson of [unverified, edited]) {
    assert.equal(lesson.reviews.length, 0);
    const report = selectReviews([lesson], '2030-01-01');
    assert.deepEqual(report.pending.map(row => row.file), [lesson.file]);
    assert.equal(report.due.length + report.current.length, 0);
  }
});

test('an edit does not move a deadline and only the due part enters the monthly queue', () => {
  const edited = parseLesson(file, source.replace('แก้เนื้อหา 2026-12-30', 'แก้เนื้อหา 2027-06-29'));
  const pending = parseLesson('git/index.md', '# Git');
  const report = day => selectReviews([edited, pending], day);
  assert.equal(report('2027-06-29').due.length, 0);
  for (const day of ['2027-06-30', '2027-07-01']) {
    const { due, current, pending } = report(day);
    assert.deepEqual(pending.map(row => row.file), ['git/index.md']);
    assert.deepEqual(current.map(row => row.scope), ['หลักการ']);
    assert.deepEqual(due.map(row => row.scope), ['ตัวอย่างจำลอง']);
    assert.equal(due[0].file, file);
    assert.equal(due[0].checked, '2026-12-30');
    assert.equal(due[0].months, 6);
    assert.equal(due[0].due, '2027-06-30');
  }
  assert.equal(report('2027-12-30').due.length, 2);
  assert.throws(() => report('2027-02-29'));
});

test('invalid review blocks fail validation rather than dropping lessons from the queue', () => {
  for (const [name, broken] of [
    ['missing start', source.replace(begin, '')],
    ['missing end', source.replace(end, '')],
    ['duplicate block', source + '\n' + source],
    ['duplicate scope', source.replace('ตัวอย่างจำลอง', 'หลักการ')],
    ['wrong deadline', source.replace('2027-06-30', '2027-07-01')],
    ['invalid creation date', source.replace('2026-12-29', '2026-11-31')],
    ['invalid verification date', source.replace('หลักการ | 2026-12-30', 'หลักการ | 2026-02-30')],
    ['unsupported interval', source.replace(' | 6 | ', ' | 9 | ')],
    ['missing column', source.replace(' | 2027-06-30 |', ' |')],
    ['missing table header', source.replace(header, '')],
  ]) {
    assert.throws(() => parseLesson(file, broken), name);
  }
});

test('code examples with indentation, longer closing fences or no closing fence stay examples', () => {
  for (const fence of ['~~~','```']) {
    for (const ending of ['  ' + fence, fence + fence, '']) {
      const example = ['# Guide', '  ' + fence + 'md', source, ending].join('\n');
      assert.deepEqual(parseLesson(file, example).reviews, []);
    }
  }
});

test('a monthly run uses the calendar date in Thailand even on a UTC host', () => {
  assert.equal(dayInBangkok(new Date('2027-06-29T16:59:59Z')), '2027-06-29');
  assert.equal(dayInBangkok(new Date('2027-06-29T17:00:00Z')), '2027-06-30');
});
