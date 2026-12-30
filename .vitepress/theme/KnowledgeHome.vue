<script setup lang="ts">
import { computed, ref } from 'vue';
import TopicArt from './TopicArt.vue';
import { collections, labs } from '../home-entries.mts';
import { useData, withBase } from 'vitepress';
import type { TopicGroup } from '../topic-groups.mts';

const { theme } = useData<{ topicGroups: TopicGroup[] }>();

const categories = [
  { kind: 'git', title: 'Git' }, { kind: 'web', title: 'Backend' }, { kind: 'data', title: 'PostgreSQL' },
] as const;
const active = ref(0);

function openSearch() {
  document.querySelector<HTMLButtonElement>('.VPNavBarSearch .DocSearch-Button')?.click();
}
const cardDetails: Record<string, { title: string; description: string; mark: string }> = {
  Frontend: { title: 'จากหน้าจอ สู่การโต้ตอบ', description: 'Component, state และ styling ที่ประกอบเป็นแอป', mark: '</>' },
  Backend: { title: 'เข้าใจระบบเบื้องหลัง', description: 'Request, API และ logic ที่ทำให้ข้อมูลเดินทาง', mark: '{ }' },
  Database: { title: 'ออกแบบข้อมูลให้มั่นใจ', description: 'ความสัมพันธ์ ความถูกต้อง และการเข้าถึงข้อมูล', mark: '[ ]' },
  เครื่องมือพัฒนา: { title: 'ทำงานอย่างเป็นระบบ', description: 'เก็บประวัติ รันบริการ และสร้างตัวติดตั้ง', mark: '>_' },
};
const topics = computed(() => theme.value.topicGroups.map((group, index) => ({
  ...group,
  ...cardDetails[group.name],
  number: String(index + 1).padStart(2, '0'),
})));
const recall = [
  { name: 'Angular', href: '/angular/memory-aids' },
  { name: 'Backend', href: '/backend/memory-aids' },
  { name: 'PostgreSQL', href: '/postgresql/memory-aids' },
  { name: 'Git', href: '/git/memory-aids' },
];
</script>

<template>
  <div class="knowledge-home">
    <section class="library-hero" aria-labelledby="library-title">
      <div class="hero-copy">
        <p class="eyebrow"><span aria-hidden="true"></span> คลังความรู้ภาษาไทย</p>
        <h1 id="library-title">วันนี้อยากเข้าใจ<span>เรื่องอะไร?</span></h1>
        <p class="hero-description">เริ่มจากงานที่ทำ ปัญหาที่เจอ หรือเหตุผลที่อยากรู้</p>
        <button class="library-search" type="button" aria-label="ค้นหาบทเรียน คำสั่ง หรือปัญหาที่พบ" aria-haspopup="dialog" @click="openSearch">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
          ค้นหาบทเรียน คำสั่ง หรือปัญหาที่พบ
          <kbd>Ctrl K</kbd>
        </button>
        <nav class="hero-links" aria-label="หัวข้อแนะนำ">
          <a class="lab-shortcut" href="#labs">กดทดลอง ↓</a>
          <a :href="withBase('/git/')">Git</a>
          <a :href="withBase('/angular/')">Angular</a>
          <a :href="withBase('/aspnet-core/')">ASP.NET Core</a>
          <a :href="withBase('/docker/')">Docker</a>
          <a :href="withBase('/postgresql/')">PostgreSQL</a>
        </nav>
      </div>
      <img class="library-art" alt="" :src="withBase('/workdocs-library.svg')" width="560" height="378" fetchpriority="high" />
    </section>

    <section id="start-title" class="picks" aria-label="เลือกบทอ่านตามสถานการณ์">
      <div class="pick-nav">
        <div class="pick-switch" role="group" aria-label="เลือกสิ่งที่สนใจ">
          <button v-for="(group, i) of collections" :key="group.title" :aria-pressed="active === i"
            :aria-controls="'collection-' + i" type="button" @click="active = i">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="group.icon"/></svg>
            {{ group.title }}
          </button>
        </div>
        <a class="text-link" :href="withBase('/topics')">ดูทุกหมวดความรู้ <span aria-hidden="true">→</span></a>
      </div>
      <div v-for="(group, i) of collections" v-show="active === i" :id="'collection-' + i"
        :key="group.title" class="pick-grid" :aria-label="group.title" role="group">
        <a v-for="(article, j) of group.articles" :key="article.path" class="pick" :href="withBase(article.path)">
          <TopicArt :kind="categories[j].kind" />
          <div class="pick-info">
            <div class="pick-tag">{{ categories[j].title }} <span aria-hidden="true">↗</span></div>
            <h2>{{ article.title }}</h2>
            <p>{{ article.detail }}</p>
          </div>
        </a>
      </div>
    </section>

    <section id="labs" class="topic-section" aria-labelledby="labs-title">
      <div class="section-heading">
        <div><p class="eyebrow">ตัวอย่างจำลอง</p><h2 id="labs-title">กดทดลองแล้วดูว่าเกิดอะไรขึ้น</h2></div>
        <a class="text-link" :href="withBase('/reading-guide#labs')">ดูทั้ง 12 ตัวอย่าง <span aria-hidden="true">→</span></a>
      </div>
      <div class="lab-entries">
        <a v-for="lab of labs" :key="lab.path" :href="withBase(lab.path)">
          <svg width="48" height="48" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="lab.icon" /></svg>
          <div><h3>{{ lab.title }}</h3><p>{{ lab.detail }}</p></div>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <section class="topic-section" aria-labelledby="topic-title">
      <div class="section-heading">
        <div><p class="eyebrow">หมวดความรู้</p><h2 id="topic-title">เลือกเรื่องที่กำลังสนใจ</h2></div>
        <a class="text-link" :href="withBase('/topics')">ดูทุกหมวดความรู้ <span aria-hidden="true">↗</span></a>
      </div>
      <div class="topic-grid">
        <article v-for="topic in topics" :key="topic.name" class="topic-card">
          <div class="topic-card-top"><span class="topic-mark" aria-hidden="true">{{ topic.mark ?? '↗' }}</span><span class="topic-number">{{ topic.number }}</span></div>
          <p class="topic-name">{{ topic.name }}</p>
          <h3 v-if="topic.title">{{ topic.title }}</h3>
          <p v-if="topic.description" class="topic-description">{{ topic.description }}</p>
          <div class="topic-links">
            <a v-for="link in topic.links" :key="link.href" :href="withBase(link.href)">{{ link.name }} <span aria-hidden="true">↗</span></a>
            <a v-if="topic.name === 'Database'" :href="withBase('/postgresql/teach/orm-and-database-access')">ORM <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </section>

    <section class="recall-strip" aria-labelledby="recall-title">
      <div><p class="eyebrow">ทบทวนเร็ว</p><h2 id="recall-title">เคยเรียนแล้ว แค่อยากทบทวน</h2><p>ภาพจำสั้น ๆ พร้อมลิงก์กลับไปอ่านคำอธิบายเต็ม</p></div>
      <div class="recall-links"><a v-for="item in recall" :key="item.href" :href="withBase(item.href)">{{ item.name }} <span aria-hidden="true">→</span></a></div>
    </section>

    <nav class="tool-row" aria-label="ทางลัด">
      <a :href="withBase('/reading-guide')">เริ่มเรียน <span aria-hidden="true">→</span></a>
      <a :href="withBase('/commands')">รวมคำสั่ง <span aria-hidden="true">→</span></a>
      <a :href="withBase('/project-start-here')">อ่านก่อนเริ่มงาน <span aria-hidden="true">→</span></a>
    </nav>
    <section class="library-resources" aria-label="เครื่องมือและกติกาเพิ่มเติม">
      <a :href="withBase('/claude/')"><span class="eyebrow">เครื่องมือ AI</span><strong>ใช้ Claude Code ให้คล่อง <span aria-hidden="true">↗</span></strong><span>คำสั่ง · Skill · Plugin · MCP</span></a>
      <a :href="withBase('/vitepress/')"><span class="eyebrow">การเขียนเอกสาร</span><strong>คู่มือดูแลเว็บเอกสาร <span aria-hidden="true">↗</span></strong><span>เขียนบทความและรันเว็บด้วย VitePress</span></a>
      <a :href="withBase('/workspace-rules')"><span class="eyebrow">กฎและมาตรฐาน</span><strong>กฎกลางของ ApoRaviz <span aria-hidden="true">↗</span></strong><span>ขอบเขตโปรเจกต์และแหล่งอ้างอิงกลาง</span></a>
    </section>
    <footer class="library-footer"><span>APORAVIZ WORKDOCS</span><p>เรียนรู้จากงานจริง เก็บไว้ใช้ในงานถัดไป</p><a :href="withBase('/reading-guide')">เริ่มเรียน <span aria-hidden="true">↑</span></a></footer>
  </div>
</template>

<style scoped>
.hero-links .lab-shortcut { color: var(--vp-c-brand-1); font-size: 14px; font-weight: 650; }
.hero-links a { display: inline-flex; align-items: center; min-height: 44px; }
@media (max-width: 460px) {
  .hero-links { display: grid; grid-template-columns: repeat(3, auto); gap: 0 8px; justify-content: space-between; }
  .hero-links a { font-size: 14px; }
}
#labs { scroll-margin-top: 75px; }
.lab-entries { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 42px; }
.lab-entries a { display: flex; align-items: center; gap: 18px; padding: 21px; border: 1px solid var(--vp-c-divider); border-radius: 14px; background: var(--vp-c-bg-elv); }
.lab-entries a:hover { border-color: var(--vp-c-brand-1); }
.lab-entries h3 { font-size: 18px; font-weight: 650; line-height: 1.55; }
.lab-entries p { margin-top: 4px; font-size: 15px; color: var(--vp-c-text-2); }
.lab-entries svg { flex: none; padding: 11px; border-radius: 12px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.lab-entries span { margin-left: auto; color: var(--vp-c-brand-1); font-size: 20px; }
@media (max-width: 760px) {
  .lab-entries { grid-template-columns: minmax(0,1fr); }
  .lab-entries a { padding: 14px; gap: 12px; }
  .lab-entries h3 { font-size: 17px; }
}
</style>
