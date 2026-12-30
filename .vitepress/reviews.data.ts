import { defineLoader } from 'vitepress';
import { readLessons } from './review-files.mts';
import { dayInBangkok, type Lesson } from './reviews.mts';

declare const data: { built: string; lessons: Lesson[] };
export { data };

export default defineLoader({
  watch: ['../topics.md', '../*/**/*.md', '!../node_modules/**', '!../.vitepress/**'],
  load() {
    return { built: dayInBangkok(), lessons: readLessons() };
  },
});
