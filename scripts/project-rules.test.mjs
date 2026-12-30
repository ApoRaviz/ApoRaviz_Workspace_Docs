import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { createMarkdownRenderer } from 'vitepress';

const hub = dirname(import.meta.dirname);
const read = path => readFileSync(path, 'utf8');
const rules = 'WORKSPACE_RULES.md#phase-1';
const review = 'WORKSPACE_RULES.md#proactive-review';
const decision = 'AI_UPDATE_RULE.md#knowledge-check';
const sibling = '../ApoRaviz_Workspace_Docs/';

// Read Markdown links before route rewriting. Examples and comments aren't usable links.
const markdown = await createMarkdownRenderer(hub);
function linksIn(source) {
  return new Set(markdown.parse(source, {}).flatMap(token => token.children ?? [])
    .filter(token => token.type === 'link_open').map(token => token.attrGet('href')));
}

function checkEntry(source, prefix) {
  const links = linksIn(source);
  for (const topic of [rules, review, decision]) {
    assert.ok(links.has(prefix + topic), 'Missing link to ' + prefix + topic);
  }
}

test('WorkDocs links to the complete agreement and pre-close decision', () => {
  checkEntry(read(join(hub, 'AGENTS.md')), './');
  const source = read(join(hub, 'WORKSPACE_RULES.md'));
  const section = source.split('{#phase-1}')[1]?.split(/\n## /)[0];
  assert.ok(section, 'Missing phase-1 heading');
  const items = [...section.matchAll(/^(\d+)\. /gm)].map(match => Number(match[1]));
  assert.deepEqual(items, Array.from({ length: 24 }, (_, index) => index + 1));
  assert.equal(source.match(/^## .*\{#proactive-review\}\s*$/gm)?.length, 1);
  for (const number of [4, 20, 24]) {
    const rule = section.split('\n').find(line => line.startsWith(number + '. '));
    assert.ok(linksIn(rule).has('#proactive-review'), 'Missing review at rule ' + number);
  }
  assert.match(read(join(hub, 'AI_UPDATE_RULE.md')), /^## .*\{#knowledge-check\}/m);
});

test('a project missing the review link or using the wrong relative path fails', () => {
  const entry = read(join(hub, 'templates/project-bootstrap/AGENTS.template.md'));
  checkEntry(entry, sibling);
  const target = sibling + review;
  for (const wrong of [sibling + rules, './' + review, sibling + review + '-old']) {
    assert.throws(() => checkEntry(entry.replace(target, wrong), sibling), /Missing link to .*#proactive-review/);
  }
});

test('an example or a hidden comment cannot stand in for the review link', () => {
  const source = read(join(hub, 'AGENTS.md')).replaceAll('./' + review, './' + rules);
  const example = '[review](./' + review + ')';
  const hidden = source + '\n\n<!-- ' + example + ' -->\n\n~~~md\n' + example + '\n~~~\n';
  assert.throws(() => checkEntry(hidden, './'), /Missing link to .*#proactive-review/);
});

test('startup guides, template instructions and both skills point to the canonical review', () => {
  for (const page of ['PROJECT_START_HERE.md', 'NEW_PROJECT_GUIDE.md', 'templates/project-bootstrap/index.md']) {
    const prefix = page.startsWith('templates/') ? '../../' : './';
    assert.ok(linksIn(read(join(hub, page))).has(prefix + review), page);
  }
  for (const skill of ['aporaviz-docs-mentor', 'aporaviz-project-starter']) {
    const source = read(join(hub, '.codex/skills', skill, 'SKILL.md'));
    for (const topic of [rules, review, decision]) assert.ok(source.includes(topic), skill + ' lacks ' + topic);
  }
});

test('the project template connects all three checks and the local handoff', () => {
  const template = name => read(join(hub, 'templates/project-bootstrap', name + '.template.md'));
  checkEntry(template('AGENTS'), sibling);
  assert.match(template('CLAUDE'), /^@AGENTS\.md\s*$/m);
  assert.ok(template('README').includes('](docs/HANDOFF.md)'));
  assert.ok(template('HANDOFF').trim());
});

// Normal tests stay inside this checkout. Only an explicit local run reads sibling projects.
if (process.argv.includes('--workspace')) {
  const parent = dirname(hub);
  const children = readdirSync(parent, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name.startsWith('ApoRaviz_'))
    .map(entry => join(parent, entry.name)).filter(path => path !== hub);
  assert.equal(join(parent, 'ApoRaviz_Workspace_Docs'), hub, 'Check the workspace layout first');
  console.log('Sibling projects found:', children.length);
  for (const project of children) {
    test(project + ' uses the shared rules', () => {
      checkEntry(read(join(project, 'AGENTS.md')), sibling);
      for (const path of ['README.md', 'docs/HANDOFF.md']) {
        assert.ok(existsSync(join(project, path)), 'Missing ' + path);
      }
    });
  }
}
