import { readFileSync, globSync } from 'node:fs';
import { readTopicGroups } from './topic-groups.mts';
import { dayInBangkok, parseLesson } from './reviews.mts';

export function readLessons() {
  const groups = readTopicGroups(readFileSync('topics.md', 'utf8'));
  const roots = groups.flatMap(group => group.links.map(link => link.href.split('/')[1]));
  const today = dayInBangkok();
  return globSync([...new Set(roots)].map(root => root + '/**/*.md'))
    .map(path => path.replaceAll('\\', '/')).sort().map(file => {
      const lesson = parseLesson(file, readFileSync(file, 'utf8'));
      if ([lesson.created, lesson.updated, ...lesson.reviews.map(r => r.checked)].some(d => d && d > today))
        throw new Error(file + ': future date recorded as an event');
      return lesson;
    });
}
