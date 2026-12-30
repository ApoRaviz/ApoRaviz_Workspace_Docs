<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const scenario = ref<'ok' | 'error' | 'invalid' | 'empty'>('ok');
const step = ref(0);
const retried = ref(false);
const actions = ['รายการยืมของฉัน', 'ตรวจบัญชี', 'อ่านรายการ', 'ส่งคำตอบ'];
const done = computed(() => step.value === actions.length);
const outcome = computed(() => retried.value ? 'ok' : scenario.value);
const failed = computed(() => outcome.value === 'error' || outcome.value === 'invalid');
const screen = computed(() => {
  if (!step.value) return 'กดเพื่อดูรายการยืม';
  if (!done.value) return 'กำลังโหลด';
  if (failed.value) return 'โหลดไม่สำเร็จ กรุณาลองอีกครั้ง';
  return outcome.value === 'empty' ? 'ไม่มีรายการยืม' : 'สวนในขวดแก้ว';
});
const response = {
  ok: '200 · items มีหนังสือ 1 เล่ม',
  empty: '200 · items ว่าง',
  invalid: '200 · ได้ books แทน items',
  error: '500 · อ่านข้อมูลไม่สำเร็จ',
};
const message = computed(() => {
  if (!step.value) return outcome.value === 'empty'
    ? 'สมมติว่าสมชายคืนครบแล้ว กดดูรายการเพื่อเทียบกับกรณีที่ระบบอ่านข้อมูลไม่ได้'
    : 'สมชายยังยืม “สวนในขวดแก้ว” กดดูรายการแล้วตามคำขอทีละขั้น';
  if (step.value === 1) return (retried.value ? 'ส่งคำขอใหม่หลังระบบแก้ปัญหาแล้ว' : 'Angular ส่งคำขออ่านรายการแล้ว') + ' ระหว่างรอ หน้าจอป้องกันการกดปุ่มเดิมซ้ำ';
  if (step.value === 2) return 'API ตรวจบัญชีและสิทธิ์ผ่านแล้ว จะขอข้อมูลของสมชายเท่านั้น';
  if (step.value === 3) {
    if (outcome.value === 'error') return 'เกิดปัญหาขณะอ่านข้อมูล API เตรียมตอบว่าทำงานไม่สำเร็จ';
    if (outcome.value === 'empty') return 'อ่านสำเร็จ ไม่พบเล่มที่ยังไม่ได้คืน จึงเตรียมส่งรายการว่าง';
    return 'พบหนังสือที่สมชายยังไม่ได้คืน 1 เล่ม ขั้นต่อไปหน้าเว็บจะตรวจคำตอบก่อนแสดงผล';
  }
  if (outcome.value === 'error') return 'รหัส 500 บอกว่าเซิร์ฟเวอร์ทำงานไม่สำเร็จ ยังสรุปไม่ได้ว่าคืนครบหรือยัง ลองอีกครั้งหลังระบบกลับมาปกติ';
  if (outcome.value === 'invalid') return 'แม้ได้ 200 แต่ขาดช่อง items หน้าเว็บจึงแจ้งข้อผิดพลาด ลองอีกครั้งหลังทีมแก้รูปแบบข้อมูล';
  if (outcome.value === 'empty') return 'คำตอบถูกต้องและรายการว่าง จึงแสดงว่าไม่มีรายการยืม';
  return (retried.value ? 'ลองใหม่สำเร็จ ข้อความผิดพลาดหายไป' : 'หน้าเว็บได้รับคำตอบถูกต้อง') + ' สมชายเห็นชื่อหนังสือของตนเองเท่านั้น';
});
function restart() { step.value = 0; retried.value = false; }
function advance() {
  if (!done.value) { step.value++; return; }
  if (!failed.value) { restart(); return; }
  retried.value = true;
  step.value = 1;
}
</script>

<template>
  <LabPanel title="สมชายเปิดรายการยืม" :message="message" @reset="scenario = 'ok'; restart()">
    <label class="choice">เหตุการณ์ครั้งแรก
      <select v-model="scenario" @change="restart">
        <option value="ok">ยืมอยู่หนึ่งเล่ม</option>
        <option value="empty">คืนครบแล้ว</option>
        <option value="error">เซิร์ฟเวอร์ขัดข้อง · 500</option>
        <option value="invalid">ส่งข้อมูลผิดรูปแบบ · 200</option>
      </select>
    </label>
    <div class="lab-card">
      <div class="lab-line">
        <strong>หน้าจอของสมชาย</strong>
        <span class="lab-stamp" :class="{ warn: done && failed, neutral: !done }">{{ screen }}</span>
      </div>
      <div class="lab-line"><span>คำขอที่ส่ง</span><strong>{{ step ? 'GET /me/loans' : 'ยังไม่ส่ง' }}</strong></div>
      <div class="lab-line"><span>เจ้าของรายการ</span><strong>{{ step >= 2 ? 'สมชาย' : 'รอตรวจบัญชี' }}</strong></div>
      <div class="lab-line">
        <span>คำตอบจาก API</span>
        <strong>{{ done ? response[outcome] : step ? 'รอคำตอบ' : '—' }}</strong>
      </div>
    </div>
    <div class="lab-buttons">
      <button type="button" class="primary" @click="advance">
        {{ done ? failed ? 'ลองอีกครั้ง' : 'ดูตั้งแต่ต้น' : actions[step] }}
      </button>
    </div>
  </LabPanel>
</template>

<style scoped>
.choice { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.choice select { flex: auto; min-width: 0; }
.lab-card { padding-block: 6px; }
.lab-line { flex-wrap: wrap; gap: 5px 12px; }
</style>
