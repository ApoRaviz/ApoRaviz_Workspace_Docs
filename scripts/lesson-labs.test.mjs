import { test } from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';

const source = path => readFileSync(path, 'utf8');
const components = globSync('*Lab.vue', { cwd: '.vitepress/theme' });
const guide = source('reading-guide.md').split('{#labs}')[1].split('\n## ')[0];
const entries = [...guide.matchAll(/\]\(\.\/([\w/-]+\.md)#([\w-]+-lab)\)/g)];

test('every simulation has a working lesson section, an entry in the reading guide and a reset control', () => {
  assert.ok(components.length > 0);
  const registered = source('.vitepress/theme/index.ts');
  const linked = entries.map(([, file, id]) => {
    const lesson = source(file);
    const section = lesson.split('{#' + id + '}')[1]?.split('\n## ')[0];
    const component = section?.match(/<(\w+Lab)\s*\/>/)?.[1];
    assert.ok(component, file + '#' + id + ' needs a simulation');
    assert.ok(registered.includes("app.component('" + component + "'"), component);
    const vue = source('.vitepress/theme/' + component + '.vue');
    assert.match(vue, /<LabPanel[\s\S]*?@reset=/, component);
    return component + '.vue';
  });
  assert.deepEqual(linked.sort(), components.sort());
});
