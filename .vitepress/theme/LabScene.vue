<script setup lang="ts">
defineProps<{ alternate: boolean }>();
</script>

<template>
  <div class="scene" :class="{ alternate }">
    <svg viewBox="0 0 280 108" aria-hidden="true" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <ellipse cx="66" cy="94" rx="48" ry="5" fill="var(--shade)" stroke="none"/>
      <ellipse cx="212" cy="94" rx="50" ry="5" fill="var(--shade)" stroke="none"/>
      <path d="M99 60h83" stroke="var(--wire)" stroke-width="6"/>
      <path d="M102 60h78" stroke="var(--cream)" stroke-width="1.6" stroke-dasharray="4 6"/>
      <path d="m132 12 3 8 7 3-7 2-3 8-3-8-7-2 7-3Z" fill="#ffca63" stroke-width="1.7"/>
      <path d="M22 21v8m-4-4h8m231-5v10m-5-5h10M146 79v7m-3.5-3.5h7" stroke="var(--wire)" stroke-width="2"/>
      <slot />
    </svg>
  </div>
  <div class="scene-labels">
    <slot name="labels"/>
  </div>
</template>

<style scoped>
.scene {
  --ink: var(--library-panel);
  --cream: #fffbea;
  --purple: #bda1f6;
  --violet: #8861c2;
  --mint: #8ee1ce;
  --rose: var(--library-accent);
  --shade: #38235224;
  --wire: var(--ink);
  background: #e9e1ff;
  border-radius: 10px;
  margin: 9px 0 6px;
}
.alternate { background: #d9f3f0; }
.dark .scene { background: #494064; --wire: #dcc7ff; }
.dark .alternate { background: #305459; --wire: #c0ede7; }
.scene svg, .scene-labels { width: 100%; max-width: 326px; margin-inline: auto; }
.scene svg { display: block; }
.scene-labels :deep(.lab-stamp) { margin: 3px auto 0; }
.scene-labels { display: grid; grid-template-columns: 1fr 1fr; text-align: center; align-items: start; font-size: 15px; line-height: 1.55; }
.scene-labels :slotted(div) { min-width: 0; }
</style>
