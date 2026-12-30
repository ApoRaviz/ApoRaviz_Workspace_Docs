import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import MiniSearch from 'minisearch';
import { createMarkdownRenderer } from 'vitepress';
import config from '../.vitepress/config.mts';

const { options, searchOptions } = config.themeConfig.search.options.miniSearch;
const fields = ['title', 'titles', 'text'];
const storeFields = ['title', 'titles'];

// Like VitePress 1.6, pass each function's source to the client without its module scope.
function clientOptions(settings) {
  return Object.fromEntries(Object.entries(settings).map(([key, value]) => [
    key, typeof value === 'function' ? runInNewContext('(' + value.toString() + ')') : value,
  ]));
}

function fixture(rows) {
  const index = new MiniSearch({ fields, storeFields, ...options });
  index.addAll(rows.map(([id, title, text, parent]) => ({
    id: '/docs/' + id, title, text, titles: parent ? [parent] : [],
  })));
  return MiniSearch.loadJSON(JSON.stringify(index), {
    fields, storeFields, ...clientOptions(options), searchOptions: clientOptions(searchOptions),
  });
}

test('Thai spacing and script transitions preserve the same query and code terms', () => {
  const tokenize = options.tokenize;
  assert.deepEqual(tokenize('เปลี่ยนรหัสผ่านแล้วเครื่องเก่ายังเข้าได้'),
    tokenize('เปลี่ยน รหัสผ่าน แล้วเครื่องเก่ายังเข้าได้'));
  assert.deepEqual(tokenize('ทำไมมี2Volume'), tokenize('ทำไม มี สอง Volume'));
  assert.deepEqual(tokenize('ตรวจHttpOnlyด้วยC#'), tokenize('ตรวจ HttpOnly ด้วย C#'));
  assert.deepEqual(tokenize('คำสั่ง Git'), tokenize('Git Commands').reverse());
  assert.deepEqual(tokenize('docker-compose'), ['docker', 'compose']);
  assert.deepEqual(tokenize('เลือกเวอร์ชันเครื่องมือ'), tokenize('เลือก เวอร์ชั่น เครื่องมือ'));
  assert.deepEqual(tokenize('C# C++ .NET'), ['c#', 'c++', 'net']);
});

test('index labels follow their own destination and respect pages excluded from search', async () => {
  const render = config.themeConfig.search.options._render;
  const md = await createMarkdownRenderer(process.cwd());
  const env = () => ({ relativePath: 'git/concepts/branch.md' });
  const content = '# สาขา\n\nintro\n\n## ทดลอง {#branch-lab}\n\nlab\n\n## ต่อไป\n\nnext';
  const html = await render(content, env(), md);
  assert.match(html, /<h1 [^>]*>ลองแก้ปุ่มด้วย Git Branch · สาขา/);
  assert.match(html, /<h2 id="branch-lab"[^>]*>ปุ่มที่แก้อยู่สาขาไหน · ทดลอง/);
  assert.equal(html.match(/ปุ่มที่แก้อยู่สาขาไหน/g)?.length, 1);
  assert.equal(await render('---\nsearch: false\n---\n' + content, env(), md), '');
});

test('questions lead to matching sections ahead of workspace examples or a bare breadcrumb', () => {
  const index = fixture([
    ['ai-update-rule#example', 'เปลี่ยนรหัสผ่านแล้วเครื่องเก่ายังเข้าได้', 'คำค้นตัวอย่าง'],
    ['backend/details#extra', 'ทบทวน', 'อ่านแผนภาพ', 'Session และ Cookie'],
    ['backend/session#lab', 'ลองเข้าสู่ระบบสองเครื่อง', 'Session และคุกกี้ที่เบราว์เซอร์ใช้'],
    ['backend/session#logout', 'ออกจากระบบแล้วทำไมอีกเครื่องยังเข้าได้', 'ออกหนึ่งเครื่อง'],
    ['backend/session#change', 'เปลี่ยนรหัสผ่านแล้วเครื่องเก่ายังเข้าได้', 'เครื่องอื่นหลุดเมื่อตรวจรอบใหม่'],
    ['db/transaction#save', 'ทำไมเปลี่ยนรหัสผ่านต้องสำเร็จทั้งชุด', 'การเปลี่ยนรหัสผ่าน'],
    ['backend/session#cookie', 'Cookie หรือคุกกี้', 'เก็บรหัสในเบราว์เซอร์'],
    ['docker/volumes#lab', 'ทำไมมีสองวอลุ่ม', 'เก็บไฟล์คนละชุด'],
    ['docker/compose#start', 'Docker Compose', 'เริ่มใช้งาน'],
    ['backend/health#db', 'ลองหยุดฐานข้อมูลแล้วดูผล', 'เว็บยังทำงานได้ไหม'],
  ]);
  const cases = {
    'backend/session#cookie': ['คุกกี้', 'Cokkie'],
    'backend/session#lab': ['Session', 'ล็อกอินสองเครื่อง', 'login 2 เครื่อง'],
    'backend/session#logout': ['ทำไมออกจากระบบแล้วอีกเครื่องยังเข้าได้'],
    'backend/session#change': [
      'เปลี่ยนรหัสแล้วเครื่องอื่นหลุด', 'เปลี่ยนรหัสผ่านแล้วเครื่องอื่นหลุด',
      'เปลี่ยนรหัสผ่านแล้วเครื่องเก่ายังเข้าได้', 'เปลี่ยนรหัสผ่าน แล้วเครื่องเก่ายังเข้าได้',
    ],
    'docker/volumes#lab': ['ทำไมมีสองวอลุ่ม', '2 volumes'],
    'docker/compose#start': ['docker compose'],
    'backend/health#db': ['ปิดฐานข้อมูลแล้วเว็บยังทำงานไหม'],
  };
  for (const [id, queries] of Object.entries(cases)) {
    for (const query of queries) {
      assert.equal(index.search(query)[0]?.id, '/docs/' + id, query);
    }
  }
  assert.equal(index.search('Session').length, 1, 'a parent heading alone must not repeat every child');
  assert.deepEqual(index.search('zzzzunrelated'), []);
});
