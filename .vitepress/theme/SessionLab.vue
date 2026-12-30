<script setup lang="ts">
import { ref } from 'vue';
import LabPanel from './LabPanel.vue';

type Device = 'A' | 'B';
type DeviceState = { id: number; active: boolean; screen: 'สมาชิก' | 'หน้าเดิม' | 'เข้าสู่ระบบ' };
const devices = ['A', 'B'] as const;
const member = (id: number): DeviceState => ({ id, active: true, screen: 'สมาชิก' });
const initial = () => ({
  A: member(1), B: member(2), serial: 2,
  message: 'สมชายใช้บัญชีเดียวกันบนสองเครื่อง ทั้งคู่เปิดหน้าสมาชิกได้ ลองออกจากระบบที่ A หรือเปลี่ยนรหัสผ่านที่ A แล้วขอข้อมูลจาก B',
});
const s = ref(initial());
const label = (id: number) => String(id).padStart(2, '0');
function sign(device: Device) {
  const machine = s.value[device];
  if (machine.active) {
    machine.active = false;
    machine.screen = 'เข้าสู่ระบบ';
    const other = device === 'A' ? 'B' : 'A';
    s.value.message = 'ออกจากระบบที่ ' + device + ' แล้ว เซิร์ฟเวอร์ยกเลิก Session ' + label(machine.id) + ' และให้เบราว์เซอร์ลบบัตร เครื่อง ' + other + ' ยังมีสถานะเดิม';
  } else {
    s.value[device] = member(++s.value.serial);
    s.value.message = 'สมชายเข้าสู่ระบบที่ ' + device + ' ด้วยรหัสปัจจุบัน ได้บัตร ' + label(s.value.serial) + ' สำหรับ Session ใหม่ของเครื่องนี้';
  }
}
function changePassword() {
  const old = s.value.A.id;
  s.value.A = member(++s.value.serial);
  const b = s.value.B;
  if (b.active) {
    b.active = false;
    b.screen = 'หน้าเดิม';
  }
  s.value.message = 'เปลี่ยนรหัสสำเร็จ ยกเลิกทุก Session เดิม A เปลี่ยนจากบัตร ' + label(old) + ' เป็น ' + label(s.value.A.id)
    + (b.screen === 'หน้าเดิม' ? ' ส่วน B ยังเห็นหน้าเดิม แม้บัตรใช้ไม่ได้แล้ว ลองกด “ขอข้อมูลจาก B”' : ' ส่วน B อยู่หน้าเข้าสู่ระบบแล้ว');
}
function request(device: Device) {
  const machine = s.value[device];
  if (machine.active) {
    s.value.message = '200 · เซิร์ฟเวอร์ตรวจบัตร ' + label(machine.id) + ' แล้วพบ Session ที่ใช้ได้ เครื่อง ' + device + ' จึงเปิดข้อมูลสมาชิกได้';
  } else {
    const hadCard = machine.screen === 'หน้าเดิม';
    machine.screen = 'เข้าสู่ระบบ';
    s.value.message = '401 · ' + (hadCard ? 'เครื่อง ' + device + ' ส่งบัตรเก่าที่ถูกยกเลิก ในตัวอย่างนี้เว็บพากลับไปเข้าสู่ระบบและล้างบัตรเก่า' : 'เครื่อง ' + device + ' ไม่มีบัตร ต้องเข้าสู่ระบบก่อนขอข้อมูลสมาชิก');
  }
}
</script>

<template>
  <LabPanel title="สมชาย · หนึ่งบัญชี สองเครื่อง" :message="s.message" @reset="s = initial()">
    <div class="lab-columns">
      <div v-for="d in devices" :key="d" class="lab-card">
        <div class="lab-device">
          <svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-6 0h12M2 13h20"/></svg>
          เครื่อง {{ d }} · {{ d === 'A' ? 'Chrome' : 'Edge' }}
        </div>
        <div class="lab-line">Cookie ในเครื่อง <b>{{ s[d].screen === 'เข้าสู่ระบบ' ? 'ไม่มี' : 'บัตร ' + label(s[d].id) }}</b></div>
        <div class="lab-line">
          <div><span class="lab-muted">ที่เซิร์ฟเวอร์</span>Session {{ label(s[d].id) }}</div>
          <span class="lab-stamp" :class="{ warn: !s[d].active }">{{ s[d].active ? 'ใช้ได้' : 'ยกเลิกแล้ว' }}</span>
        </div>
        <div class="lab-line">หน้าจอ <b>{{ s[d].screen }}</b></div>
        <div class="lab-buttons">
          <button type="button" @click="sign(d)">{{ s[d].active ? 'ออกจากระบบ' : 'เข้าสู่ระบบ' }} {{ d }}</button>
          <button type="button" @click="request(d)">ขอข้อมูลจาก {{ d }}</button>
        </div>
      </div>
    </div>
    <div class="lab-buttons">
      <button class="primary" type="button" :disabled="!s.A.active" @click="changePassword">เปลี่ยนรหัสผ่านที่ A</button>
    </div>
    <span v-if="!s.A.active" class="lab-muted">ต้องเข้าสู่ระบบ A ก่อนเปลี่ยนรหัสผ่าน</span>
  </LabPanel>
</template>

<style scoped>
.lab-device { margin-bottom: 4px; }
.lab-buttons button { padding-inline: 9px; }
.lab-card .lab-buttons button { font-size: 14px; }
@container (max-width: 500px) {
  .lab-line .lab-muted { display: inline; margin-right: 5px; }
}
</style>
