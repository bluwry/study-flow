/**
 * Where you stopped reading a lesson: the heading of the last part you reached, saved on this device for each
 * lesson and version (regular or step by step). It is cleared once you reach the end of the page.
 */
const KEY = 'study-flow:lesson-place';
const MAX = 60;

type Places = Record<string, { title: string; at: number }>;

function load(): Places {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Places;
  } catch {
    return {};
  }
}

const keyOf = (topic: string, level: string) => `${topic}:${level}`;

export function savedPlace(topic: string, level: string): string | undefined {
  return load()[keyOf(topic, level)]?.title;
}

export function savePlace(topic: string, level: string, title: string | undefined) {
  const all = load();
  const k = keyOf(topic, level);
  if (title === undefined) {
    if (!(k in all)) return;
    delete all[k];
  } else {
    if (all[k]?.title === title) return;
    all[k] = { title, at: Date.now() };
    // Keep the newest few, so the list never grows without end.
    const keys = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
    for (const old of keys.slice(MAX)) delete all[old];
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: the place is simply not remembered.
  }
}

/** The heading on the page with this exact text, among the headings the outline steers by. */
export function findPlace(title: string): HTMLElement | undefined {
  return [...document.querySelectorAll<HTMLElement>('.lesson-main h3, h2.section-title')].find((h) => h.textContent?.trim() === title);
}
