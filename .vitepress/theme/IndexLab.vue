<script setup lang="ts">
import { computed, ref } from 'vue';
import LabPanel from './LabPanel.vue';

const folders = [2, 6, 1, 5, 4, 3, 7];
const directory = [...folders].sort((a, b) => a - b);
const member = ref(7);
const step = ref(0);

function middleFirst(target: number) {
  const path: number[] = [];
  let left = 0;
  let right = directory.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const key = directory[mid];
    path.push(key);
    if (key === target) break;
    if (key < target) left = mid + 1;
    else right = mid - 1;
  }
  return path;
}

const paths = computed(() => {
  const pos = folders.indexOf(member.value);
  return [
    { title: 'เปิดทีละแฟ้ม', keys: folders, path: pos === -1 ? folders : folders.slice(0, pos + 1) },
    { title: 'ใช้สารบัญเรียงเลข', keys: directory, path: middleFirst(member.value) },
  ];
});
const lastStep = computed(() => Math.max(...paths.value.map(row => row.path.length)));
const done = computed(() => step.value >= lastStep.value);
const rows = computed(() => paths.value.map(row => {
  const seen = row.path.slice(0, step.value);
  const finished = seen.length === row.path.length;
  const found = seen.includes(member.value);
  return { ...row, seen, finished, found };
}));
const message = computed(() => {
  const [plain, ordered] = rows.value;
  const key = ordered.seen.at(-1);
  if (key === undefined) return 'เลือกสมาชิกแล้วเทียบทีละขั้น แต่ละวิธีจะหยุดนับเมื่อทราบผลของตัวเอง';
  if (done.value) {
    const result = plain.found ? 'พบแฟ้มเลข ' + member.value : 'ไม่มีแฟ้มเลข ' + member.value;
    return result + ' · ไล่ดู ' + plain.seen.length + ' ครั้ง ใช้สารบัญ ' + ordered.seen.length +
      ' ครั้ง นับเฉพาะการเทียบเลข ยังไม่รวมต้นทุนจัดสารบัญ';
  }
  const plainState = plain.found ? 'เจอแล้ว หยุดค้น' : 'ยังไม่เจอ';
  const orderState = ordered.finished ? ordered.found ? 'เจอแล้ว หยุดค้น' : 'ครบช่วงแล้ว ไม่มีแฟ้มนี้'
    : key < member.value ? 'ค้นต่อเฉพาะเลขที่มากกว่า ' + key : 'ค้นต่อเฉพาะเลขที่น้อยกว่า ' + key;
  return 'แฟ้มเลข ' + plain.seen.at(-1) + ' · ' + plainState + ' ส่วนสารบัญเปิดเลข ' + key + ' · ' + orderState;
});
function reset() { member.value = 7; step.value = 0; }
</script>

<template>
  <LabPanel title="ค้นแฟ้มประวัติสมาชิก" :message="message" @reset="reset">
    <label class="choice">ต้องการหาแฟ้มของ
      <select v-model.number="member" @change="step = 0">
        <option :value="7">สมชาย · เลข 7</option>
        <option :value="2">ก้อง · เลข 2</option>
        <option :value="8">เมย์ · เลข 8</option>
      </select>
    </label>
    <div class="lookup">
      <div v-for="row in rows" :key="row.title" class="lab-card">
        <div class="row-title">
          <strong>{{ row.title }}</strong>
          <span class="lab-stamp" :class="{ neutral: !row.finished }">{{ row.seen.length }} ครั้ง</span>
        </div>
        <div class="keys" aria-hidden="true">
          <span v-for="key in row.keys" :key="key" :class="{ seen: row.seen.includes(key), current: key === row.seen.at(-1) }">{{ key }}</span>
        </div>
        <div class="lab-muted">{{ row.seen.join(' → ') || 'รอเริ่มค้น' }}
          <strong v-if="row.finished"> · {{ row.found ? 'พบแฟ้ม' : 'ไม่มีแฟ้มนี้' }}</strong>
        </div>
      </div>
    </div>
    <div class="lab-buttons">
      <button type="button" class="primary" @click="step = done ? 0 : step + 1">
        {{ done ? 'ลองอีกครั้ง' : 'ไปขั้น ' + (step + 1) }}
      </button>
      <button type="button" :disabled="done" @click="step = lastStep">ดูผลทันที</button>
    </div>
  </LabPanel>
</template>

<style scoped>
.choice, .row-title { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.choice { margin-bottom: 12px; }
.choice select { flex: 1 1 auto; min-width: 0; }
.row-title { justify-content: space-between; }
.lookup { display: grid; gap: 9px; }
.keys { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; margin: 9px 0 6px; }
.keys span { border: 1px solid var(--lab-line); border-radius: 7px; text-align: center; padding-block: 4px; }
.keys .seen { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 650; }
.keys .current { background: var(--vp-c-brand-1); color: var(--vp-c-bg-elv); }
</style>
