import { readFileSync } from 'node:fs';
import { defineConfigWithTheme, type DefaultTheme } from 'vitepress';
import { readTopicGroups, type TopicGroup } from './topic-groups.mts';
import { miniSearch, renderForSearch } from './local-search.mts';
import { parseLesson } from './reviews.mts';
import { pageNavigation, projectGuides, sidebar } from './navigation.mts';

const rewrites: Record<string, string> = {
  'AGENTS.md': 'agents.md',
  'CLAUDE.md': 'claude-guide.md',
  'README.md': 'readme.md',
  'PROJECT_START_HERE.md': 'project-start-here.md',
  'WORKSPACE_PLAN.md': 'workspace-plan.md',
  'NEW_PROJECT_GUIDE.md': 'new-project-guide.md',
  'WORKSPACE_RULES.md': 'workspace-rules.md',
  'TEACHING_RULES.md': 'teaching-rules.md',
  'AI_UPDATE_RULE.md': 'ai-update-rule.md',
};

export default defineConfigWithTheme<DefaultTheme.Config & { topicGroups: TopicGroup[] }>({
  lang: 'th-TH',
  title: 'ApoRaviz WorkDocs',
  description: 'คลังความรู้ภาษาไทยสำหรับ Angular, Node.js, Backend, Database และเครื่องมือพัฒนา',
  base: '/ApoRaviz_Workspace_Docs/',
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: '/ApoRaviz_Workspace_Docs/aporaviz-docs-logo.svg', type: 'image/svg+xml' }]],
  rewrites,
  transformPageData(page) {
    const pager = pageNavigation(page.relativePath);
    if (pager) Object.assign(page.frontmatter, pager);
  },
  markdown: {
    config(md) {
      // Use only dated content records. Git checkout time and build time say nothing about review.
      md.core.ruler.push('lesson-edit-date', state => {
        const label = '<summary>วันตรวจและรอบทบทวน</summary>';
        const block = state.tokens.find(token => token.type === 'html_block' && token.content.includes(label));
        if (!block || !state.src.includes('<!-- workdocs-review -->')) return;
        const { updated } = parseLesson(state.env.relativePath, state.src);
        if (!updated) return;
        const display = new Date(updated + 'T00:00:00Z').toLocaleDateString('th-TH-u-ca-gregory', {
          day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Bangkok',
        });
        block.content = block.content.replace(label, '<summary>วันตรวจและรอบทบทวน'
          + ' <time class="content-date" datetime="' + updated + '">แก้เนื้อหา ' + display + '</time></summary>');
        // Markdown keeps the plain date for GitHub readers. In the site it is already in the summary.
        const start = state.tokens.indexOf(block);
        for (let i = start + 1; i < state.tokens.length; i++) {
          const token = state.tokens[i];
          if (token.type === 'table_open' || token.content.includes('<!-- /workdocs-review -->')) break;
          if (token.type === 'inline' && token.content === 'แก้เนื้อหา ' + updated
            && state.tokens[i - 1].type === 'paragraph_open' && state.tokens[i + 1]?.type === 'paragraph_close') {
            state.tokens.splice(i - 1, 3);
            break;
          }
        }
      });

      const renderLink = md.renderer.rules.link_open!;
      md.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
        const token = tokens[index];
        const href = token.attrGet('href');
        // Keep Markdown links usable on GitHub while publishing the configured routes.
        if (href && !href.startsWith('#') && env.relativePath) {
          const origin = 'https://docs.invalid';
          const url = new URL(href, `${origin}/${env.relativePath}`);
          const target = url.origin === origin && rewrites[decodeURIComponent(url.pathname.slice(1))];
          if (target) token.attrSet('href', `/${target}${url.search}${url.hash}`);
        }
        return renderLink(tokens, index, options, env, renderer);
      };
    },
  },
  lastUpdated: false,
  srcExclude: ['templates/project-bootstrap/*.template.md', 'templates/LAB_TEMPLATE.md', 'docs/superpowers/**', 'tmp/**'],
  themeConfig: {
    logo: '/aporaviz-docs-logo.svg',
    siteTitle: 'ApoRaviz WorkDocs',
    topicGroups: readTopicGroups(readFileSync('topics.md', 'utf8')),
    nav: [
      { text: 'เริ่มเรียน', link: '/reading-guide' },
      { component: 'TopicMenu' },
      { text: 'รวมคำสั่ง', link: '/commands' },
      { text: 'คู่มือโปรเจกต์', items: projectGuides },
    ],
    sidebar,
    socialLinks: [{ icon: 'github', link: 'https://github.com/ApoRaviz/ApoRaviz_Workspace_Docs' }],
    search: {
      provider: 'local',
      options: {
        miniSearch,
        _render: renderForSearch,
        translations: {
          button: { buttonText: 'ค้นหา', buttonAriaLabel: 'ค้นหาในคลังความรู้' },
          modal: {
            noResultsText: 'ไม่พบผลลัพธ์สำหรับ',
            resetButtonTitle: 'ล้างคำค้น',
            displayDetails: 'แสดงรายละเอียด',
            backButtonTitle: 'กลับ',
            footer: { selectText: 'เลือก', navigateText: 'เลื่อน', closeText: 'ปิด' },
          },
        },
      },
    },
    editLink: {
      pattern: 'https://github.com/ApoRaviz/ApoRaviz_Workspace_Docs/edit/main/:path',
      text: 'เสนอแก้ไขหน้านี้บน GitHub',
    },
    outline: { label: 'ในหน้านี้', level: [2, 3] },
    docFooter: { prev: 'ก่อนหน้า', next: 'ถัดไป' },
    darkModeSwitchLabel: 'เปลี่ยนธีม',
    sidebarMenuLabel: 'สารบัญหัวข้อ',
    returnToTopLabel: 'กลับด้านบน',
    langMenuLabel: 'เปลี่ยนภาษา',
  },
});
