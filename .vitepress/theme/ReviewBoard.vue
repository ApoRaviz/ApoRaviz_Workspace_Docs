<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { withBase } from 'vitepress';
import { dayInBangkok, selectReviews } from '../reviews.mts';
import { data } from '../reviews.data';

const today = ref(data.built);
const simulated = ref('');
const query = ref('');
const limit = ref(10);
const view = ref<'due' | 'pending' | 'current'>('due');
const report = computed(() => selectReviews(data.lessons, simulated.value || today.value));
const next = computed(() => report.value.current[0]?.due);
const cards = [
  { key: 'due', name: 'ถึงกำหนด', unit: 'ส่วน' },
  { key: 'pending', name: 'รอตรวจครั้งแรก', unit: 'หน้า' },
  { key: 'current', name: 'ยังไม่ถึงกำหนด', unit: 'ส่วน' },
] as const;
const results = computed(() => report.value[view.value].filter(row =>
  [row.title, row.file, 'scope' in row ? row.scope : ''].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())));
const date = (day: string) => new Date(day + 'T00:00:00Z').toLocaleDateString('th-TH-u-ca-gregory', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});
function examine(day: string) {
  simulated.value = day;
  view.value = 'due';
  query.value = '';
  limit.value = 10;
}
onMounted(() => { today.value = dayInBangkok(); });
</script>

<template>
  <section class="reviews" aria-label="ตรวจรอบบทเรียน">
    <div class="overview">
      <strong>{{ simulated ? 'จำลองวันที่' : 'วันที่ตรวจรายการ' }} {{ date(report.asOf) }}</strong>
      <span>รวม {{ report.pages }} หน้า · นับแยกตามส่วนที่ต้องตรวจ</span>
    </div>
    <div class="counts" role="group" aria-label="แสดงรายการตามสถานะ">
      <button v-for="card in cards" :key="card.key" type="button" :aria-pressed="view === card.key"
        @click="view = card.key; limit = 10">
        {{ card.name }}<span><b>{{ report[card.key].length }}</b> {{ card.unit }}</span>
      </button>
    </div>
    <div class="tools">
      <button v-if="next" type="button" @click="examine(next)">จำลองรอบ {{ date(next) }}</button>
      <button v-if="simulated" type="button" @click="examine('')">กลับมาวันนี้</button>
    </div>
    <label>ค้นในกลุ่มที่เลือก
      <input v-model="query" type="search" placeholder="ชื่อบท หมวด หรือส่วนที่ต้องตรวจ" @input="limit = 10">
    </label>
    <div class="note" role="status">
      <template v-if="results.length">แสดง {{ Math.min(limit, results.length) }} จาก {{ results.length }} รายการ</template>
      <template v-else-if="query.trim()">ไม่พบคำนี้ในกลุ่มที่เลือก ลองค้นหมวดอื่นหรือล้างคำค้น</template>
      <template v-else-if="view === 'due'">ยังไม่มีส่วนที่ถึงกำหนดในวันนี้ เลือกกลุ่มอื่นหรือจำลองรอบถัดไปได้</template>
      <template v-else>ไม่มีรายการในกลุ่มนี้</template>
    </div>
    <div v-for="row in results.slice(0, limit)" :key="row.file + ('scope' in row ? row.scope : '')" class="entry">
      <span class="tag">{{ row.file.split('/')[0] }}</span>
      <a :href="withBase('/' + row.file.replace(/\/index\.md$/, '/').replace(/\.md$/, ''))">{{ row.title }}</a>
      <template v-if="'scope' in row">
        <div>{{ row.scope }} · ทุก {{ row.months }} เดือน</div>
        <small>ตรวจเมื่อ {{ date(row.checked) }} · ครบกำหนด {{ date(row.due) }}</small>
      </template>
      <small v-else>ยังไม่มีกำหนดที่ยืนยันได้</small>
    </div>
    <button v-if="limit < results.length" type="button" @click="limit += 10">แสดงอีก {{ Math.min(10, results.length - limit) }} รายการ</button>
  </section>
</template>

<style scoped>
.reviews { margin-block: 24px; line-height: 1.6; font-size: 15px; container-type: inline-size; }
.overview, .tools { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.overview span, small, .note { display: block; color: var(--vp-c-text-2); font-size: 14px; }
.counts { margin: 14px 0; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 10px; }
.reviews button, .reviews input { border-radius: 10px; padding: 9px 14px; border: 1px solid var(--vp-c-divider); min-height: 44px; font: inherit; color: var(--vp-c-text-1); }
.reviews button { background: var(--vp-c-bg-soft); text-align: left; cursor: pointer; }
.counts button { padding: 14px; }
.counts span { display: block; }
.counts b { color: var(--vp-c-brand-1); font-size: 30px; line-height: 1.35; }
.reviews button:hover,.reviews button[aria-pressed="true"] { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.reviews :is(button,input):focus-visible { outline: 3px solid var(--vp-c-brand-1); outline-offset: 3px; }
.reviews label { display: block; margin-top: 20px; font-weight: 600; }
.reviews input { display: block; width: 100%; font-weight: 400; padding-inline: 12px; margin: 6px 0 12px; }
.entry { padding-block: 14px; border-bottom: 1px solid var(--vp-c-divider); overflow-wrap: anywhere; }
.entry a { font-weight: 600; }
.tag { font-size: 13px; color: var(--vp-c-brand-1); padding: 3px 6px; margin-inline-end: 6px; background: var(--vp-c-brand-soft); border-radius: 5px; }
.entry + button { margin-top: 12px; }
@container (max-width: 480px) {
  .counts { grid-template-columns: 1fr; gap: 6px; }
  .counts button { padding: 7px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .counts b { font-size: 23px; }
}
</style>
