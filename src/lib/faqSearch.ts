import { FAQ_GROUPS, SERVICE_FAQS } from '../data/faqs';
import { SERVICES } from '../data/margoData';
import type { Faq } from '../types';

/** Words that should find each other: typing any one of a row also looks for the rest of it. */
const RELATED: string[][] = [
  ['children', 'child', 'kid', 'kids', 'son', 'daughter', 'minor', 'baby'],
  ['education', 'school', 'college', 'study', 'studies', 'fees'],
  ['sip', 'sips', 'step up', 'stepup', 'monthly investment', 'monthly investing'],
  ['itr', 'income tax', 'tax return', 'return filing', 'tax filing'],
  ['tax', 'taxation', 'taxes'],
  ['insurance', 'policy', 'policies', 'cover', 'coverage'],
  ['health insurance', 'mediclaim', 'medical', 'hospital', 'top up'],
  ['life insurance', 'lic', 'term plan'],
  ['mutual fund', 'mutual funds', 'mf', 'fund', 'funds'],
  ['invest', 'investing', 'investment', 'investments', 'investor', 'investors'],
  ['fees', 'charges', 'cost', 'commission', 'commissions', 'compensated', 'paid', 'compensation'],
  ['parents', 'parent', 'mother', 'father', 'senior citizen'],
  ['job', 'employer', 'employment', 'company', 'office', 'corporate'],
  ['risk', 'risks', 'guarantee', 'guaranteed', 'returns'],
  ['shares', 'stock', 'stocks', 'equity', 'tips'],
  ['documents', 'papers', 'paperwork', 'form 16', 'pan', 'aadhaar', 'documentation'],
  ['notice', 'notices', 'demand'],
  ['regime', 'old regime', 'new regime', 'slab', 'slabs'],
  ['claim', 'claims', 'settlement'],
  ['contact', 'connect', 'whatsapp', 'phone', 'email', 'begin', 'start', 'appointment', 'consultation', 'meeting'],
  ['wealth', 'savings', 'saving', 'save', 'corpus'],
  ['beginner', 'beginners', 'first time', 'new investor'],
];

const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'do', 'does', 'i', 'my', 'me', 'can', 'for', 'of', 'to', 'in', 'on', 'and', 'or', 'how', 'what', 'which', 'you', 'your', 'with', 'should', 'about', 'it', 'be', 'if', 'when', 'ka', 'ke', 'ki', 'hai']);

const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9₹]+/g, ' ')
    .trim();

/** Phrase starts at a word boundary: "sip" finds "SIPs" but not "gossip". */
const has = (text: string, term: string) => (' ' + text).includes(' ' + term);

const alternatives = (term: string) => [
  term,
  ...RELATED.filter((row) => row.includes(term) || (term.length >= 4 && row.some((w) => w.startsWith(term)))).flat(),
];

export type Hit = Faq & { n?: number };

const entry = (f: Faq, group: string, n?: number) => ({ ...f, n, inQ: clean(f.q), all: clean(f.q + ' ' + f.a + ' ' + group) });
type Entry = ReturnType<typeof entry>;

let count = 0;
const GENERAL: Entry[] = FAQ_GROUPS.flatMap((g) => g.items.map((f) => entry(f, g.title, ++count)));

/** Questions that live on the service pages, searched as well. */
const ON_SERVICE_PAGES = SERVICES.filter((s) => SERVICE_FAQS[s.id]).map((s) => ({
  id: s.id,
  title: s.title,
  entries: SERVICE_FAQS[s.id].flatMap((g) => g.items.map((f) => entry(f, g.title))),
}));

/** Every word must match, as itself or a related word. Exact words rank first, questions above answers. */
function match(entries: Entry[], query: string): Hit[] {
  const q = clean(query);
  if (!q) return [];
  const words = q.split(' ').filter((w) => !STOP.has(w));
  const terms = words.length ? words : [q];
  return entries.map((f) => {
    if (has(f.inQ, q)) return { f, score: 100 };
    let score = 0;
    for (const t of terms) {
      if (has(f.inQ, t)) score += 10;
      else if (has(f.all, t)) score += 5;
      else if (alternatives(t).some((w) => has(f.inQ, w))) score += 3;
      else if (alternatives(t).some((w) => has(f.all, w))) score += 1;
      else return { f, score: 0 };
    }
    return { f, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ f }) => ({ q: f.q, a: f.a, n: f.n }));
}

export const searchFaqs = (query: string) => match(GENERAL, query);

export const searchServiceFaqs = (query: string) =>
  ON_SERVICE_PAGES.map((s) => ({ id: s.id, title: s.title, hits: match(s.entries, query) })).filter((s) => s.hits.length > 0);
