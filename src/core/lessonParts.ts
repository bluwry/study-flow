/**
 * A rehype step for lesson Markdown. It gives the page a visible shape without changing any lesson file:
 * - every `###` heading and what follows it becomes a <section class="part part-KIND">, so worked examples,
 *   exam recipes, common mistakes and one-line summaries can each look different (see index.css);
 * - an ordinary section (one idea of the lesson) is numbered 1, 2, 3 in reading order, so a long lesson reads as
 *   a short list of ideas and the outline can say which one you are on;
 * - a paragraph that defines a term ("A **lifeline** is ...", "Un **cookie** est ...") is marked as a definition;
 * - a paragraph that opens with a short bold label ("Task.", "Step 2:", "Question 1.", "Check the result.")
 *   marks that label, so the steps of a solution are easy to find.
 * Headings are matched in English and French, as WRITING.md names them.
 */

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };

export const partKinds: [string, RegExp][] = [
  ['worked', /^(worked example|exemple (résolu|corrigé)|exam-style exercise|second exam-style exercise|exercice type examen)/i],
  ['example', /^(exam example|exemple d'examen|example|exemple)\b/i],
  ['check', /^(check yourself|vérifie-toi)/i],
  ['definition', /^(definitions?|définitions?)\b/i],
  ['recipe', /^(exam recipe|méthode pour l'examen)/i],
  ['mistakes', /^(common mistakes|mistakes students make|erreurs (fréquentes|des étudiants))/i],
  ['summary', /^(in one sentence|en une phrase|remember this|à retenir)/i],
  ['goals', /^(what you will be able to do|ce que tu sauras faire)/i],
  ['step', /^(step|étape)\s*\d+/i],
];

const kinds = partKinds;

/** The kind of a lesson part from its heading text, or '' for an ordinary part that teaches one idea. */
export const kindOf = (heading: string) => kinds.find(([, re]) => re.test(heading.trim()))?.[0] ?? '';

const text = (n: Node): string => n.value ?? (n.children ?? []).map(text).join('');

function addClass(n: Node, ...names: string[]) {
  const p = (n.properties ??= {});
  const now = Array.isArray(p.className) ? (p.className as string[]) : typeof p.className === 'string' ? [p.className] : [];
  p.className = [...now, ...names];
}

/** Marks the bold label that opens a paragraph, if it is short and ends like a label. */
function markLead(p: Node) {
  const first = (p.children ?? []).find((c) => !(c.type === 'text' && !c.value?.trim()));
  if (first?.type !== 'element' || first.tagName !== 'strong') return;
  const label = text(first).trim();
  const named = /^(step|étape|question|q\d|task|énoncé|exercise|exercice|check|vérif|answer|réponse|solution)\b/i.test(label);
  // French puts the colon after the bold word: "**Question** : ...".
  const kids = p.children ?? [];
  const after = kids[kids.indexOf(first) + 1];
  const endsLikeLabel = /[.:]$/.test(label) || (after?.type === 'text' && /^\s*:/.test(after.value ?? ''));
  if (label.length > (named ? 110 : 48) || !endsLikeLabel) return;
  const kind = /^(check|vérif|answer|réponse|result|résultat)/i.test(label) ? 'lead-check'
    : /^(question|q\d|task|énoncé|exercise|exercice|text\b|texte)/i.test(label) ? 'lead-q' : '';
  addClass(first, 'lead', ...(kind ? [kind] : []));
  if (kind === 'lead-q') addClass(p, 'lead-q-para');
}

// "A **lifeline** is a dashed line", "**Bubble sort** means ...", "Un **cookie** est ...". Not "is like" or
// "est comme": that is a comparison, not a definition.
const DEF_START = /^\s*((an?|the|un|une|le|la|les|l')\s*)?$/i;
const DEF_VERB = /^\s*(\([^)]{1,40}\)\s*)?(is|are|means|est|sont|désigne|signifie)\s+(?!like\b|comme\b)/i;

/** Marks a paragraph that opens by defining a bold term. */
function markDefinition(p: Node) {
  const kids = p.children ?? [];
  const i = kids.findIndex((c) => c.type === 'element' && c.tagName === 'strong');
  if (i < 0 || i > 1) return;
  const before = kids.slice(0, i);
  if (!before.every((c) => c.type === 'text' && DEF_START.test(c.value ?? ''))) return;
  const after = kids[i + 1];
  if (after?.type !== 'text' || !DEF_VERB.test(after.value ?? '') || text(kids[i]).length > 48) return;
  addClass(p, 'def');
}

function walk(n: Node) {
  for (const c of n.children ?? []) {
    if (c.type !== 'element') continue;
    if (c.tagName === 'p') { markLead(c); markDefinition(c); }
    // Code, maths and diagrams never hold labels worth marking.
    if (c.tagName !== 'pre' && c.tagName !== 'code') walk(c);
  }
}

export function rehypeLessonParts() {
  return (tree: Node) => {
    walk(tree);
    const out: Node[] = [];
    let part: Node | undefined;
    let idea = 0;
    for (const c of tree.children ?? []) {
      if (c.type === 'element' && c.tagName === 'h3') {
        const kind = kindOf(text(c));
        // The heading carries its kind and idea number, so the outline and the lesson map can show them.
        const props = (c.properties ??= {});
        props.dataKind = kind || 'idea';
        if (!kind) props.dataIdea = String(++idea);
        part = { type: 'element', tagName: 'section', properties: { className: ['part', `part-${kind || 'idea'}`] }, children: [c] };
        out.push(part);
      } else if (c.type === 'element' && (c.tagName === 'h2' || c.tagName === 'hr')) {
        part = undefined;
        out.push(c);
      } else if (part) part.children!.push(c);
      else out.push(c);
    }
    tree.children = out;
  };
}
