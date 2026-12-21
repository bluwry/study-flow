import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { useT } from './i18n';
import { savePlace } from './lessonPlace';

// The headings a reader steers by: lesson sections, Key points and Practice, and exam exercises.
// Headings inside Practice, answers and visuals are left out so the list stays short.
const HEADINGS = '.lesson h3, h2.section-title, h2.exercise-title';
const SKIP = '.practice .lesson, details, .lesson-cta, .visual, .stepper, .outline';

/**
 * Shows where you are on a long lesson or exam. On a phone it is a thin bar that sticks to the top of the
 * screen with the current part and a progress line, and opens into the list of parts. On a wide screen the
 * list sits beside the text and follows you down the page. Tapping a part jumps to it.
 */
type Entry = { title: string; kind: string; idea?: string };

export function Outline({ root, placeOf }: { root: RefObject<HTMLElement | null>; placeOf?: string }) {
  const t = useT();
  const [entries, setEntries] = useState<Entry[]>([]);
  const titles = entries.map((e) => e.title);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const heads = useRef<HTMLElement[]>([]);
  // When this page opened. A place is only remembered after a few seconds, so the scroll left over from the
  // page before, or a quick look, does not count as reading.
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, [placeOf]);

  // Collect the headings now and again whenever the page content changes (lesson loads, level switch).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    let last = '';
    const collect = () => {
      const found = [...el.querySelectorAll<HTMLElement>(HEADINGS)].filter((h) => !h.parentElement?.closest(SKIP));
      heads.current = found;
      // Lesson headings carry their kind and idea number (core/lessonParts.ts); Key points and Practice are "after".
      const next = found.map((h): Entry => ({
        title: h.textContent?.trim() ?? '',
        kind: h.closest('.lesson-main') ? (h.dataset.kind ?? '') : h.matches('h2.section-title') ? 'after' : '',
        idea: h.closest('.lesson-main') ? h.dataset.idea : undefined,
      }));
      const sig = next.map((e) => `${e.kind}|${e.title}`).join('\n');
      if (sig !== last) { last = sig; setEntries(next); }
    };
    const mo = new MutationObserver((records) => {
      if (records.every((r) => (r.target as Element).closest?.('.outline'))) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(collect);
    });
    mo.observe(el, { childList: true, subtree: true });
    collect();
    return () => { mo.disconnect(); cancelAnimationFrame(frame); };
  }, [root]);

  // Follow the scroll: the current part is the last heading above the top fifth of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.2;
      let i = 0;
      heads.current.forEach((h, n) => { if (h.getBoundingClientRect().top <= line) i = n; });
      setActive(i);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(p);
      // Remember the part you reached, so the lesson map can offer to take you back. The end of the page clears it.
      if (placeOf && heads.current.length && Date.now() - opened.current > 3000) {
        const level = root.current?.querySelector<HTMLElement>('.lesson-main')?.dataset.level ?? 'standard';
        if (p >= 0.96) savePlace(placeOf, level, undefined);
        else if (i > 0) savePlace(placeOf, level, heads.current[i].textContent?.trim());
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [entries, placeOf, root]);

  if (titles.length < 3) return null;
  const go = (i: number) => {
    heads.current[i]?.scrollIntoView({ block: 'start' });
    setOpen(false);
  };
  return (
    <nav className={open ? 'outline outline-open' : 'outline'} aria-label={t('On this page')}>
      <div className="outline-inner">
        <button type="button" className="outline-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="outline-count">{t('Part {n} of {total}', { n: active + 1, total: titles.length })}</span>
          <Mark entry={entries[active]} />
          <span className="outline-current">{titles[active]}</span>
          <span className="outline-chevron" aria-hidden="true">›</span>
        </button>
        <p className="outline-title">{t('On this page')}</p>
        <span className="outline-progress" aria-hidden="true"><span style={{ '--p': progress } as CSSProperties} /></span>
        <ol className="outline-list">
          {entries.map((e, i) => (
            <li key={i} className={e.kind === 'after' && entries[i - 1]?.kind !== 'after' ? 'outline-after' : undefined}>
              <button type="button" className={i === active ? 'outline-link outline-on' : 'outline-link'} aria-current={i === active ? 'location' : undefined} onClick={() => go(i)}>
                <Mark entry={e} />
                <span>{e.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/** A numbered badge for an idea of the lesson, or a small coloured dot for a worked example, a summary and so on. */
function Mark({ entry }: { entry?: Entry }) {
  if (!entry?.kind || entry.kind === 'after') return null;
  if (entry.idea) return <span className="outline-n" aria-hidden="true">{entry.idea}</span>;
  return <span className={`outline-dot outline-dot-${entry.kind}`} aria-hidden="true" />;
}
