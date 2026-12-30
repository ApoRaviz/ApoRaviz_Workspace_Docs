<script setup lang="ts">
defineProps<{ kind: 'git' | 'web' | 'data' }>();
</script>

<template>
  <svg :class="kind" aria-hidden="true" viewBox="0 0 350 120" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
    <g v-if="kind === 'git'">
      <g stroke-width="3">
        <path d="M40 80h266" stroke-dasharray="2 8" opacity=".46"/>
        <path d="M72 80h202"/>
        <path d="M115 80c25 0 13-44 45-44h77" stroke="#513c85" stroke-width="4"/>
        <path d="m230 30 8 6-8 6m37 32 8 6-8 6"/>
        <circle v-for="x in [73,115,205]" :key="x" :cx="x" cy="80" r="9" fill="#fff9eb"/>
        <circle cx="161" cy="36" r="9" fill="#c5aafa"/>
        <circle cx="205" cy="36" r="9" fill="#c5aafa"/>
      </g>
      <path d="M79 27h10m-5-5v10m180 9h10m-5-5v10" stroke-width="1.6"/>
    </g>
    <g v-else-if="kind === 'web'" stroke-width="2.3">
      <rect x="66" y="31" width="87" height="62" rx="6" fill="#513c85"/>
      <rect x="62" y="27" width="87" height="62" rx="6" fill="#fffdf3"/>
      <path d="M62 42h87M72 34h1m5 0h1m5 0h1"/>
      <path d="M75 54h32m-32 9h21m-21 9h15" stroke="#509479" stroke-width="4"/>
      <path d="m118 61 9 22 3-9 10-2Z" fill="#ff954b"/>
      <path d="M156 48h48l-7-6m7 6-7 6m9 16h-49l7-6m-7 6 7 6"/>
      <g v-for="y in [26,50,74]" :key="y" :transform="'translate(214 '+y+')'">
        <rect x="3" y="3" width="68" height="18" rx="4" fill="#223f36"/>
        <rect width="68" height="18" rx="4" fill="#c5aafa"/>
        <circle cx="10" cy="9" r="2.7" fill="#fffde6" stroke-width="1.2"/>
        <path d="M39 9h18"/>
      </g>
    </g>
    <g v-else stroke-width="2.4">
      <g v-for="x in [77,211]" :key="x" :transform="'translate('+x+' 34)'">
        <path d="M0 0v46c0 16 62 16 62 0V0" fill="#c5aafa"/>
        <path d="M0 15c0 16 62 16 62 0M0 30c0 16 62 16 62 0"/>
        <ellipse cx="31" rx="31" ry="12" fill="#fffdf6"/>
        <path d="M12 18h4m-4 15h4m-4 15h4" stroke="#fffef4"/>
      </g>
      <path d="M151 47h46l-7-7m7 7-7 7m7 19h-46l7-7m-7 7 7 7"/>
      <path d="M292 46h10m-5-5v10M50 76h10m-5-5v10" stroke-width="1.6"/>
    </g>
  </svg>
</template>

<style scoped>
svg { width: 100%; height: 120px; color: #312556; }
.git { background: #f7ddeb; }
.web { background: #e6ddff; }
.data { background: #dce7ff; }
.dark svg { filter: brightness(.85); }
</style>
