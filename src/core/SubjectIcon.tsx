import { icons } from './icons';
import { glyphs } from './subjectIcons';

/** The course icon in a small tinted square. Decorative: the title next to it says the same thing. */
export function SubjectIcon({ name, size = 'normal' }: { name?: string; size?: 'normal' | 'large' }) {
  const d = name ? glyphs[name] : undefined;
  return (
    <span className={size === 'large' ? 'subject-icon subject-icon-large' : 'subject-icon'} aria-hidden="true">
      {d ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
      ) : icons.courses}
    </span>
  );
}
