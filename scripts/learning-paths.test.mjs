import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readLessons, lessonPager, tutorials } from '../.vitepress/learning-paths.mts';

import { checkRenderedPage } from './rendered-navigation.mjs';

const sample = (body, eol = '\n') => readLessons('demo/index.md', [
  '1. [Intro](other.md)', '<!-- tutorial:start -->', body,
  '<!-- tutorial:end -->', '1. [Reference](commands.md)'
].join(eol), file => file !== 'demo/missing.md');

test('multi-link steps, inline code, tables and nested headings work on LF and CRLF', () => {
  for (const eol of ['\n', '\r\n']) {
    const rows = ['1. [Module](module.md) → [Controller](concepts/controller.md) [more](module.md#more)',
      '| 2 | [`[Setup]`](./setup.md) | flags |'].join(eol);
    assert.deepEqual(sample(rows, eol), [
      { text: 'Module', link: '/demo/module' },
      { text: 'Controller', link: '/demo/concepts/controller' },
      { text: '[Setup]', link: '/demo/setup' }
    ]);
  }
});

test('invalid paths, missing files, empty or repeated chapters fail early', () => {
  assert.throws(() => sample(''), /empty/);
  assert.throws(() => sample('1. [Bad](missing.md)'), /missing/);
  assert.throws(() => sample('1. [A](a.md) [B](./a.md)'), /duplicate/);
  assert.throws(() => sample('1. [A](../outside.md)'), /invalid/);
  assert.throws(() => readLessons('demo/index.md', '1. [A](a.md)'), /tutorial:start/);
});

test('order changes in the source move both neighbours without affecting reference pages', () => {
  const lessons = sample('1. [B](b.md) [A](a.md) [C](c.md)');
  assert.deepEqual(lessonPager('/demo/a', lessons), { prev: lessons[0], next: lessons[2] });
  assert.equal(lessonPager('/demo/b', lessons).prev, false);
  assert.equal(lessonPager('/demo/c', lessons).next, false);
  assert.deepEqual(lessonPager('/demo/commands', lessons), { prev: false, next: false });
});

test('a concept can be a chapter, file numbers and reference links do not set order', () => {
  const nest = tutorials.get('/nestjs/');
  const controller = lessonPager('/nestjs/concepts/controller', nest);
  assert.equal(controller.prev.link, '/nestjs/concepts/module');
  assert.equal(controller.next.link, '/nestjs/concepts/service');
  assert.equal(tutorials.get('/nodejs/')[0].link, '/nodejs/teach/06-node-npm-version-check');
  assert.equal(tutorials.get('/aspnet-core/').some(item => item.link.endsWith('/commands')), false);
});

test('a reference page must be reachable even outside the ordered lessons', () => {
  const page = '<aside class="VPSidebar"><a href="/site/demo/">overview</a></aside>';
  const check = html => checkRenderedPage(html, '/demo/ref', '/site/', '/demo/', null, []);
  assert.match(check(page).join(), /no entry/);
  assert.deepEqual(check(page.replace('</aside>', '<a href="/site/demo/ref">article</a></aside>')), []);
});

test('rendered order and pagers must follow the syllabus after a reorder', () => {
  const link = (name, kind = '') => '<a class="' + kind + '" href="/site/demo/' + name + '">title</a>';
  const page = (order, next) => '<aside class="VPSidebar">' + link('') +
    '<section><h3>บทเรียนตามลำดับ</h3>' + order.map(name => link(name)).join('') +
    '</section></aside><main><ol>' + link('b') + link('a') + '</ol></main>' + link(next, 'pager-link next');
  const order = sample('1. [B](b.md) [A](a.md)').map(item => item.link);
  const check = html => checkRenderedPage(html, '/demo/', '/site/', '/demo/', '/demo/', order);
  assert.deepEqual(check(page(['b', 'a'], 'b')), []);
  for (const wrong of [['a', 'b'], ['b'], ['b', 'a', 'a']]) {
    assert.match(check(page(wrong, 'b')).join(), /demo\/ sidebar: expected .*demo\/b/);
  }
  for (const wrong of ['a', 'missing', 'B']) {
    assert.match(check(page(['b', 'a'], wrong)).join(), /demo\/ next: expected .*demo\/b/);
  }
  assert.match(check(page(['b', 'a'], 'b').replace('<ol>' + link('b'), '<ol>')).join(), /syllabus/);
});
