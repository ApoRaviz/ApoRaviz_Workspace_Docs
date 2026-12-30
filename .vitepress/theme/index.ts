import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { defineAsyncComponent, onMounted, onUnmounted } from 'vue';
import KnowledgeHome from './KnowledgeHome.vue';
import TopicMenu from './TopicMenu.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('KnowledgeHome', KnowledgeHome);
    app.component('TopicMenu', TopicMenu);
    app.component('VolumeLab', defineAsyncComponent(() => import('./VolumeLab.vue')));
    app.component('HealthLab', defineAsyncComponent(() => import('./HealthLab.vue')));
    app.component('SessionLab', defineAsyncComponent(() => import('./SessionLab.vue')));
    app.component('TransactionLab', defineAsyncComponent(() => import('./TransactionLab.vue')));
    app.component('BranchLab', defineAsyncComponent(() => import('./BranchLab.vue')));
    app.component('RequestLab', defineAsyncComponent(() => import('./RequestLab.vue')));
    app.component('NetworkLab', defineAsyncComponent(() => import('./NetworkLab.vue')));
    app.component('PermissionLab', defineAsyncComponent(() => import('./PermissionLab.vue')));
    app.component('RaceLab', defineAsyncComponent(() => import('./RaceLab.vue')));
    app.component('IndexLab', defineAsyncComponent(() => import('./IndexLab.vue')));
    app.component('RateLab', defineAsyncComponent(() => import('./RateLab.vue')));
    app.component('UndoLab', defineAsyncComponent(() => import('./UndoLab.vue')));
  },
  setup() {
    let frame = 0;
    let opener: HTMLButtonElement | null = null;
    const rememberOpener = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.closest('.VPLocalSearchBox')
        && event.relatedTarget instanceof HTMLButtonElement) opener = event.relatedTarget;
    };
    // VitePress 1.6 local search can leave focus on body after Escape.
    const restoreSearchFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !(event.target instanceof Element)
        || !event.target.closest('.VPLocalSearchBox')) return;
      frame = requestAnimationFrame(() => {
        if (!document.querySelector('.VPLocalSearchBox') && document.activeElement === document.body) {
          const target = opener?.isConnected && opener.matches('.library-search') ? opener
            : document.querySelector<HTMLButtonElement>('.DocSearch-Button');
          target?.focus();
          opener = null;
        }
      });
    };
    onMounted(() => {
      document.addEventListener('focusin', rememberOpener);
      document.addEventListener('keydown', restoreSearchFocus, true);
    });
    onUnmounted(() => {
      document.removeEventListener('focusin', rememberOpener);
      document.removeEventListener('keydown', restoreSearchFocus, true);
      cancelAnimationFrame(frame);
    });
  },
} satisfies Theme;
