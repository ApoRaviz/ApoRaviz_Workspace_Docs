<script setup lang="ts">
import { ref } from 'vue';
import LabPanel from './LabPanel.vue';

const initial = () => ({
  used: [4, 0], minute: 0,
  message: 'สมชายพิมพ์ผิดไปแล้ว 4 ครั้ง ลองส่งคำขอของสมชายอีกสองครั้ง แล้วเทียบกับของเมย์',
});
const state = ref(initial());
function attempt(account: number) {
  const s = state.value;
  const name = account === 0 ? 'สมชาย' : 'เมย์';
  if (s.used[account] >= 5) {
    s.message = name + ' ได้ 429 · ใช้ครบ 5 ครั้งในนาทีนี้แล้ว ระบบยังไม่ได้ตรวจรหัสผ่าน ให้รอรอบถัดไป';
    return;
  }
  const count = ++s.used[account];
  s.message = name + ' ผ่านไปตรวจรหัสครั้งที่ ' + count + ' · เหลืออีก ' + (5 - count) + ' ครั้งในนาทีนี้ ยังไม่ทราบว่ารหัสถูกหรือผิด';
}
function nextMinute() {
  state.value = { used: [0, 0], minute: state.value.minute + 1,
    message: 'เริ่มนาทีใหม่ ทั้งสองบัญชีมีโควตาอีกคนละ 5 ครั้ง ลองส่งคำขออีกครั้งได้' };
}
</script>

<template>
  <LabPanel title="ใครต้องรอเมื่อสมชายใช้ครบ 5 ครั้ง" :message="state.message" @reset="state = initial()">
    <div class="lab-line"><b>นาทีที่ {{ state.minute + 1 }}</b><span class="lab-muted">เครือข่ายเดียวกัน · คนละบัญชี</span></div>
    <div class="lab-columns">
      <div v-for="(name, i) in ['สมชาย','เมย์']" :key="name" class="lab-card">
        <b class="lab-device">{{ name }}</b>
        <div class="quota" aria-hidden="true"><i v-for="n in 5" :key="n" :class="{ used: n <= state.used[i] }"></i></div>
        <span class="lab-stamp" :class="{ warn: state.used[i] === 5 }">ใช้ไป {{ state.used[i] }} จาก 5 ครั้ง</span>
        <div class="lab-buttons">
          <button type="button" :class="{ primary: i === 0 }" @click="attempt(i)">ส่งคำขอของ{{ name }}</button>
        </div>
      </div>
    </div>
    <div class="lab-buttons"><button type="button" @click="nextMinute">ข้ามไปนาทีถัดไป</button></div>
  </LabPanel>
</template>

<style scoped>
.quota { display: flex; gap: 5px; margin: 12px 0; }
.quota i { flex: 1; height: 10px; border: 1px solid var(--lab-line); border-radius: 3px; }
.quota .used { background: var(--vp-c-brand-1); }
</style>
