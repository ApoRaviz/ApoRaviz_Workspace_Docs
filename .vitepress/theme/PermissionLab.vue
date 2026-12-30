<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const initial = () => ({ active: true, role: 'member', branch: 'north' });
const state = ref(initial());
const result = computed(() => {
  const { active, role, branch } = state.value;
  if (!active) return { code: 401, reason: 'รอบการเข้าใช้หมดอายุ ระบบยืนยันบัญชีไม่ได้ จึงหยุดก่อนตรวจสิทธิ์และขอให้เข้าสู่ระบบใหม่' };
  if (role !== 'librarian') return { code: 403, reason: 'สมชายเป็นสมาชิก ดูรายการยืมของตัวเองได้ แต่เปิดรายงานประจำสาขาไม่ได้ การเข้าสู่ระบบซ้ำไม่ได้เปลี่ยนสิทธิ์นี้' };
  if (branch !== 'north') return { code: 403, reason: 'สมชายรับผิดชอบเฉพาะสาขาเหนือ จึงเปิดรายงานสาขาใต้ไม่ได้ แม้มีบทบาทบรรณารักษ์' };
  return { code: 200, reason: 'สมชายมีหน้าที่ดูรายงานและได้รับมอบหมายสาขาเหนือ ตรงกับรายงานที่ขอ ระบบจึงส่งข้อมูลกลับมา' };
});
</script>

<template>
  <LabPanel title="สมชายขอดูรายงานการยืม" :message="result.code + ' · ' + result.reason" @reset="state = initial()">
    <div class="lab-columns">
      <label>
        บทบาทที่ห้องสมุดกำหนด
        <select v-model="state.role">
          <option value="member">สมาชิก</option>
          <option value="librarian">บรรณารักษ์สาขาเหนือ</option>
        </select>
      </label>
      <label>
        รายงานที่ขอดู
        <select v-model="state.branch">
          <option value="north">สาขาเหนือ</option>
          <option value="south">สาขาใต้</option>
        </select>
      </label>
    </div>
    <div class="lab-card">
      <div class="lab-line">
        <strong>1. ยืนยันตัวตน</strong>
        <span class="lab-stamp" :class="{ warn: !state.active }">{{ state.active ? 'สมชาย' : 'หมดอายุ' }}</span>
      </div>
      <div class="lab-line">
        <strong>2. ตรวจสิทธิ์</strong>
        <span class="lab-stamp" :class="{ warn: result.code === 403, neutral: !state.active }">
          {{ !state.active ? 'ยังไม่ตรวจ' : result.code === 200 ? 'อนุญาต' : 'ปฏิเสธ' }}
        </span>
      </div>
      <div class="lab-line">
        <strong>3. ผลตอบกลับ</strong>
        <span>{{ result.code === 200 ? 'สาขาเหนือ · 12 รายการ' : 'ไม่ส่งรายงาน' }}</span>
      </div>
    </div>
    <div class="lab-buttons">
      <button type="button" @click="state.active = !state.active">
        {{ state.active ? 'จำลอง Session หมดอายุ' : 'เข้าสู่ระบบอีกครั้ง' }}
      </button>
    </div>
  </LabPanel>
</template>

<style scoped>
label { font-size: 15px; font-weight: 600; }
select { display: block; width: 100%; margin-top: 5px; }
.lab-card { margin-top: 14px; }
.lab-line { flex-wrap: wrap; }
</style>
