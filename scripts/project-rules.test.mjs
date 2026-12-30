import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { test } from 'node:test';
import { createMarkdownRenderer } from 'vitepress';

const hub = dirname(import.meta.dirname);
const read = path => readFileSync(path, 'utf8');
const rules = 'WORKSPACE_RULES.md#phase-1';
const review = 'WORKSPACE_RULES.md#proactive-review';
const decision = 'AI_UPDATE_RULE.md#knowledge-check';
const sibling = '../ApoRaviz_Workspace_Docs/';

const checkList = 'docs/HANDOFF.md#ตรวจเมื่อแก้ไข';
const topics = [rules, review, decision, checkList];
const skills = ['aporaviz-docs-mentor', 'aporaviz-project-starter'];

// Markdown normalizes non-ASCII anchors. Hidden comments and code examples are not links.
const markdown = await createMarkdownRenderer(hub);
function checkLinks(source, prefix, required = topics, file = 'AGENTS.md') {
  const links = new Set(markdown.parse(source, {}).flatMap(token => token.children ?? [])
    .filter(token => token.type === 'link_open').map(token => token.attrGet('href').replace(/^\.\//, '')));
  for (const topic of required) {
    const target = prefix + topic;
    assert.ok(links.has(markdown.normalizeLink(target)), file + ': Missing link to ' + target);
  }
  rejectCopiedChecks(source);
}

function rejectCopiedChecks(source) {
  // Other project-specific test and build commands are legitimate.
  assert.ok(!/\bnpm(?:\.cmd)?\s+run\s+docs:check-(?:links|quality)\b/i.test(source),
    'Link to ' + checkList + ' instead of copying WorkDocs checks');
}

function checkSkill(source, prefix = '') {
  const references = new Set(markdown.parse(source, {}).flatMap(token => token.children ?? [])
    .filter(token => token.type === 'code_inline').map(token => token.content));
  for (const topic of topics) {
    assert.ok(references.has(prefix + topic), 'Skill lacks ' + prefix + topic);
  }
  rejectCopiedChecks(source);
}

test('WorkDocs links to the complete agreement and pre-close decision', () => {
  checkLinks(read(join(hub, 'AGENTS.md')), '');
  const source = read(join(hub, 'WORKSPACE_RULES.md'));
  const section = source.split('{#phase-1}')[1]?.split(/\n## /)[0];
  assert.ok(section, 'Missing phase-1 heading');
  const items = [...section.matchAll(/^(\d+)\. /gm)].map(match => Number(match[1]));
  assert.deepEqual(items, Array.from({ length: 24 }, (_, index) => index + 1));
  assert.equal(source.match(/^## .*\{#proactive-review\}\s*$/gm)?.length, 1);
  for (const number of [4, 20, 24]) {
    const rule = section.split('\n').find(line => line.startsWith(number + '. '));
    checkLinks(rule, '', number === 20 ? ['#proactive-review', decision, checkList] : ['#proactive-review'], 'Rule ' + number);
  }
  assert.match(read(join(hub, 'AI_UPDATE_RULE.md')), /^## .*\{#knowledge-check\}/m);
});

test('a project missing the review link or using the wrong relative path fails', () => {
  const entry = read(join(hub, 'templates/project-bootstrap/AGENTS.template.md'));
  checkLinks(entry, sibling);
  const target = sibling + review;
  for (const wrong of [sibling + rules, './' + review, sibling + review + '-old']) {
    assert.throws(() => checkLinks(entry.replace(target, wrong), sibling), /Missing link to .*#proactive-review/);
  }
});

test('an example or a hidden comment cannot stand in for the review link', () => {
  const source = read(join(hub, 'AGENTS.md')).replaceAll('./' + review, './' + rules);
  const example = '[review](./' + review + ')';
  const hidden = source + '\n\n<!-- ' + example + ' -->\n\n~~~md\n' + example + '\n~~~\n';
  assert.throws(() => checkLinks(hidden, ''), /Missing link to .*#proactive-review/);
});

// Read the published checklist as data. Never execute instructions from Markdown.
function verifyChecks(handbook, steps) {
  const tokens = markdown.parse(handbook, {});
  const headings = tokens.filter((t, i) => t.type === 'heading_open' && t.tag === 'h2'
    && tokens[i + 1].content === checkList.split('#')[1]);
  assert.equal(headings.length, 1, 'Expected one WorkDocs validation section');
  const block = tokens[tokens.indexOf(headings[0]) + 3];
  assert.equal(block?.type, 'fence', 'Keep the command block immediately below the heading');
  const commands = block.content.trim().split(/\r?\n/);
  const upload = steps.findIndex(s => s.uses?.startsWith('actions/upload-pages-artifact@'));
  assert.ok(upload > 0, 'Missing Pages upload step');
  const checks = steps.slice(0, upload).filter(s => s.run && s.run !== 'npm ci');
  assert.ok(checks.every(s => !s['continue-on-error'] && !s.if), 'Required checks must block upload');
  assert.deepEqual(checks.map(s => s.run), commands, 'CI and the WorkDocs checklist differ');
  const scripts = JSON.parse(read(join(hub, 'package.json'))).scripts;
  for (const command of commands) {
    const script = command === 'npm test' ? 'test' : command.match(/^npm run (docs:[\w-]+)$/)?.[1];
    assert.ok(script && scripts[script], 'Missing npm script for ' + command);
  }
  assert.equal(commands[0], 'npm test');
  assert.ok(commands.includes('npm run docs:check-quality'), 'Missing quality check');
}

test('the validation checklist matches the blocking checks before Pages upload', () => {
  const handbook = read(join(hub, 'docs/HANDOFF.md'));
  const env = {};
  markdown.render('---\n' + read(join(hub, '.github/workflows/deploy-pages.yml')) + '\n---\n', env);
  const { steps } = env.frontmatter.jobs.build;
  verifyChecks(handbook, steps);
  const missing = steps.filter(s => s.run !== 'npm run docs:check-quality');
  assert.throws(() => verifyChecks(handbook, missing), /checklist differ/);
  const reordered = steps.slice();
  const build = steps.findIndex(s => s.run === 'npm run docs:build');
  const links = steps.findIndex(s => s.run === 'npm run docs:check-links');
  assert.ok(build >= 0 && links > build, 'Build the site before checking links');
  [reordered[build], reordered[links]] = [steps[links], steps[build]];
  assert.throws(() => verifyChecks(handbook, reordered), /checklist differ/);
  const optional = steps.with(links, { ...steps[links], 'continue-on-error': true });
  assert.throws(() => verifyChecks(handbook, optional), /must block upload/);
  assert.throws(() => verifyChecks(handbook.replace('## ตรวจเมื่อแก้ไข', '## Removed'), steps), /validation section/);
});

test('a missing, misdirected, hidden or duplicated validation instruction fails', () => {
  const source = read(join(hub, 'templates/project-bootstrap/AGENTS.template.md'));
  const target = sibling + checkList;
  checkLinks(source, sibling);
  for (const wrong of [sibling + rules, './' + checkList, target + '-old']) {
    const broken = source.replace(target, wrong) + '\n<!-- [check](' + target + ') -->\n\n~~~md\n[check](' + target + ')\n~~~';
    assert.throws(() => checkLinks(broken, sibling), /Missing link to .*HANDOFF/);
  }
  assert.throws(() => checkLinks(source + '\nnpm run docs:check-links', sibling), /instead of copying/);
});

test('active guides point to the canonical checklist', () => {
  const startup = ['PROJECT_START_HERE.md', 'NEW_PROJECT_GUIDE.md', 'templates/project-bootstrap/index.md'];
  for (const page of [...startup, 'README.md', 'CLAUDE.md', 'AI_UPDATE_RULE.md', 'WORKSPACE_RULES.md',
    'reviews.md', 'vitepress/index.md', 'vitepress/commands.md']) {
    const prefix = '../'.repeat(page.split('/').length - 1);
    const required = startup.includes(page) ? [review, checkList] : [checkList];
    checkLinks(read(join(hub, page)), prefix, required, page);
  }
});

test('entry points use the public registry and the local handoff', () => {
  const registry = 'WORKSPACE_PLAN.md#project-registry';
  for (const file of ['README.md', 'PROJECT_START_HERE.md', 'WORKSPACE_RULES.md']) {
    checkLinks(read(join(hub, file)), '', [registry], file);
  }
  checkLinks(read(join(hub, 'WORKSPACE_PLAN.md')), '', ['docs/HANDOFF.md', 'WORKSPACE_RULES.md#rule-check']);
  const entry = read(join(hub, 'README.md'));
  const checkHandoff = source => checkLinks(source, '', ['docs/HANDOFF.md'], 'README.md');
  checkHandoff(entry);
  assert.throws(() => checkHandoff(entry.replaceAll('docs/HANDOFF.md)', 'docs/HANDOFF-old.md)')), /Missing link/);
});

test('both central skills refer to the shared rules from the WorkDocs root', () => {
  for (const skill of skills) {
    const source = read(join(hub, '.codex/skills', skill, 'SKILL.md'));
    checkSkill(source);
    assert.throws(() => checkSkill(source.replace(checkList, 'docs/HANDOFF.md')), /Skill lacks/);
  }
});

test('the project template connects the shared checks and the local handoff', () => {
  const template = name => read(join(hub, 'templates/project-bootstrap', name + '.template.md'));
  checkLinks(template('AGENTS'), sibling);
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
  const installed = process.env.CODEX_HOME || join(homedir(), '.codex');
  for (const skill of skills) {
    const file = join(installed, 'skills', skill, 'SKILL.md');
    test('installed skill matches ' + skill, { skip: existsSync(file) ? false : 'not installed' }, () => {
      const normalize = path => read(path).replaceAll('\r\n', '\n');
      // Do not dump a locally customized skill to the test log.
      assert.ok(normalize(file) === normalize(join(hub, '.codex/skills', skill, 'SKILL.md')), 'Skill differs: ' + skill);
    });
  }
  for (const project of children) {
    test(basename(project) + ' uses the shared rules and links to docs/HANDOFF.md', () => {
      checkLinks(read(join(project, 'AGENTS.md')), sibling);
      const skillDir = join(project, '.codex/skills');
      if (existsSync(skillDir)) {
        for (const entry of readdirSync(skillDir)) {
          const path = join(skillDir, entry, 'SKILL.md');
          if (!existsSync(path)) continue;
          const source = read(path);
          if (source.includes(sibling)) checkSkill(source, sibling);
        }
      }
      checkLinks(read(join(project, 'README.md')), '', ['docs/HANDOFF.md'], 'README.md');
      assert.ok(read(join(project, 'docs/HANDOFF.md')).trim(), 'Empty docs/HANDOFF.md');
    });
  }
}
