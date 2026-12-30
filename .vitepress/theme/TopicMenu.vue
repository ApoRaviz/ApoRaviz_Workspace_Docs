<script setup lang="ts">
import { computed, inject, nextTick, ref, watch } from 'vue';
import { useData, withBase } from 'vitepress';
import type { TopicGroup } from '../topic-groups.mts';

const props = defineProps<{ screenMenu?: boolean }>();
const { theme, page } = useData<{ topicGroups: TopicGroup[] }>();
const closeScreen = inject<() => void>('close-screen');
const panelId = props.screenMenu ? 'mobile-topics' : 'desktop-topics';
const root = ref<HTMLElement>();
const trigger = ref<HTMLButtonElement>();
const open = ref(false);
const current = computed(() => {
  const path = '/' + page.value.relativePath;
  if (path === '/topics.md') return '/topics';
  // A nested topic such as Tailwind takes precedence over Angular.
  return theme.value.topicGroups.flatMap(group => group.links)
    .filter(link => path.startsWith(link.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
});

function close() {
  open.value = false;
}
function follow() {
  close();
  if (props.screenMenu) closeScreen?.();
}
function dismiss(event: Event) {
  if (!root.value?.contains(event.target as Node)) close();
}
function escape(event: KeyboardEvent) {
  if (!open.value) return;
  event.stopPropagation();
  close();
  trigger.value?.focus();
}
async function focusFirst() {
  open.value = true;
  await nextTick();
  root.value?.querySelector<HTMLAnchorElement>('a')?.focus();
}

watch(() => page.value.relativePath, close);
watch(open, (visible, _, cleanup) => {
  if (!visible) return;
  const desktop = window.matchMedia('(min-width: 768px)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  document.addEventListener('pointerdown', dismiss, options);
  document.addEventListener('focusin', dismiss, options);
  desktop.addEventListener('change', close, options);
  if (!props.screenMenu) {
    // The default guide flyout opens on hover.
    root.value?.closest('.VPNavBar')?.querySelectorAll('.VPFlyout').forEach(item => {
      item.addEventListener('mouseenter', close, options);
    });
  }
  cleanup(() => listeners.abort());
});
</script>

<template>
  <div ref="root" class="topic-menu" :class="{ mobile: screenMenu }" @keydown.esc="escape">
    <button ref="trigger" type="button" class="topic-trigger" :class="{ active: current }"
      :aria-controls="panelId" :aria-expanded="open"
      @click="open = !open" @keydown.down.prevent="focusFirst">
      หมวดความรู้ <span :class="open ? 'vpi-chevron-up' : 'vpi-chevron-down'" aria-hidden="true" />
    </button>
    <div v-show="open" :id="panelId" class="topic-panel">
      <div class="topic-columns">
        <div v-for="group in theme.topicGroups" :key="group.name" class="topic-group"
          role="group" :aria-label="group.name">
          <div class="group-name">{{ group.name }}</div>
          <a v-for="link in group.links" :key="link.href" :href="withBase(link.href)"
            :aria-current="current === link.href ? 'location' : undefined" @click="follow">
            {{ link.name }}
          </a>
        </div>
      </div>
      <a class="all-topics" :href="withBase('/topics')"
        :aria-current="current === '/topics' ? 'page' : undefined" @click="follow">
        ดูทุกหมวดความรู้ <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.topic-trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 100%;
  padding: 0 12px;
  font-size: 14px;
  font-weight: 500;
}
.topic-trigger:hover, .topic-trigger.active, .topic-trigger[aria-expanded="true"] {
  color: var(--vp-c-brand-1);
}
.topic-panel {
  position: absolute;
  top: 100%;
  right: 0;
  width: min(750px, calc(100vw - 225px));
  max-height: calc(100dvh - var(--vp-nav-height) - 16px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: var(--vp-shadow-3);
}
.topic-columns {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 24px 16px;
}
.topic-group { padding: 0 9px; }
.topic-group + .topic-group { border-left: 1px solid var(--vp-c-divider); }
.group-name {
  margin: 0 10px 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 700;
}
.topic-panel a {
  display: flex;
  align-items: center;
  padding: 7px 10px;
  border-radius: 7px;
  min-height: 38px;
  line-height: 1.5;
  font-size: 14px;
  font-weight: 500;
}
.topic-panel a:hover, .topic-panel a[aria-current], .topic-panel a:focus-visible {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.topic-panel a:focus-visible { outline-offset: -3px; }
.topic-panel a.all-topics {
  border-top: 1px solid var(--vp-c-divider);
  border-radius: 0;
  padding: 13px 32px;
  justify-content: space-between;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.all-topics span { font-size: 20px; }
@media (min-width: 768px) and (max-width: 899px) {
  .topic-columns { grid-template-columns: repeat(2, 1fr); row-gap: 20px; }
  .topic-group:nth-child(odd) { border: none; }
}
.mobile { border-bottom: 1px solid var(--vp-c-divider); }
.mobile .topic-trigger { width: 100%; height: 48px; justify-content: space-between; padding: 0 4px 0 0; }
.mobile .topic-panel {
  position: static;
  width: 100%;
  max-height: none;
  overflow: visible;
  border: 0;
  box-shadow: none;
  background: transparent;
}
.mobile .topic-columns { grid-template-columns: 1fr; gap: 12px; padding: 6px 0 16px; }
.mobile .topic-group { display: grid; grid-template-columns: repeat(2, 1fr); padding: 0; border: none; }
.mobile .group-name { grid-column: 1 / -1; margin: 0; }
.mobile .topic-panel a { min-height: 44px; padding: 6px 8px; }
.mobile .topic-panel .all-topics { padding: 10px 0; }
</style>
