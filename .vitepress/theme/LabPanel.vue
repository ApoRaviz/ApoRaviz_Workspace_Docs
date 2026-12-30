<script setup lang="ts">
import './labs.css';

defineProps<{ title: string; message: string }>();
defineEmits<{ reset: [] }>();
</script>

<template>
  <section class="lesson-lab" :aria-label="title">
    <header>
      <slot name="portrait" />
      <div :class="{ 'lab-heading': $slots.portrait }">
        <span class="lab-caption">ตัวอย่างจำลอง · ข้อมูลสมมติ</span>
        <strong class="lab-title">{{ title }}</strong>
      </div>
      <button class="lab-reset" type="button" @click="$emit('reset')">
        <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
        เริ่มใหม่
      </button>
    </header>
    <slot />
    <div class="lab-result" role="status" aria-atomic="true">
      <slot name="change" />
      {{ message }}
    </div>
  </section>
</template>

<style scoped>
.lab-heading { flex: 1; }
@container (max-width: 380px) {
  header:has(.lab-heading) { display: grid; grid-template-columns: auto 1fr auto; }
  .lab-heading { display: contents; }
  .lab-heading .lab-title { grid-column: 1 / -1; grid-row: 2; margin: 0; }
  .lab-heading .lab-caption { line-height: 1.4; margin-left: 5px; }
}
</style>
