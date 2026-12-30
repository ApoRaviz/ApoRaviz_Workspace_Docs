<script setup lang="ts">
defineProps<{ from: string; to: string; type: 'book' | 'card' | 'service'; blank?: 0 | 1 }>();
</script>

<template>
  <div class="change">
    <template v-for="(value, i) in [from, to]" :key="i">
      <svg v-if="i" width="26" height="18" viewBox="0 0 26 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <path d="M2 9h21m-6-6 6 6-6 6"/>
      </svg>
      <div>
        <svg width="30" height="30" viewBox="0 0 32 32" stroke="var(--library-panel)" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <g v-if="type === 'book'">
            <rect x="4" y="4" width="19" height="24" rx="3" fill="#bda1f6"/>
            <path d="M9 4v24M12 11h7"/>
            <path d="M7 23h16v5H7a2.5 2.5 0 0 1 0-5Z" fill="#fffbea"/>
            <g v-if="i">
              <circle cx="23" cy="19" r="8" fill="#8ee1ce"/>
              <path d="M19 19h8m-4-4v8"/>
            </g>
          </g>
          <g v-else-if="blank === i" stroke="currentColor" fill="none">
            <rect x="2" y="6" width="28" height="20" rx="3" stroke-dasharray="3 2"/>
            <path d="M11 16h10"/>
          </g>
          <path v-else-if="type === 'card'" d="M2 6h28v7q-6 3 0 6v7H2v-7q6-3 0-6Zm9 1v18" :fill="i ? '#8ee1ce' : '#ffcd86'"/>
          <g v-else fill="#bda1f6"><rect x="3" y="5" width="26" height="10" rx="3"/><rect x="3" y="17" width="26" height="10" rx="3"/><path d="M8 10h4m-4 12h4"/></g>
        </svg>
        <span><small>{{ i ? 'หลัง' : 'ก่อน' }}</small>{{ value }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.change { display: flex; gap: 14px; align-items: center; margin-bottom: 7px; line-height: 1.4; font-weight: 650; }
.change > div { display: flex; align-items: center; gap: 9px; }
.change small { display: block; color: var(--vp-c-text-2); font-size: 13px; }
.change svg { flex: none; }
@container (max-width: 420px) {
  .change { gap: 6px; font-size: 14px; }
  .change > div { gap: 4px; }
  .change svg { width: 20px; }
}
</style>
