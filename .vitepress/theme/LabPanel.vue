<script setup lang="ts">
import './labs.css';

defineProps<{ title: string; message: string }>();
defineEmits<{ reset: [] }>();
</script>

<template>
  <section class="lesson-lab" :aria-label="title">
    <header>
      <div>
        <span class="lab-caption">ตัวอย่างจำลอง · ข้อมูลสมมติ</span>
        <strong class="lab-title">{{ title }}</strong>
      </div>
      <button class="lab-reset" type="button" @click="$emit('reset')">
        <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
        เริ่มใหม่
      </button>
    </header>
    <slot />
    <div class="lab-result" role="status" aria-atomic="true">{{ message }}</div>
  </section>
</template>
