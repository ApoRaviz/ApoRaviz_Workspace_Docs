<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const steps = [
  'ตรวจรหัสเดิมของสมชาย',
  'เขียนค่าตรวจรหัสใหม่',
  'ยกเลิก Session เดิมของ A และ B',
  'สร้าง Session ใหม่ให้ A',
  'ยืนยันทั้งชุด (COMMIT)',
  'โหลดรายการหนังสือหลังยืนยัน',
];
const choices = ['ตรวจรหัส', 'เขียนรหัส', 'ถอนรอบเดิม', 'สร้างรอบใหม่', 'ยืนยัน', 'โหลดรายการ'];
const failure = ref(4);
const cursor = ref(0);
const failed = computed(() => failure.value !== 0 && cursor.value === failure.value);
const done = computed(() => failed.value || cursor.value === steps.length);
const committed = computed(() => cursor.value >= 5 && !(failed.value && failure.value === 5));
const state = computed(() => {
  if (cursor.value === 0) return 'ก่อนเริ่ม';
  if (committed.value) return 'ยืนยันแล้ว';
  if (failed.value) return failure.value === 1 ? 'ไม่เริ่มเขียน' : 'ย้อนทั้งชุด';
  return 'ยังไม่ยืนยัน';
});
const message = computed(() => {
  if (!cursor.value) return 'เลือกว่าให้ขั้นไหนผิดพลาด แล้วกดทีละขั้นหรือดูผลทันที แต่ละครั้งเริ่มจากสมชายใช้รหัสเดิมและเข้าสู่ระบบไว้ทั้งสองเครื่อง';
  if (failed.value) {
    if (cursor.value === 1) return 'รหัสเดิมไม่ผ่าน จึงหยุดก่อนเปลี่ยนข้อมูล';
    if (cursor.value === 6) return '503 · โหลดรายการไม่ได้ แต่เปลี่ยนรหัสสำเร็จแล้วตั้งแต่ขั้น 5 การอ่านหลังยืนยันอยู่นอกชุดงาน จึงไม่ย้อนรหัสกลับ';
    return 'ROLLBACK · ขั้น ' + cursor.value + ' ไม่สำเร็จก่อนยืนยัน ฐานข้อมูลยกเลิกงานเขียนในชุดนี้ทั้งหมด รหัสเดิมและ Session เดิมยังใช้ได้';
  }
  if (cursor.value === 5) return 'COMMIT สำเร็จ ฐานข้อมูลเปลี่ยนรหัสและ Session พร้อมกันแล้ว ขั้นถัดไปเป็นการอ่านข้อมูลแยกต่างหาก';
  if (cursor.value === 6) return 'สำเร็จครบ สมชายใช้รหัสใหม่ได้ A ได้ Session ใหม่ ส่วน B ต้องเข้าสู่ระบบอีกครั้ง';
  return 'ผ่านขั้น ' + cursor.value + ' แล้ว การเปลี่ยนแปลงยังไม่ถูกยืนยัน คนอื่นจึงยังไม่เห็นผลชุดใหม่';
});
function result(index: number) {
  if (index > cursor.value) return 'รอ';
  if (failed.value && index === cursor.value) return 'ไม่สำเร็จ';
  if (failed.value && cursor.value < 6 && index > 1) return 'ย้อนแล้ว';
  if (!committed.value && index > 1) return 'รอยืนยัน';
  return 'ผ่าน';
}
function reset() { cursor.value = 0; failure.value = 4; }
</script>

<template>
  <LabPanel title="เปลี่ยนรหัสผ่านทีละขั้น" :message="message" @reset="reset">
    <label class="failure">เลือกเหตุการณ์
      <select v-model.number="failure" @change="cursor = 0">
        <option :value="0">ทุกขั้นสำเร็จ</option>
        <option v-for="(step, i) in choices" :key="step" :value="i + 1">พลาดขั้น {{ i + 1 }} · {{ step }}</option>
      </select>
    </label>
    <div class="lab-card">
      <div v-for="(step, i) of steps" :key="step" class="lab-line" :class="{ current: cursor === i + 1 }">
        <div>{{ i + 1 }}. {{ step }}</div>
        <span class="lab-stamp" :class="{ neutral: i >= cursor, warn: failed && i + 1 === cursor }">{{ result(i + 1) }}</span>
      </div>
    </div>
    <div class="tx-summary">
      <b>ผลในฐานข้อมูล</b> · {{ state }}<br>
      {{ committed ? 'รหัสใหม่ · A ได้ Session ใหม่ · B ต้องเข้าใหม่' : 'รหัสเดิม · A และ B ยังใช้ Session เดิม' }}
    </div>
    <div class="lab-buttons">
      <button type="button" class="primary" @click="cursor = done ? 0 : cursor + 1">{{ done ? 'ลองอีกครั้ง' : 'ไปขั้น ' + (cursor + 1) }}</button>
      <button type="button" :disabled="done" @click="cursor = failure || steps.length">ดูผลทันที</button>
    </div>
  </LabPanel>
</template>

<style scoped>
.failure { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; margin-bottom: 13px; }
.failure select { min-width: 0; flex: auto; }
.current { font-weight: 650; }
.lab-card { padding-block: 6px; }
.lab-stamp { flex: none; }
.tx-summary { margin-top: 12px; font-size: 15px; }
</style>
