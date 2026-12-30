import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMarkdownRenderer } from 'vitepress';
import config from '../.vitepress/config.mts';

const markdown = await createMarkdownRenderer(process.cwd(), config.markdown, config.base);
const render = (link, page) => markdown.render(`[open](${link})`, { relativePath: page, cleanUrls: true });

test('only recorded edit dates appear on review summaries, even when checked on a different day', () => {
  const sample = [
    '<details>', '<summary>วันตรวจและรอบทบทวน</summary>', '', '<!-- workdocs-review -->',
    'แก้เนื้อหา 2026-10-18', '', '| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |',
    '|---|---|---|---|', '| เครื่องมือ | 2026-10-02 | 6 | 2027-04-02 |', '', '<!-- /workdocs-review -->', '', '</details>',
  ].join('\n');
  const page = source => markdown.render(source, { relativePath: 'example.md' });
  assert.match(page(sample), /<time class="content-date" datetime="2026-10-18">แก้เนื้อหา .*2026<\/time>/);
  assert.equal(page(sample).match(/แก้เนื้อหา/g)?.length, 1);
  assert.match(page(sample), /2026-10-02/);
  assert.doesNotMatch(page(sample.replace('แก้เนื้อหา 2026-10-18', '')), /<time /);
  assert.doesNotMatch(page('~~~md\n' + sample + '\n~~~'), /<time /);
  assert.equal(config.lastUpdated, false);
  assert.equal(config.themeConfig.lastUpdated, undefined);
});

test('source file links resolve to the published alias, including nested pages and fragments', () => {
  for (const [source, target] of Object.entries(config.rewrites)) {
    assert.ok(render(`./${source}#section`, 'README.md').includes(`href="${config.base}${target.replace(/\.md$/, '')}#section"`));
    assert.ok(render(`../${source}#section`, 'claude/index.md').includes(`href="${config.base}${target.replace(/\.md$/, '')}#section"`));
  }
});

test('ordinary article, external and same-page links retain their destinations', () => {
  assert.ok(render('./concepts/signal.md', 'angular/index.md').includes('href="./concepts/signal"'));
  assert.ok(render('#section', 'README.md').includes('href="#section"'));
  assert.ok(render('https://example.com/README.md', 'README.md').includes('href="https://example.com/README.md"'));
});

test('a nested README is not confused with the root source alias', () => {
  assert.ok(render('./README.md', 'angular/index.md').includes('href="./README"'));
});
