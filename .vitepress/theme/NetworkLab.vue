<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const initial = () => ({ published: false, loopback: false });
const state = ref(initial());
const message = computed(() => {
  const { published, loopback } = state.value;
  const host = published
    ? 'เครื่องนิดส่งผ่านพอร์ต 15432 ไปที่พอร์ต 5432 ของฐานได้แล้ว'
    : 'เครื่องนิดยังเข้าฐานทางพอร์ต 15432 ไม่ได้ เพราะ Docker ไม่ได้เปิดทางนี้ไว้';
  const api = loopback
    ? 'API เรียก localhost จึงวนกลับไปหา Container ของตัวเอง ที่นั่นไม่มีฐานรอฟัง ลองกลับไปใช้ db'
    : 'API เรียกชื่อ db ได้โดยตรงในเครือข่ายเดียวกัน แม้ปิดพอร์ตฝั่งเครื่องนิด';
  return host + ' ส่วน ' + api;
});
</script>

<template>
  <LabPanel title="สองทางไปฐานหนังสือ" :message="message" @reset="state = initial()">
    <div class="lab-columns">
      <div class="lab-card">
        <strong class="lab-device">เครื่องนิด</strong>
        <span class="lab-muted">โปรแกรมดูฐานบน Host</span>
        <b class="address">127.0.0.1:15432</b>
        <span class="lab-stamp" :class="{ warn: !state.published }">
          {{ state.published ? 'ถึงฐานผ่าน Docker' : 'ไม่มีพอร์ตส่งต่อ' }}
        </span>
        <button type="button" @click="state.published = !state.published">
          {{ state.published ? 'ปิด' : 'เปิด' }}พอร์ต 15432
        </button>
      </div>
      <div class="lab-card">
        <strong class="lab-device">API ของห้องสมุด</strong>
        <span class="lab-muted">ใน Container ชื่อบริการ api</span>
        <b class="address">{{ state.loopback ? 'localhost' : 'db' }}:5432</b>
        <span class="lab-stamp" :class="{ warn: state.loopback }">
          {{ state.loopback ? 'วนกลับมาที่ API' : 'ถึงฐานใน Compose' }}
        </span>
        <button type="button" @click="state.loopback = !state.loopback">
          {{ state.loopback ? 'กลับไปใช้ db' : 'ลองใช้ localhost' }}
        </button>
      </div>
    </div>
    <div class="target">
      <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></svg>
      <span>ฐานเดียวกัน · PostgreSQL เปิดอยู่ที่ <b>db:5432</b></span>
    </div>
  </LabPanel>
</template>

<style scoped>
.lab-card { display: flex; flex-direction: column; align-items: flex-start; }
.address { margin: 10px 0; font: 600 16px/1.5 var(--vp-font-family-mono); }
.lab-stamp { margin-bottom: 13px; }
.lab-card button { width: 100%; margin-top: auto; }
.target { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 14px; font-size: 15px; }
.target svg { flex: none; color: var(--vp-c-brand-1); }
</style>
