<script setup lang="ts">
import { ref, computed } from 'vue';
import LabPanel from './LabPanel.vue';

const options = [
  { name: 'ก่อนย้อน', tip: 'ที่ B นิดเปลี่ยนปุ่มเป็น “ยืนยันการจอง” แล้วบันทึกเรียบร้อย' },
  { name: 'Revert B', tip: 'เพิ่ม C เพื่อหักล้าง B ทีมยังตามประวัติได้ทั้งสามจุด' },
  { name: 'Reset soft', tip: 'ปลายสาขากลับไป A แต่ข้อความใหม่ยังถูกเลือกไว้ พร้อมบันทึกอีกครั้ง' },
  { name: 'Reset mixed', tip: 'ย้ายกลับไป A และถอนการเลือก ข้อความใหม่ยังอยู่ในไฟล์ ต้องเลือกอีกครั้งก่อนบันทึก' },
  { name: 'Reset hard', tip: 'ไฟล์ถูกเขียนทับตาม A ข้อความใหม่หายจากไฟล์บนเครื่อง งานที่ยังไม่บันทึกอาจสูญหายได้' },
];
const choice = ref(0);
const history = computed(() => ['A → B', 'A → B → C'][choice.value] ?? 'A');
const label = (updated: boolean) => updated ? 'ยืนยันการจอง' : 'ตกลง';
</script>

<template>
  <LabPanel title="ย้อนปุ่มจาก B แล้วอะไรยังอยู่" :message="options[choice].tip" @reset="choice = 0">
    <div class="lab-muted">ทุกวิธีเริ่มจาก A → B เหมือนกัน ไม่มีการแตะไฟล์จริง</div>
    <div class="lab-buttons" role="group" aria-label="เลือกวิธีย้อนจาก B">
      <button v-for="(option, i) in options" :key="option.name" type="button"
        :aria-pressed="choice === i" :class="{ primary: choice === i }" @click="choice = i">{{ option.name }}</button>
    </div>
    <div class="lab-card">
      <div class="lab-line"><b>ประวัติบนสาขานี้</b><strong>{{ history }}</strong></div>
      <div class="lab-line"><span>ข้อความที่ปลายสาขา</span><b>{{ label(choice === 0) }}</b></div>
      <div class="lab-line"><span>ชุดเตรียมบันทึก</span><b>{{ label(choice === 0 || choice === 2) }}</b></div>
      <div class="lab-line"><span>ไฟล์บนเครื่อง</span><b>{{ label(choice !== 1 && choice !== 4) }}</b></div>
    </div>
  </LabPanel>
</template>

<style scoped>
.lab-card { margin-top: 14px; padding-block: 6px; }
.lab-line { flex-wrap: wrap; }
.lab-line > :last-child { color: var(--vp-c-brand-1); }
</style>
