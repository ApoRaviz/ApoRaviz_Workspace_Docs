<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const actions = ['สร้างสาขาทดลอง', 'แก้ข้อความในไฟล์', 'เลือกและ Commit', 'กลับไปที่ main', 'รวมงานเข้า main'];
const messages = [
  'นิดเปิดไฟล์ปุ่มจาก main ที่จุด A สร้างสาขาเพื่อให้ทีมดูข้อความใหม่ก่อนรวมงาน',
  'สร้างและสลับมาที่ feature/button-label แล้ว ทั้งสองชื่อยังชี้จุด A จึงเห็นปุ่มเหมือนเดิม',
  'ไฟล์ในเครื่องเปลี่ยนเป็น “ยืนยันการจอง” แต่ยังไม่มีจุดบันทึกใหม่ ทั้งสองสาขายังชี้ A',
  'นิดเลือกไฟล์และบันทึกแล้ว สาขาทดลองเลื่อนไป B ส่วน main ยังชี้ A',
  'สลับกลับมาที่ main จึงเห็น “ตกลง” อีกครั้ง งานที่บันทึกไว้ใน B ยังอยู่ในสาขาทดลอง',
  'รวมงานแล้ว main เลื่อนจาก A ไป B ได้เลยเพราะไม่มีงานใหม่บน main วิธีนี้เรียกว่า Fast-forward จึงไม่มีจุด C และยังไม่ได้เผยแพร่เว็บ',
];
const step = ref(0);
const onTrial = computed(() => step.value >= 1 && step.value <= 3);
const merged = computed(() => step.value === actions.length);
const button = computed(() => (step.value === 2 || step.value === 3 || merged.value)
  ? 'ยืนยันการจอง' : 'ตกลง');
</script>

<template>
  <LabPanel title="นิดเปลี่ยนปุ่มจองห้อง" :message="messages[step]" @reset="step = 0">
    <div class="lab-card">
      <div class="lab-line">
        <strong>main</strong>
        <span v-if="!onTrial" class="lab-stamp">ใช้อยู่</span>
        <span class="point">{{ merged ? 'B' : 'A' }}</span>
      </div>
      <div class="lab-line">
        <strong>feature/button-label</strong>
        <span v-if="onTrial" class="lab-stamp">ใช้อยู่</span>
        <span v-if="step" class="point">{{ step >= 3 ? 'B' : 'A' }}</span>
        <span v-else class="lab-muted">ยังไม่สร้าง</span>
      </div>
      <div class="lab-line">
        <span>ข้อความในไฟล์</span>
        <strong>{{ button }}</strong>
        <span v-if="step === 2" class="lab-stamp warn">ยังไม่บันทึกใน Git</span>
      </div>
    </div>
    <div class="history">
      <span class="lab-muted">ประวัติที่บันทึกแล้ว</span>
      <span><b>A</b> · ตกลง</span>
      <span v-if="step >= 3"> → <b>B</b> · ยืนยันการจอง</span>
    </div>
    <div class="lab-buttons">
      <button type="button" :disabled="step === 0" @click="step--">ดูขั้นก่อนหน้า</button>
      <button type="button" class="primary" @click="step = merged ? 0 : step + 1">
        {{ merged ? 'ลองอีกครั้ง' : actions[step] }}
      </button>
    </div>
  </LabPanel>
</template>

<style scoped>
.lab-card { padding-block: 6px; }
.lab-line { flex-wrap: wrap; gap: 5px 9px; }
.lab-line strong:first-child { flex: 1 1 10rem; }
.point {
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  width: 2em;
  height: 2em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 700;
}
.history { margin-top: 12px; }
.history b { color: var(--vp-c-brand-1); }
</style>
