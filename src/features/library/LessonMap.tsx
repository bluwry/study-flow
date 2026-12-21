import { useEffect, useState } from 'react';
import { kindOf } from '../../core/lessonParts';
import { RichText } from '../../core/RichText';
import { useT } from '../../core/i18n';
import { findPlace, savedPlace } from '../../core/lessonPlace';

type Part = { title: string; kind: string; body: string; index: number };

/** The ### parts of a lesson in reading order, with their kind and text. Code blocks are skipped, so a "###" inside code is not a heading. */
function partsOf(md: string): Part[] {
  const parts: Part[] = [];
  let fence = '';
  let cur: Part | undefined;
  for (const line of md.split('\n')) {
    const f = /^\s*(```+|~~~+)/.exec(line);
    if (f) fence = fence ? (f[1].startsWith(fence) ? '' : fence) : f[1];
    const h = !fence && !f ? /^###\s+(.+?)\s*#*\s*$/.exec(line) : null;
    if (h) {
      cur = { title: h[1], kind: kindOf(h[1].replace(/[*_`]/g, '')) || 'idea', body: '', index: parts.length };
      parts.push(cur);
    } else if (!fence && /^#{1,2}\s/.test(line)) cur = undefined;
    else if (cur) cur.body += line + '\n';
  }
  return parts;
}

const EXAM_KINDS = ['worked', 'example', 'recipe', 'mistakes'];
const FIRST = 5;

/**
 * A short map at the top of a lesson: its main idea in one sentence, the ideas it teaches in order (numbered like
 * the headings below), the parts that train you for the exam, and a way back to where you stopped last time.
 * Everything comes from the lesson's own headings, so no lesson file needs to change.
 */
export function LessonMap({ md, topicId, level }: { md: string; topicId: string; level: string }) {
  const t = useT();
  const [all, setAll] = useState(false);
  const [resume, setResume] = useState<string>();
  const parts = partsOf(md);
  // What the lesson teaches, in reading order: its numbered ideas and any "Step n" parts.
  const ideas = parts.filter((p) => p.kind === 'idea');
  const list = parts.filter((p) => p.kind === 'idea' || p.kind === 'step');
  // A step-by-step lesson is all steps: there the step's own number goes in the badge.
  const isSteps = ideas.length === 0;
  const exam = parts.filter((p) => EXAM_KINDS.includes(p.kind));
  const big = parts.find((p) => p.kind === 'summary' && /^(in one sentence|en une phrase)/i.test(p.title))?.body.trim();

  // The place you reached last time, if that heading is still on the page (the other version may be open).
  useEffect(() => {
    const place = savedPlace(topicId, level);
    const frame = requestAnimationFrame(() => setResume(place && findPlace(place) ? place : undefined));
    return () => cancelAnimationFrame(frame);
  }, [topicId, level, md]);

  if (list.length + exam.length < 3) return null;
  const go = (i: number) => {
    const heads = document.querySelectorAll<HTMLElement>('.lesson-main > .part > h3');
    heads[i]?.scrollIntoView({ block: 'start' });
  };
  const shown = all ? list : list.slice(0, FIRST);
  return (
    <section className="lesson-map" aria-label={t('In this lesson')}>
      <h2 className="map-title">{t('In this lesson')}</h2>
      {big && (
        <div className="map-big">
          <p className="map-label">{t('The main idea')}</p>
          <RichText>{big}</RichText>
        </div>
      )}
      {resume && (
        <button type="button" className="map-resume" onClick={() => findPlace(resume)?.scrollIntoView({ block: 'start' })}>
          <span className="map-resume-label">{t('Pick up where you stopped')}</span>
          <span className="map-resume-title">{resume}</span>
          <span className="menu-chevron" aria-hidden="true">›</span>
        </button>
      )}
      {list.length > 0 && (
        <div className="map-order">
          <p className="map-label">{t('The lesson, in order')}</p>
          <ol className="map-ideas">
            {shown.map((p) => {
              const m = isSteps ? /^(?:step|étape)\s*(\d+)\s*[:.]?\s*(.*)$/i.exec(p.title) : null;
              const n = p.kind === 'idea' ? String(ideas.indexOf(p) + 1) : m?.[1];
              return (
                <li key={p.index}>
                  <button type="button" className="map-link" onClick={() => go(p.index)}>
                    {n ? <span className="map-n" aria-hidden="true">{n}</span> : <span className="map-dot map-dot-step" aria-hidden="true" />}
                    <span className="map-text"><RichText>{m?.[2] || p.title}</RichText></span>
                  </button>
                </li>
              );
            })}
          </ol>
          {list.length > FIRST && (
            <button type="button" className="text-button map-more" aria-expanded={all} onClick={() => setAll(!all)}>
              {all ? t('Show fewer') : t('Show all {n}', { n: list.length })}
            </button>
          )}
        </div>
      )}
      {exam.length > 0 && (
        <>
          <p className="map-label">{t('For the exam')}</p>
          <ul className="map-exam">
            {exam.map((p) => (
              <li key={p.index}>
                <button type="button" className={`map-link map-kind-${p.kind}`} onClick={() => go(p.index)}>
                  <span className="map-dot" aria-hidden="true" />
                  <span className="map-text"><RichText>{p.title}</RichText></span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
