import type { DefaultTheme } from 'vitepress';

import { collections, labs } from './home-entries.mts';

const entries = [...collections.flatMap(group => group.articles), ...labs,
  { path: '/baseline', title: 'เลือกเวอร์ชันเครื่องมือ' }];
const labels = new Map(entries.map(entry => [entry.path, entry.title]));

// Only the search index gets the additional title. All page anchors remain unchanged.
export const renderForSearch: NonNullable<DefaultTheme.LocalSearchOptions['_render']> = (src, env, md) => {
  const html = md.render(src, env);
  if (env.frontmatter?.search === false) return '';
  const path = '/' + env.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  return html.replace(/<h([1-6]) id="([^"]+)"[^>]*>/g, (heading, level, id) => {
    const label = labels.get(level === '1' ? path : path + '#' + id);
    return label ? heading + md.utils.escapeHtml(label) + ' · ' : heading;
  });
};

// VitePress sends the source of each callback to the browser. Keep them self-contained.
function tokenize(text: string, field?: string): string[] {
  // Keep breadcrumbs visible, but don't index the same heading once per child.
  if (field === 'titles') return [];

  const normalized = text.normalize().toLowerCase()
    .replace(/[\u200b\ufeff]/gu, ' ')
    .replace(/\b(\d+)(?=[a-z])/gu, '$1 ')
    .replace(/เข้า\s*สู่\s*ระบบ|ล็อ[กค]\s*อิน|ลอ[กค]อิน|ลงชื่อเข้าใช้/gu, ' login ')
    .replace(/ออก\s*จาก\s*ระบบ|ล็อ[กค]\s*เอา[ตท]์|ลงชื่อออก/gu, ' logout ')
    .replace(/รหัส\s*ผ่าน/gu, ' password ')
    .replace(/เปลี่ยน\s*รหัส(?=\s*แล้ว|$)/gu, 'เปลี่ยน password ')
    .replace(/คุกกี้|คุ้กกี้|\bcookies?\b/gu, ' cookie ')
    .replace(/เซสชั่?น|\bsessions\b/gu, ' session ')
    .replace(/วอลุ่ม|โวลุ่ม|\bvolumes\b/gu, ' volume ')
    .replace(/ฐาน\s*ข้อมูล/gu, ' database ')
    .replace(/เวอร์ชั่?น|\bversions?\b/gu, ' version ')
    .replace(/คำสั่ง|\bcommands\b/gu, ' command ')
    .replace(/([\u0e01-\u0e4e]+)/gu, ' $1 ');

  // Split script boundaries first. A Thai word breaker can treat "ตรวจHttpOnly" as one word.
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('th', { granularity: 'word' }) : null;
  const words = [];
  for (const part of normalized.match(/c#|c\+\+|[\p{L}\p{M}\p{N}]+/gu) ?? []) {
    if (segmenter && /^[\u0e01-\u0e4e]/u.test(part)) {
      for (const word of segmenter.segment(part)) {
        if (word.isWordLike) words.push(word.segment);
      }
    } else {
      words.push(part);
    }
  }

  const stop = new Set(['ทำไม', 'ไหม', 'หรือ', 'แล้ว', 'ยัง', 'ได้', 'มี', 'ที่', 'ใน', 'ของ', 'คือ', 'ครับ', 'ค่ะ']);
  const terms = words.filter(word => !stop.has(word)).map(word => word === 'สอง' ? '2' : word);
  return field ? terms : [...new Set(terms)];
}

export const miniSearch = {
  options: { tokenize },
  searchOptions: {
    boost: { title: 5, text: 1 },
    prefix: (term, i, terms) => term.length >= 2 && i === terms.length - 1,
    fuzzy: term => /^[a-z]{5,}$/.test(term) ? 1 : false,
    // Matches in editorial guidance often quote the exact question. Prefer the answer.
    boostDocument: (id, _term, fields) => {
      if (/\/(?:workspace-[^/]+|teaching-rules|ai-update-rule|agents|templates\/[^#]+|docs\/HANDOFF)(?:#|$)/i.test(id)) {
        // Guide titles are legitimate queries. Downrank quoted examples in their subsections.
        return fields?.titles?.length === 0 ? 0.5 : 0.15;
      }
      // Interactive sections are entry points too, even below a long parent article.
      if (id.endsWith('-lab')) return 1.5;
      return Array.isArray(fields?.titles) && fields.titles.length === 0 ? 1.6 : 1;
    },
  },
} satisfies DefaultTheme.LocalSearchOptions['miniSearch'];
