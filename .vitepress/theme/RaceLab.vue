<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const outcome = ref<'commit' | 'rollback'>('commit');
const step = ref(0);
const done = computed(() => step.value === 4);
const cancelled = computed(() => outcome.value === 'rollback');
const stages = [
  'เริ่มจากหนังสือว่างหนึ่งเล่ม เลือกว่าเมื่อถึงขั้นสุดท้ายสมชายจะยืนยันหรือยกเลิกงานที่เขียนไว้',
  'เครื่อง A และ B อ่านว่าหนังสือว่างตรงกัน ยังไม่มีใครได้สิทธิ์จอง',
  'สมชายเขียนชื่อก่อน ฐานกันแถวไว้ชั่วคราว แต่ยังไม่ยืนยัน จึงยังแจ้งว่าจองสำเร็จไม่ได้',
  'เมย์พยายามเขียนแถวเดียวกัน จึงต้องรอทั้งสองวิธี ความต่างจะเกิดหลังสมชายจบงาน',
];
const message = computed(() => {
  if (!done.value) return stages[step.value];
  return cancelled.value
    ? 'สมชายยกเลิกก่อนยืนยัน แถวกลับมาว่าง เมย์แก้ได้ 1 แถวและยืนยันสำเร็จทั้งสองวิธี'
    : 'ถ้าอาศัยผลอ่านเดิม เมย์เขียนทับสมชาย ทั้งคู่เห็นว่าสำเร็จ แต่ทะเบียนมีชื่อเมย์คนเดียว การตรวจตอนเขียนป้องกันการทับชื่อ สมชายจึงได้จองคนเดียว';
});
const methods = [
  { title: 'เชื่อผลตอนอ่าน', check: false },
  { title: 'ตรวจซ้ำตอนเขียน', check: true },
];
const first = computed(() => done.value
  ? cancelled.value ? 'ยกเลิก' : 'จองสำเร็จ'
  : ['ยังไม่เปิด', 'เห็นว่าว่าง', 'รอยืนยัน', 'รอยืนยัน'][step.value]);
function second(check: boolean) {
  if (!done.value) return ['ยังไม่เปิด', 'เห็นว่าว่าง', 'เห็นว่าว่าง', 'รอแถว'][step.value];
  return check && !cancelled.value ? 'จองไม่ได้' : 'จองสำเร็จ';
}
function reset() { step.value = 0; outcome.value = 'commit'; }
</script>

<template>
  <LabPanel title="สวนในขวดแก้ว · เหลือ 1 เล่ม" :message="message" @reset="reset">
    <label class="choice">ผลของคำขอแรก
      <select v-model="outcome" @change="step = 0">
        <option value="commit">สมชายยืนยัน</option>
        <option value="rollback">สมชายยกเลิกก่อนยืนยัน</option>
      </select>
    </label>
    <div class="lab-columns">
      <div v-for="{ check, title } in methods" :key="title" class="lab-card">
        <strong>{{ title }}</strong>
        <div class="lab-line"><span>A · สมชาย</span><span>{{ first }}</span></div>
        <div class="lab-line"><span>B · เมย์</span><span>{{ second(check) }}</span></div>
        <div class="lab-stamp" :class="{ neutral: !done, warn: done && !cancelled && !check }">
          {{ !done ? 'ยังไม่มีผู้จองที่ยืนยันแล้ว'
            : check && !cancelled ? 'ผู้จอง · สมชาย'
            : cancelled ? 'ผู้จอง · เมย์' : 'เมย์ทับชื่อสมชาย' }}
        </div>
      </div>
    </div>
    <div class="lab-buttons">
      <button type="button" class="primary" @click="step = done ? 0 : step + 1">
        {{ done ? 'ลองอีกครั้ง' : 'ไปขั้น ' + (step + 1) + ' จาก 4' }}
      </button>
      <button type="button" :disabled="done" @click="step = 4">ดูผลทันที</button>
    </div>
  </LabPanel>
</template>

<style scoped>
.choice { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.choice select { flex: 1 1 auto; min-width: 0; }
.lab-line { flex-wrap: wrap; gap: 4px; }
.lab-stamp { margin-top: 4px; }
</style>
