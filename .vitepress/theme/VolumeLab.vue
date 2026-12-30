<script setup lang="ts">
import { ref } from 'vue';
import LabPanel from './LabPanel.vue';

const start = () => ({ api: true, db: true, books: 3, generation: 1,
  message: 'ลองเพิ่มหนังสือในชุดทดสอบ แล้วสร้างฐานข้อมูลชุดทดสอบขึ้นใหม่โดยต่อวอลุ่มเดิม ดูว่าหนังสือยังอยู่ไหม' });
const state = ref(start());

function toggle(service: 'api' | 'db') {
  const s = state.value;
  s[service] = !s[service];
  const name = service === 'api' ? 'API' : 'ฐานข้อมูล';
  const effect = s.api && s.db ? 'เพิ่มหนังสือได้อีกครั้ง' : 'เว็บเพิ่มหนังสือไม่ได้ในตอนนี้';
  s.message = (s[service] ? 'เปิด' : 'หยุด') + name + ' แล้ว ' + effect + ' วอลุ่มทดสอบยังเก็บหนังสือ ' + s.books + ' เล่ม';
}
function add() {
  const s = state.value;
  if (!s.api || !s.db) return;
  s.books++;
  s.message = 'บันทึกผ่าน API ลงฐานทดสอบเท่านั้น ตอนนี้มี ' + s.books + ' เล่ม ส่วนห้องสมุดเดิมยังมี 1,250 เล่ม';
}
function recreate() {
  const s = state.value;
  s.generation++;
  s.db = true;
  s.message = 'เปิดคอนเทนเนอร์ฐานข้อมูลตัวที่ ' + s.generation + ' โดยใช้ PostgreSQL รุ่นเดิมและต่อ library-test_books ที่เดิม จึงอ่านหนังสือได้ครบ ' + s.books + ' เล่ม' + (s.api ? '' : ' ส่วน API ยังหยุดอยู่');
}
</script>

<template>
  <LabPanel title="ห้องสมุดเดียว สองชุดข้อมูล" :message="state.message" @reset="state = start()">
    <div class="lab-columns">
      <div v-for="env in ['เดิม', 'ทดสอบ']" :key="env" class="lab-card">
        <div class="lab-device">
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></svg>
          ระบบ{{ env }}
        </div>
        <div class="lab-line">API <span :class="['lab-stamp', { warn: env === 'ทดสอบ' && !state.api }]">{{ env === 'เดิม' || state.api ? 'ทำงาน' : 'หยุด' }}</span></div>
        <div class="lab-line">PostgreSQL #{{ env === 'เดิม' ? 1 : state.generation }}
          <span :class="['lab-stamp', { warn: env === 'ทดสอบ' && !state.db }]">{{ env === 'เดิม' || state.db ? 'ทำงาน' : 'หยุด' }}</span>
        </div>
        <div class="volume">
          <span class="lab-muted">{{ env === 'เดิม' ? 'library_books' : 'library-test_books' }}</span>
          <b>{{ env === 'เดิม' ? '1,250' : state.books }}</b> เล่ม
        </div>
      </div>
    </div>
    <div class="lab-buttons" role="group" aria-label="ควบคุมระบบทดสอบเท่านั้น">
      <button type="button" class="primary" :disabled="!state.api || !state.db" @click="add">เพิ่มหนังสือทดสอบ 1 เล่ม</button>
      <button type="button" @click="toggle('api')">{{ state.api ? 'หยุด' : 'เปิด' }} API</button>
      <button type="button" @click="toggle('db')">{{ state.db ? 'หยุด' : 'เปิด' }}ฐานข้อมูล</button>
      <button type="button" @click="recreate">สร้างคอนเทนเนอร์ฐานทดสอบใหม่ ใช้วอลุ่มเดิม</button>
    </div>
  </LabPanel>
</template>

<style scoped>
.volume { border-top: 1px dashed var(--lab-line); padding-top: 9px; }
.volume b { font-size: 25px; font-variant-numeric: tabular-nums; }
@container (max-width: 500px) {
  .volume { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
  .volume .lab-muted { margin-right: auto; }
  .volume b { font-size: 19px; }
}
</style>
