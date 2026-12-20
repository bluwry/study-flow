/**
 * A small line drawing for each course, so a list of courses can be scanned by shape, not only by title.
 * All drawn for Study Flow on a 24 by 24 grid, in the text colour of the theme.
 * A course picks one with "icon:" in its subject.yaml; otherwise the list below decides, then a plain book.
 */
export const glyphs: Record<string, string> = {
  database: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  graph: 'M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 6h8M7 7.8l4 8.4M17 7.8l-4 8.4',
  network: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  compile: 'M4 6h7M4 10h5M4 14h7M4 18h4M14 12h6M17 9l3 3-3 3',
  web: 'M3 5h18v14H3zM3 9h18M6 7h.5M9 7h.5',
  dice: 'M5 5h14v14H5zM9 9h.5M15 15h.5M12 12h.5M15 9h.5M9 15h.5',
  sigma: 'M17 5H7l6 7-6 7h10',
  automaton: 'M6 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9.5 12h5M13 10.5l1.5 1.5-1.5 1.5',
  logic: 'M4 18l5-12 5 12M15 9h5v4',
  business: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  chart: 'M4 20h16M7 16v-5M12 16V7M17 16v-8',
  law: 'M12 4v16M8 20h8M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z',
  uml: 'M3 4h8v6H3zM13 14h8v6h-8zM7 10v7h6',
  chip: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  wave: 'M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0M3 20h18',
  spark: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z',
  test: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4',
  media: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  speech: 'M4 5h16v10H9l-5 4z',
  flow: 'M9 3h6v4H9zM12 7v3M12 10l-6 4M12 10l6 4M3 14h6v5H3zM15 14h6v5h-6z',
  loop: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
};

const byCourse: Record<string, keyof typeof glyphs> = {
  database: 'database', 'l1-database-fundamentals': 'database', 'data-warehouse': 'database',
  'graph-optimization': 'graph', networking: 'network', 'l1-network-fundamentals': 'network',
  java: 'code', python: 'code', 'l1-python': 'code', 'l1-programming-workshop-1': 'code',
  compilation: 'compile', 'web-development': 'web', probability: 'dice',
  'l1-algebra-1': 'sigma', 'l1-algebra-2': 'sigma', 'l1-analysis-1': 'sigma',
  'language-theory': 'automaton', 'l1-formal-logic': 'logic',
  'business-management': 'business', 'enterprise-systems': 'business', 'business-intelligence': 'chart',
  'computer-law': 'law', 'uml-design': 'uml', 'operating-systems': 'chip', 'l1-operating-systems': 'chip',
  'system-modeling': 'wave', 'artificial-intelligence': 'spark', 'software-testing': 'test',
  'l1-multimedia': 'media', 'multimedia-indexing': 'media', 'l1-english-1': 'speech', 'l1-communication-1': 'speech',
  algorithms: 'flow', 'l1-algorithms-data-structures': 'flow', 'digital-business-transformation': 'loop',
};

/** The icon name for a course: its own "icon:" first, then the list above. Undefined means the plain book. */
export function iconOf(s: { id: string; meta?: Record<string, unknown> }) {
  const own = typeof s.meta?.icon === 'string' ? s.meta.icon : undefined;
  return own && own in glyphs ? own : byCourse[s.id];
}

