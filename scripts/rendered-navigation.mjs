// Check the rendered default theme independently of pageNavigation and lessonPager.
function links(html, url) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map(([, href]) => new URL(href, url))
    .filter(link => !link.hash)
    .map(link => link.pathname);
}

export function checkRenderedPage(html, route, base, section, syllabus, chapters) {
  const errors = [];
  const url = new URL(route.slice(1), 'https://docs.invalid' + base);
  const absolute = path => base + path.slice(1);
  const expected = chapters.map(absolute);
  const sidebar = html.match(/<aside class="VPSidebar\b[^>]*>([\s\S]*?)<\/aside>/)?.[1] ?? '';
  function compare(label, actual, wanted) {
    if (actual.join('\n') !== wanted.join('\n')) {
      errors.push(route + ' ' + label + ': expected ' + JSON.stringify(wanted)
        + ', got ' + JSON.stringify(actual));
    }
  }
  const destinations = links(sidebar, url);
  if (!destinations.includes(absolute(route))) {
    errors.push(route + ' sidebar: page has no entry in its own section');
  }
  if (!destinations.includes(absolute(section))) {
    errors.push(route + ' sidebar: missing overview ' + section);
  }
  if (chapters.length) {
    const group = sidebar.split('>บทเรียนตามลำดับ</h3>')[1]?.split('</section>')[0] ?? '';
    compare('sidebar', links(group, url), expected);
  }
  if (route === syllabus) {
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    const items = [...main.matchAll(/<(ol|table)\b[^>]*>([\s\S]*?)<\/\1>/g)]
      .flatMap(([, , list]) => links(list, url)).filter(link => expected.includes(link));
    compare('syllabus', items, expected);
  }
  const i = chapters.indexOf(route);
  const start = route === section || route === syllabus;
  const prev = i > 0 ? expected[i - 1] : null;
  const next = start ? expected[0] : i >= 0 ? expected[i + 1] : null;
  for (const [direction, target] of Object.entries({ prev, next })) {
    const anchors = [...html.matchAll(/<a class="[^"]*\bpager-link (prev|next)"[^>]*>/g)]
      .filter(([, kind]) => kind === direction).map(([tag]) => tag);
    compare(direction, anchors.flatMap(tag => links(tag, url)), target ? [target] : []);
  }
  return errors;
}
