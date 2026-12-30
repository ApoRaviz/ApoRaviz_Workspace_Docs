import type { DefaultTheme } from 'vitepress';

import { lessonPager, tutorials } from './learning-paths.mts';

function topicGroup(text: string, items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem {
  return { text, collapsed: true, items };
}

function tutorial(section: string): DefaultTheme.SidebarItem {
  const items = tutorials.get(section);
  if (!items) throw new Error('No tutorial defined for ' + section);
  return { text: 'บทเรียนตามลำดับ', collapsed: true, items };
}

// Keep the library switcher visible without repeating unrelated lesson trees.
const library: DefaultTheme.SidebarItem = {
  text: 'ห้องสมุดความรู้',
  items: [
    { text: 'หมวดความรู้', link: '/topics' },
    { text: 'เริ่มเรียน', link: '/reading-guide' },
    { text: 'รวมคำสั่ง', link: '/commands' }
  ]
};

export const projectGuides = [
  {
    text: 'เริ่มโปรเจกต์',
    items: [
      { text: 'อ่านก่อนเริ่มงาน', link: '/project-start-here' },
      { text: 'คู่มือสร้างโปรเจกต์', link: '/new-project-guide' },
      { text: 'เวอร์ชันเครื่องมือที่แนะนำ', link: '/baseline' }
    ]
  },
  {
    text: 'กฎและมาตรฐาน',
    items: [
      { text: 'กฎกลางของ ApoRaviz', link: '/workspace-rules' },
      { text: 'มาตรฐานการเขียนบทเรียน', link: '/teaching-rules' },
      { text: 'กฎการบันทึกความรู้ของ AI', link: '/ai-update-rule' }
    ]
  },
  {
    text: 'แผนงานและการดูแล',
    items: [
      { text: 'แผนงานของ ApoRaviz', link: '/workspace-plan' },
      { text: 'รอบตรวจความรู้', link: '/reviews' },
      { text: 'คู่มือดูแลเว็บเอกสาร', link: '/vitepress/' },
      { text: 'Claude Code', link: '/claude/' }
    ]
  }
];

export const sidebar: DefaultTheme.Sidebar = {
  "/angular/": [library,
    {
      text: 'Angular',
      items: [
        { text: 'ภาพรวม', link: '/angular/' },
        { text: 'สารบัญบทเรียน', link: '/angular/teach/' },
        tutorial('/angular/'),
        { text: 'ทบทวนเร็ว', link: '/angular/memory-aids' },
        { text: 'แนวคิดทั้งหมด', link: '/angular/concepts/' },
        topicGroup('ภาษาและการตั้งค่า', [
          { text: 'TypeScript', link: '/angular/concepts/typescript' },
          { text: 'Generics ใน TypeScript', link: '/angular/concepts/typescript-generics' },
          { text: 'ไฟล์ตั้งค่า Environment', link: '/angular/concepts/environment-files' }
        ]),
        topicGroup('หน้าจอและฟอร์ม', [
          { text: 'ร่างหน้าจอ (Wireframe)', link: '/angular/concepts/wireframe' },
          { text: 'ผูกข้อมูล (Data Binding)', link: '/angular/concepts/data-binding' },
          { text: 'ข้อมูลจากช่องกรอกไปที่ไหน', link: '/angular/concepts/form-input-data-flow' },
          { text: 'รับและส่งข้อมูลด้วย input() และ output()', link: '/angular/concepts/input-output' },
          { text: 'ViewEncapsulation', link: '/angular/concepts/view-encapsulation' }
        ]),
        topicGroup('สถานะและบริการ', [
          { text: 'Signal', link: '/angular/concepts/signal' },
          { text: 'Computed', link: '/angular/concepts/computed' },
          { text: 'Observable', link: '/angular/concepts/observable' },
          { text: 'inject()', link: '/angular/concepts/inject' },
          { text: 'HttpClient', link: '/angular/concepts/http-client' }
        ]),
        topicGroup('การแสดงผลและ SSR', [
          { text: 'Change Detection', link: '/angular/concepts/change-detection' },
          { text: 'ตรวจสภาพแวดล้อมก่อนใช้ Browser API', link: '/angular/concepts/ssr-browser-guard' },
          { text: 'Hydration', link: '/angular/concepts/hydration' }
        ]),
        {
          text: 'เอกสารอ้างอิง',
          collapsed: true,
          items: [
            { text: 'Tailwind CSS', link: '/angular/tailwind/' },
            { text: 'คำสั่ง Angular และ Tailwind', link: '/angular/commands' }
          ]
        }
      ]
    }
  ],
  "/backend/": [library,
    {
      text: 'Backend',
      items: [
        { text: 'ภาพรวม', link: '/backend/' },
        { text: 'ทบทวนเร็ว', link: '/backend/memory-aids' },
        { text: 'แนวคิดทั้งหมด', link: '/backend/concepts/' },
        topicGroup('พื้นฐานและการออกแบบ API', [
          { text: 'Web Service, Web API และ REST', link: '/backend/concepts/web-service-and-web-api' },
          { text: 'ข้อตกลงของ API (API Contract)', link: '/backend/concepts/api-contract' },
          { text: 'ตรวจความพร้อม (Health Check)', link: '/backend/concepts/health-check' }
        ]),
        topicGroup('การยืนยันตัวตน', [
          { text: 'เข้าสู่ระบบ (Authentication)', link: '/backend/concepts/authentication' },
          { text: 'Session และ Cookie', link: '/backend/concepts/session-cookie' },
          { text: 'การเก็บรหัสผ่านด้วย Hash', link: '/backend/concepts/password-hashing' }
        ]),
        topicGroup('ความปลอดภัย', [
          { text: 'CORS', link: '/backend/concepts/cors' },
          { text: 'จำกัดคำขอ (Rate Limiting)', link: '/backend/concepts/rate-limiting' },
          { text: 'การเพิ่มสิทธิ์เกินกำหนด', link: '/backend/concepts/privilege-escalation' },
          { text: 'HTTPS, TLS และใบรับรอง', link: '/backend/concepts/https-tls-certificate' }
        ]),
        topicGroup('การออกแบบระบบ', [
          { text: 'ลำดับการทำงาน (Sequence Diagram)', link: '/backend/concepts/sequence-diagram' },
          { text: 'ทำรายการพร้อมกัน (Race Condition)', link: '/backend/concepts/race-condition' },
          { text: 'หลายโปรเจกต์ใน Monorepo', link: '/backend/concepts/monorepo' }
        ]),
        {
          text: 'การเชื่อมต่อระบบ',
          collapsed: true,
          items: [
            { text: 'Fastify', link: '/backend/fastify' },
            { text: 'LINE OA Webhook', link: '/backend/line-oa-webhook' }
          ]
        },
        {
          text: 'เทคโนโลยี Backend',
          collapsed: true,
          items: [
            { text: 'Node.js', link: '/nodejs/' },
            { text: 'NestJS', link: '/nestjs/' },
            { text: 'ASP.NET Core', link: '/aspnet-core/' }
          ]
        }
      ]
    }
  ],
  "/nodejs/": [library,
    {
      text: 'Node.js',
      items: [
        { text: 'ภาพรวม', link: '/nodejs/' },
        tutorial('/nodejs/'),
        { text: 'คำสั่ง Node.js', link: '/nodejs/commands' },
        {
          text: 'เข้าใจแนวคิด',
          collapsed: true,
          items: [
            { text: 'แนวคิดทั้งหมด', link: '/nodejs/concepts/' },
            { text: 'Environment Variable', link: '/nodejs/concepts/environment-variable' },
            { text: 'ไฟล์ .env', link: '/nodejs/concepts/dotenv-file' },
            { text: 'ข้อมูลลับ (Secret)', link: '/nodejs/concepts/secret' }
          ]
        }
      ]
    }
  ],
  "/nestjs/": [library,
    {
      text: 'NestJS',
      items: [
        { text: 'ภาพรวม', link: '/nestjs/' },
        tutorial('/nestjs/'),
        { text: 'แนวคิดทั้งหมด', link: '/nestjs/concepts/' },
        { text: 'คำสั่ง NestJS', link: '/nestjs/commands' }
      ]
    }
  ],
  "/aspnet-core/": [library,
    {
      text: 'ASP.NET Core',
      items: [
        { text: 'ภาพรวม', link: '/aspnet-core/' },
        tutorial('/aspnet-core/'),
        { text: 'คำสั่ง dotnet', link: '/aspnet-core/commands' }
      ]
    }
  ],
  "/postgresql/": [library,
    {
      text: 'PostgreSQL',
      items: [
        { text: 'ภาพรวม', link: '/postgresql/' },
        tutorial('/postgresql/'),
        { text: 'ทบทวนเร็ว', link: '/postgresql/memory-aids' },
        {
          text: 'เข้าใจแนวคิด',
          collapsed: true,
          items: [
            { text: 'แนวคิดทั้งหมด', link: '/postgresql/concepts/' },
            { text: 'Primary Key', link: '/postgresql/concepts/primary-key' },
            { text: 'Foreign Key', link: '/postgresql/concepts/foreign-key' },
            { text: 'Unique Constraint', link: '/postgresql/concepts/unique-constraint' },
            { text: 'ดัชนี (Index)', link: '/postgresql/concepts/database-index' },
            { text: 'Check Constraint', link: '/postgresql/concepts/check-constraint' },
            { text: 'ธุรกรรมในฐานข้อมูล (Transaction)', link: '/postgresql/concepts/database-transaction' },
            { text: 'Advisory Lock', link: '/postgresql/concepts/advisory-lock' }
          ]
        }
      ]
    }
  ],
  "/docker/": [library,
    {
      text: 'Docker',
      items: [
        { text: 'ภาพรวม', link: '/docker/' },
        { text: 'Dockerfile และ Compose', link: '/docker/compose' },
        { text: 'คำสั่ง Docker', link: '/docker/commands' },
        { text: 'อ่านหน้าจอ Docker Desktop', link: '/docker/docker-desktop-ui' }
      ]
    }
  ],
  "/inno-setup/": [library,
    {
      text: 'Inno Setup',
      items: [
        { text: 'เส้นทางเรียน', link: '/inno-setup/' },
        tutorial('/inno-setup/')
      ]
    }
  ],
  "/git/": [library,
    {
      text: 'Git',
      items: [
        { text: 'ภาพรวม', link: '/git/' },
        { text: 'ทบทวนเร็ว', link: '/git/memory-aids' },
        { text: 'คำสั่ง Git', link: '/git/commands' },
        {
          text: 'พื้นฐาน Git',
          collapsed: true,
          items: [
            { text: 'แนวคิดทั้งหมด', link: '/git/concepts/' },
            { text: 'Git Repository', link: '/git/concepts/git-repository' },
            { text: '.gitignore', link: '/git/concepts/gitignore' },
            { text: 'Working Tree', link: '/git/concepts/working-tree' },
            { text: 'Staging Area', link: '/git/concepts/staging-area' }
          ]
        },
        {
          text: 'การใช้งานประจำวัน',
          collapsed: true,
          items: [
            { text: 'Commit', link: '/git/concepts/commit' },
            { text: 'วิธีเขียน Commit Message', link: '/git/concepts/commit-message-convention' },
            { text: 'HEAD', link: '/git/concepts/head' },
            { text: 'Branch', link: '/git/concepts/branch' }
          ]
        },
        {
          text: 'การทำงานร่วมกับทีม',
          collapsed: true,
          items: [
            { text: 'Remote', link: '/git/concepts/remote' },
            { text: 'Merge', link: '/git/concepts/merge' },
            { text: 'Merge Conflict', link: '/git/concepts/merge-conflict' },
            { text: 'Cherry-pick', link: '/git/concepts/cherry-pick' }
          ]
        },
        {
          text: 'ย้อนกลับและกู้คืนงาน',
          collapsed: true,
          items: [
            { text: 'ย้อนการแก้ไขด้วย Git', link: '/git/concepts/undo-in-git' },
            { text: 'Reflog', link: '/git/concepts/reflog' },
            { text: 'Stash', link: '/git/concepts/stash' }
          ]
        }
      ]
    }
  ],
  "/claude/": [library,
    {
      text: 'Claude Code',
      items: [ { text: 'ภาพรวม', link: '/claude/' }, { text: 'Skill, Plugin และ MCP', link: '/claude/extensions' } ]
    }
  ],
  "/vitepress/": [library,
    {
      text: 'ดูแลเว็บเอกสาร',
      items: [
        { text: 'คู่มือดูแลเว็บเอกสาร', link: '/vitepress/' },
        { text: 'คำสั่ง VitePress', link: '/vitepress/commands' }
      ]
    }
  ],
  "/": [library, ...projectGuides.map((group, index) => ({ ...group, collapsed: index !== 0 }))],
};

// Keep reference pages out of lesson sequences, including links in the library switcher.
export function pageNavigation(relativePath: string) {
  const route = '/' + relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  const section = '/' + route.split('/')[1] + '/';
  if (!Object.hasOwn(sidebar, section)) return;
  const lessons = tutorials.get(section) ?? [];
  if (route === section || route === '/angular/teach/') {
    return { prev: false, next: lessons[0] ?? false };
  }
  return lessonPager(route, lessons);
}
