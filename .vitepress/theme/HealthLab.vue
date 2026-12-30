<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const initial = () => ({ api: true, db: true, list: true });
const s = ref(initial());
const checks = computed(() => {
  const { api, db, list } = s.value;
  return [
    { name: 'Live', detail: 'API ตอบได้ไหม', code: api ? 200 : null },
    { name: 'Ready', detail: 'ฐานข้อมูลตอบไหม', code: api ? (db ? 200 : 503) : null },
    { name: 'รายการหนังสือ', detail: 'ขอรายการหนังสือได้ไหม', code: api ? (!db ? 503 : list ? 200 : 500) : null },
  ];
});
const message = computed(() => {
  const { api, db, list } = s.value;
  if (!api) return 'API หยุดอยู่ จึงไม่มีรหัส HTTP ตอบกลับจาก API โดยตรง สถานะฐานข้อมูลยังแยกจากตัวโปรแกรม';
  if (!db) return 'Live ยังตอบ 200 เพราะ API ทำงานอยู่ แต่ Ready ตอบ 503 เพราะติดต่อฐานข้อมูลไม่ได้ เปิดฐานข้อมูลแล้วดูผลอีกครั้ง';
  if (!list) return 'Ready ตอบ 200 เพราะฐานข้อมูลยังตอบ SELECT 1 ได้ แต่คำสั่งอ่านรายการผิดพลาดและตอบ 500 ในตัวอย่างนี้ สองจุดตรวจแรกจึงบอกไม่ได้ว่าทุกหน้าทำงานครบ';
  return 'ทั้งสามคำขอสำเร็จ ลองหยุดฐานข้อมูล หรือจำลองให้เฉพาะคำสั่งอ่านรายการผิดพลาด แล้วเทียบผลของ Live กับ Ready';
});
</script>

<template>
  <LabPanel title="ตรวจเว็บห้องสมุด 3 จุด" :message="message" @reset="s = initial()">
    <div class="chain" aria-label="เส้นทางการเรียกรายการหนังสือ">
      <b>เว็บ</b><span aria-hidden="true">→</span>
      <span class="lab-stamp" :class="{ warn: !s.api }">API {{ s.api ? 'เปิด' : 'หยุด' }}</span>
      <span aria-hidden="true">→</span>
      <span class="lab-stamp" :class="{ warn: !s.db }">ฐานข้อมูล{{ s.db ? 'เปิด' : 'หยุด' }}</span>
    </div>
    <div class="lab-card">
      <div v-for="check of checks" :key="check.name" class="lab-line">
        <div><strong>{{ check.name }}</strong><span class="lab-muted">{{ check.detail }}</span></div>
        <span class="lab-stamp" :class="{ warn: check.code !== 200 }">{{ check.code ?? 'ไม่ตอบ' }}</span>
      </div>
    </div>
    <div class="lab-buttons">
      <button type="button" class="primary" @click="s.db = !s.db">{{ s.db ? 'หยุด' : 'เปิด' }}ฐานข้อมูล</button>
      <button type="button" @click="s.api = !s.api">{{ s.api ? 'หยุด' : 'เปิด' }} API</button>
      <button type="button" @click="s.list = !s.list">{{ s.list ? 'จำลองคำสั่งอ่านรายการผิด' : 'แก้คำสั่งอ่านรายการ' }}</button>
    </div>
  </LabPanel>
</template>

<style scoped>
.chain { display: flex; gap: 10px; align-items: center; justify-content: center; margin: 6px 0 17px; }
.lab-line .lab-stamp { font-family: var(--vp-font-family-mono); font-size: 20px; min-width: 68px; justify-content: center; flex-shrink: 0; }
@container (max-width: 360px) { .chain { gap: 4px; } .chain .lab-stamp { padding-inline: 4px; } }
</style>
