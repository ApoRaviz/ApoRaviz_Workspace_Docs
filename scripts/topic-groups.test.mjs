import assert from 'node:assert/strict';
import { test } from 'node:test';
import config from '../.vitepress/config.mts';
import { readTopicGroups } from '../.vitepress/topic-groups.mts';

test('topic menu follows group order and uses only the first overview link in a named row', () => {
  const lines = [
    '## Tools',
    '| **Demo** — intro | [Overview](./demo/) · [Start](./demo/first.md) |',
    '| Other links | [Command](./demo/commands.md) |',
    '## Frontend',
    '| **CSS** | [Guide](./ui/css/) |'
  ];
  for (const newline of ['\n', '\r\n']) {
    assert.deepEqual(readTopicGroups(lines.join(newline)), [
      { name: 'Tools', links: [{ name: 'Demo', href: '/demo/' }] },
      { name: 'Frontend', links: [{ name: 'CSS', href: '/ui/css/' }] }
    ]);
  }
});

test('reject missing, invalid or duplicate topic destinations', () => {
  const row = '| **Demo** | [Guide](./demo/) |';
  assert.throws(() => readTopicGroups('## Empty'), /no topic groups/);
  assert.throws(() => readTopicGroups(row), /invalid topic/);
  assert.throws(() => readTopicGroups('## A\n' + row.replace('./demo/', '../demo/')), /invalid topic/);
  assert.throws(() => readTopicGroups('## A\n' + row + '\n' + row), /duplicate topic/);
});

test('the navbar exposes every topic sidebar and the nested Tailwind guide', () => {
  const { nav, sidebar, topicGroups } = config.themeConfig;
  assert.ok(nav.some(item => item.component === 'TopicMenu'));
  const paths = topicGroups.flatMap(group => group.links.map(link => link.href));
  for (const route of [...Object.keys(sidebar).filter(key => key !== '/'), '/angular/tailwind/']) {
    assert.ok(paths.includes(route), 'Missing topic in topics.md: ' + route);
  }
});
