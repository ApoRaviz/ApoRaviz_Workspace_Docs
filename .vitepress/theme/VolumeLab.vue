<script setup lang="ts">
import { ref } from 'vue';
import LabPanel from './LabPanel.vue';
import LabPortrait from './LabPortrait.vue';
import LabScene from './LabScene.vue';
import LabChange from './LabChange.vue';

const volumes = [
  { title: 'ระบบเดิม', name: 'library_books', test: false },
  { title: 'ระบบทดสอบ', name: 'library-test_books', test: true },
];
type Change = { type: 'book' | 'service'; from: string; to: string };
const start = () => ({
  api: true, db: true, books: 3, generation: 1, change: null as Change | null,
  message: 'ลองเพิ่มหนังสือ 1 เล่ม แล้วสร้างคอนเทนเนอร์ใหม่โดยใช้วอลุ่มเดิม ดูว่าหนังสือที่นิดเพิ่มยังอยู่ไหม',
});
const state = ref(start());

function toggle(service: 'api' | 'db') {
  const s = state.value;
  const name = service === 'api' ? 'API' : 'ฐานข้อมูล';
  const running = name + ' ทำงาน';
  const stopped = name + ' หยุด';
  s[service] = !s[service];
  s.change = { type: 'service', from: s[service] ? stopped : running, to: s[service] ? running : stopped };
  const effect = s.api && s.db ? 'เพิ่มหนังสือได้อีกครั้ง' : 'เว็บเพิ่มหนังสือไม่ได้ในตอนนี้';
  s.message = effect + ' วอลุ่มทดสอบยังเก็บหนังสือ ' + s.books + ' เล่ม';
}
function add() {
  const s = state.value;
  if (!s.api || !s.db) return;
  const previous = s.books++;
  s.change = { type: 'book', from: previous + ' เล่ม', to: s.books + ' เล่ม' };
  s.message = 'หนังสือใหม่อยู่ใน library-test_books เท่านั้น ส่วนห้องสมุดเดิมยังมี 1,250 เล่ม';
}
function recreate() {
  const s = state.value;
  const previous = s.generation++;
  s.db = true;
  s.change = { type: 'service', from: 'PostgreSQL #' + previous, to: 'PostgreSQL #' + s.generation };
  s.message = 'คอนเทนเนอร์ใหม่ใช้ PostgreSQL รุ่นเดิมและต่อ library-test_books ที่เดิม จึงอ่านหนังสือได้ครบ ' + s.books + ' เล่ม' + (s.api ? '' : ' ส่วน API ยังหยุดอยู่');
}
</script>

<template>
  <LabPanel title="นิด · ห้องสมุดเดียว สองชุดข้อมูล" :message="state.message" @reset="state = start()">
    <template #portrait><LabPortrait person="nid" /></template>
    <div class="lab-columns">
      <div v-for="env in volumes" :key="env.name" class="lab-card">
        <div class="lab-device">
          {{ env.title }} <strong>{{ env.test ? state.books : '1,250' }} เล่ม</strong>
        </div>
        <LabScene :alternate="env.test">
          <!-- PostgreSQL and its own storage stay wired together even when the process stops. -->
          <g transform="translate(67 54)">
            <g v-for="y in [7, -13, -33]" :key="y" :transform="'translate(0 ' + y + ')'">
              <path d="M-34 0v21a34 10 0 0 0 68 0V0Z" fill="var(--purple)"/>
              <path d="M19 4v25q15-3 14-9V0Z" stroke="none" fill="var(--violet)"/>
              <ellipse rx="34" ry="10" fill="var(--cream)"/>
              <path d="M-25 14l10 2" stroke="var(--cream)" stroke-width="3.5"/>
            </g>
            <g transform="translate(25 25)">
              <circle r="14" :fill="env.test && !state.db ? 'var(--rose)' : 'var(--mint)'"/>
              <path v-if="env.test && !state.db" d="M-3-5V5m6-10V5" stroke-width="3.5"/>
              <path v-else d="m-6 0 4 5 9-10" stroke-width="3.5"/>
            </g>
          </g>
          <path d="m174 53 9-19h62l7 19v28h-78Z" fill="var(--violet)"/>
          <g transform="translate(183 14)">
            <rect x="0" y="9" width="15" height="47" rx="3" fill="var(--rose)"/>
            <rect x="15" y="1" width="15" height="55" rx="3" fill="#ffcb64"/>
            <path d="M1 18h13m3-7h11M1 22h13"/>
            <g :transform="env.test && state.books === 3 ? 'rotate(15 31 52)' : ''">
              <rect x="30" y="6" width="15" height="48" rx="3" fill="var(--mint)"/>
              <path d="M32 14h11"/>
            </g>
            <g v-if="!env.test || state.books > 3">
              <rect x="45" width="14" height="53" rx="3" fill="var(--purple)"/>
              <path d="M47 9h10m-10 5h10"/>
            </g>
          </g>
          <path d="M174 53h78v31a6 6 0 0 1-6 6h-66a6 6 0 0 1-6-6Z" fill="#f8b760"/>
          <rect x="169" y="50" width="88" height="10" rx="3" fill="#ffe0a1"/>
          <rect x="195" y="67" width="36" height="15" rx="3" fill="var(--cream)"/>
          <path d="M204 74h18"/>
          <g v-if="!env.test || state.books > 4">
            <circle cx="244" cy="22" r="11" fill="var(--cream)"/>
            <path d="M239 22h10m-5-5v10"/>
          </g>
          <template #labels>
            <div>
              PostgreSQL #{{ env.test ? state.generation : 1 }}
              <div><span :class="['lab-stamp', { warn: env.test && !state.db }]">{{ env.test && !state.db ? 'หยุด' : 'ทำงาน' }}</span></div>
            </div>
            <div>Volume<span class="lab-muted">{{ env.name }}</span></div>
          </template>
        </LabScene>
        <div class="lab-line">API <span :class="['lab-stamp', { warn: env.test && !state.api }]">{{ env.test && !state.api ? 'หยุด' : 'ทำงาน' }}</span></div>
      </div>
    </div>
    <div class="lab-buttons" role="group" aria-label="ควบคุมระบบทดสอบเท่านั้น">
      <button type="button" class="primary" :disabled="!state.api || !state.db" @click="add">เพิ่มหนังสือทดสอบ 1 เล่ม</button>
      <button type="button" @click="toggle('api')">{{ state.api ? 'หยุด' : 'เปิด' }} API</button>
      <button type="button" @click="toggle('db')">{{ state.db ? 'หยุด' : 'เปิด' }}ฐานข้อมูล</button>
      <button type="button" @click="recreate">สร้างคอนเทนเนอร์ฐานทดสอบใหม่ ใช้วอลุ่มเดิม</button>
    </div>
    <template #change><LabChange v-if="state.change" v-bind="state.change" /></template>
  </LabPanel>
</template>

<style scoped>
.lab-device { justify-content: space-between; flex-wrap: wrap; gap: 4px; }
.lab-device strong { color: var(--vp-c-brand-1); font-variant-numeric: tabular-nums; }
.lab-line { margin-top: 12px; border-top: 1px dashed var(--lab-line); padding-bottom: 0; }
</style>
