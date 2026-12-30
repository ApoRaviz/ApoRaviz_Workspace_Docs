<script setup lang="ts">
import { ref } from 'vue';
import LabPanel from './LabPanel.vue';
import LabPortrait from './LabPortrait.vue';
import LabScene from './LabScene.vue';
import LabChange from './LabChange.vue';

type Device = 'A' | 'B';
type DeviceState = { id: number; active: boolean; screen: 'สมาชิก' | 'หน้าเดิม' | 'เข้าสู่ระบบ' };
const devices = ['A', 'B'] as const;
const member = (id: number): DeviceState => ({ id, active: true, screen: 'สมาชิก' });
const initial = () => ({
  A: member(1), B: member(2), serial: 2, change: null as { device: Device; from: number | null; to: number | null } | null,
  message: 'ลองออกจากระบบที่ A แล้วขอข้อมูลจาก B กดเริ่มใหม่ก่อนลองเปลี่ยนรหัสผ่านที่ A',
});
const s = ref(initial());
const label = (id: number) => String(id).padStart(2, '0');
const ticket = (device: Device, id: number | null) => device + (id === null ? ' ไม่มีบัตร' : ' มีบัตร ' + label(id));
function sign(device: Device) {
  const machine = s.value[device];
  if (machine.active) {
    s.value.change = { device, from: machine.id, to: null };
    machine.active = false;
    machine.screen = 'เข้าสู่ระบบ';
    const other = device === 'A' ? 'B' : 'A';
    s.value.message = 'ออกจากระบบที่ ' + device + ' แล้ว เซิร์ฟเวอร์ยกเลิก Session ' + label(machine.id) + ' และให้เบราว์เซอร์ลบบัตร เครื่อง ' + other + ' ยังมีสถานะเดิม';
  } else {
    s.value[device] = member(++s.value.serial);
    s.value.change = { device, from: machine.screen === 'หน้าเดิม' ? machine.id : null, to: s.value.serial };
    s.value.message = 'สมชายเข้าสู่ระบบที่ ' + device + ' ด้วยรหัสปัจจุบัน ได้บัตร ' + label(s.value.serial) + ' สำหรับ Session ใหม่ของเครื่องนี้';
  }
}
function changePassword() {
  const old = s.value.A.id;
  s.value.A = member(++s.value.serial);
  s.value.change = { device: 'A', from: old, to: s.value.A.id };
  const b = s.value.B;
  if (b.active) {
    b.active = false;
    b.screen = 'หน้าเดิม';
  }
  s.value.message = 'เปลี่ยนรหัสสำเร็จ ยกเลิกทุก Session เดิมและให้บัตรใหม่กับ A'
    + (b.screen === 'หน้าเดิม' ? ' ส่วน B ยังเห็นหน้าเดิม แม้บัตรใช้ไม่ได้แล้ว ลองกด “ขอข้อมูลจาก B”' : ' ส่วน B อยู่หน้าเข้าสู่ระบบแล้ว');
}
function request(device: Device) {
  s.value.change = null;
  const machine = s.value[device];
  if (machine.active) {
    s.value.message = '200 · เซิร์ฟเวอร์ตรวจบัตร ' + label(machine.id) + ' แล้วพบ Session ที่ใช้ได้ เครื่อง ' + device + ' จึงเปิดข้อมูลสมาชิกได้';
  } else {
    const hadCard = machine.screen === 'หน้าเดิม';
    if (hadCard) s.value.change = { device, from: machine.id, to: null };
    machine.screen = 'เข้าสู่ระบบ';
    s.value.message = '401 · ' + (hadCard ? 'เครื่อง ' + device + ' ส่งบัตรเก่าที่ถูกยกเลิก ในตัวอย่างนี้เว็บพากลับไปเข้าสู่ระบบและล้างบัตรเก่า' : 'เครื่อง ' + device + ' ไม่มีบัตร ต้องเข้าสู่ระบบก่อนขอข้อมูลสมาชิก');
  }
}
</script>

<template>
  <LabPanel title="สมชาย · หนึ่งบัญชี สองเครื่อง" :message="s.message" @reset="s = initial()">
    <template #portrait><LabPortrait person="somchai" /></template>
    <div class="lab-columns">
      <div v-for="d in devices" :key="d" class="lab-card">
        <div class="lab-device">
          เครื่อง {{ d }} · {{ d === 'A' ? 'Chrome' : 'Edge' }}
          <span class="lab-muted">{{ s[d].screen }}</span>
        </div>
        <LabScene :alternate="d === 'B'">
          <!-- The browser can keep a stale ticket even when the server has revoked it. -->
          <rect x="18" y="24" width="95" height="62" rx="6" fill="var(--purple)"/>
          <rect x="25" y="31" width="81" height="47" rx="2" fill="var(--cream)"/>
          <path d="M25 40h81M31 35h1m5 0h1m5 0h1"/>
          <path d="M11 85h109v2a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7Z" fill="var(--violet)"/>
          <path d="M55 87h21" stroke="var(--cream)"/>
          <g v-if="s[d].screen !== 'เข้าสู่ระบบ'" transform="rotate(-8 67 59)">
            <path d="M37 44h59v10c-7 0-7 10 0 10v10H37V64c7 0 7-10 0-10Z" :fill="d === 'A' ? '#ffcb64' : 'var(--mint)'"/>
            <path d="M53 46v26" stroke-dasharray="2 4" stroke-width="2"/>
            <text x="74" y="66" stroke="none" fill="var(--ink)" text-anchor="middle" font-size="21" font-weight="750">{{ label(s[d].id) }}</text>
          </g>
          <g v-else>
            <rect x="52" y="55" width="26" height="18" rx="4" fill="#ffcb64"/>
            <path d="M57 55v-3a8 8 0 0 1 16 0v3m-8 8v4"/>
          </g>
          <g v-for="y in [19,43,67]" :key="y" :transform="'translate(172 ' + y + ')'">
            <rect x="3" y="3" width="74" height="22" rx="5" fill="var(--ink)"/>
            <rect width="74" height="22" rx="5" fill="var(--purple)"/>
            <circle cx="11" cy="11" r="3.25" fill="var(--cream)" stroke-width="1.5"/>
            <path d="M23 11h9m6 0h5" stroke-width="3"/>
          </g>
          <g transform="translate(226 44) rotate(7)">
            <rect width="36" height="46" rx="5" fill="var(--cream)"/>
            <rect x="9" y="-3" width="18" height="9" rx="3" fill="#ffd181"/>
            <circle cx="18" cy="25" r="13" :fill="s[d].active ? 'var(--mint)' : 'var(--rose)'"/>
            <path :d="s[d].active ? 'm11 25 5 5 9-11' : 'm13 20 10 10m0-10L13 30'" stroke-width="3.5"/>
          </g>
          <template #labels>
            <div>Cookie<span class="lab-muted">ในเครื่อง {{ d }}</span>
              <div><b>{{ s[d].screen === 'เข้าสู่ระบบ' ? 'ไม่มี' : 'บัตร ' + label(s[d].id) }}</b></div>
            </div>
            <div>Session {{ label(s[d].id) }}<span class="lab-muted">ที่เซิร์ฟเวอร์</span>
              <div><span class="lab-stamp" :class="{ warn: !s[d].active }">{{ s[d].active ? 'ใช้ได้' : 'ยกเลิกแล้ว' }}</span></div>
            </div>
          </template>
        </LabScene>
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
    <template #change>
      <LabChange v-if="s.change" type="card" :blank="s.change.from === null ? 0 : s.change.to === null ? 1 : undefined"
        :from="ticket(s.change.device, s.change.from)" :to="ticket(s.change.device, s.change.to)" />
    </template>
  </LabPanel>
</template>

<style scoped>
.lab-device { justify-content: space-between; gap: 4px; flex-wrap: wrap; }
.lab-device .lab-muted { font-weight: 500; }
.lab-card .lab-buttons { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.lab-card .lab-buttons button { font-size: 14px; padding-inline: 3px; }
</style>
