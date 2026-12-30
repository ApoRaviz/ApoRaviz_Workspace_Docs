<script setup lang="ts">
defineProps<{ person: 'nid' | 'somchai' }>();
</script>

<template>
  <svg class="reader" viewBox="0 0 88 88" aria-hidden="true" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="43" cy="44" r="39" fill="var(--paper)" stroke="none"/>
    <path d="M71 9v10m-5-5h10M10 53v8m-4-4h8" stroke="var(--vp-c-brand-1)"/>
    <path d="m77 29 3-6 2 6 5 2-5 2-2 6-3-6-5-2Z" fill="#ffbc59" stroke-width="1.6"/>
    <g v-if="person === 'nid'">
      <path d="M17 49Q9 21 38 16q23-3 29 21l5 23Q47 74 16 63Z" fill="var(--ink)"/>
      <circle cx="30" cy="16" r="12" fill="#5e3863"/>
      <path d="M19 25q8-8 21-6" stroke="#ff93ae" stroke-width="5"/>
    </g>
    <path d="M18 78q2-19 24-19t24 19q-20 11-48 0Z" :fill="person === 'nid' ? '#ff93ae' : '#74d8c5'"/>
    <path d="M36 56v8q7 10 14 0v-8" fill="#efa87e"/>
    <path d="M21 41c-9-5-11 11 2 10q3 11 20 11t21-13c10-1 9-14 1-10l-3-12-30-6Z" fill="#ffd0a2"/>
    <path v-if="person === 'nid'" d="M19 42Q14 17 41 17q25 0 25 23-15 0-25-13-6 10-22 15Z" fill="#533356"/>
    <path v-else d="M21 44Q8 30 21 19l-6-2q10-1 17-8l-1 5q23-12 32 5 12 4 2 23l-7-16q-8 7-24 6l5-6-14 7Z" fill="#513767"/>
    <path d="M24 48h5m25 0h5" stroke="#f78c83" stroke-width="3.4"/>
    <path d="M34 42v2m17-2v2" stroke-width="3.8"/>
    <path d="M39 52q4 5 9-1" stroke-width="2"/>
    <g v-if="person === 'somchai'" stroke-width="2">
      <circle cx="32" cy="43" r="8"/><circle cx="54" cy="43" r="8"/><path d="M40 42q3-3 6 0M23 41l-4-2m43 2 4-2"/>
      <path d="M42 69h36l-4 13H38Z" fill="#b39be8"/><path d="M32 82h44"/><circle cx="59" cy="75" r="2" stroke="none" fill="#fffbea"/>
    </g>
    <g v-else transform="rotate(-12 58 72)">
      <rect x="48" y="62" width="22" height="21" rx="2" fill="#bda0ff"/>
      <path d="M53 63v19m4-13h8"/><path d="M46 74q9-5 8 2t-9 3" fill="#ffd0a2"/>
    </g>
  </svg>
</template>

<style scoped>
.reader {
  --ink: var(--library-panel);
  --paper: #dfd3fc;
  width: 72px;
  flex: none;
  margin: -6px 0 -4px;
}
@container (max-width: 500px) {
  .reader { width: 52px; }
}
@container (max-width: 335px) {
  .reader { width: 44px; }
}
</style>
