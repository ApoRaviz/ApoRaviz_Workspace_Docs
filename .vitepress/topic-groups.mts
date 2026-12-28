export type TopicGroup = {
  name: string;
  links: { name: string; href: string }[];
};

// In topics.md a bold first cell introduces a topic. Further links are reading aids.
export function readTopicGroups(markdown: string): TopicGroup[] {
  const groups: TopicGroup[] = [];
  const paths = new Set<string>();
  let heading = '';
  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith('## ')) heading = line.slice(3).trim();
    if (!/^\|\s*\*\*/.test(line)) continue;

    const [, title, start] = line.split('|');
    const name = title.match(/^\s*\*\*(.+?)\*\*/)?.[1]?.trim();
    const href = start?.match(/^\s*\[[^\]]+\]\(\.(\/(?:[\w-]+\/)+)\)/)?.[1];
    if (!heading || !name || !href) throw new Error('topics.md: invalid topic row ' + line);
    if (paths.has(href)) throw new Error('topics.md: duplicate topic ' + href);
    paths.add(href);

    let group = groups.at(-1);
    if (group?.name !== heading) {
      group = { name: heading, links: [] };
      groups.push(group);
    }
    group.links.push({ name, href });
  }
  if (!groups.length) throw new Error('topics.md: no topic groups');
  return groups;
}
