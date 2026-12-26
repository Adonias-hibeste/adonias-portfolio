import { knowledge, type Chunk } from "./knowledge";

/**
 * Small, dependency-free BM25 retriever over the knowledge base.
 * Keywords are weighted higher than body text so short questions
 * ("rates?", "time zone?") land on the right passage.
 */

const STOP = new Set(
  "a an and are as at be by can could did do does for from has have he her him his how i if in is it its me my of on or our please should so tell than that the their them there they this to us was we what when where which who why will with would you your about any know knows".split(" "),
);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9+\-\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^-+|-+$/g, ""))
    .filter((t) => t && !STOP.has(t))
    .map(stem);
}

function stem(t: string) {
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 4 && t.endsWith("ing")) return t.slice(0, -3);
  if (t.length > 4 && /(x|z|ch|sh|ss)es$/.test(t)) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  if (t.length > 4 && t.endsWith("ed")) return t.slice(0, -2);
  return t;
}

type Doc = { chunk: Chunk; tf: Map<string, number>; len: number; keys: Set<string> };

const KEYWORD_WEIGHT = 3;

const docs: Doc[] = knowledge.map((chunk) => {
  const tf = new Map<string, number>();
  const add = (tok: string, w: number) => tf.set(tok, (tf.get(tok) ?? 0) + w);
  for (const t of tokenize(`${chunk.title} ${chunk.text}`)) add(t, 1);
  for (const k of chunk.keywords ?? []) for (const t of tokenize(k)) add(t, KEYWORD_WEIGHT);
  let len = 0;
  tf.forEach((v) => (len += v));
  const keys = new Set((chunk.keywords ?? []).flatMap((k) => tokenize(k)));
  return { chunk, tf, len, keys };
});

const avgLen = docs.reduce((s, d) => s + d.len, 0) / docs.length;
const df = new Map<string, number>();
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);

function idf(t: string) {
  const n = df.get(t) ?? 0;
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
}

export type Hit = { chunk: Chunk; score: number; keywordHits: number };

/** Extra weight when a question word is one of the chunk's declared keywords. */
const KEYWORD_BONUS = 1.5;

export function retrieve(query: string, k = 3): Hit[] {
  const q = Array.from(new Set(tokenize(query)));
  if (q.length === 0) return [];
  const k1 = 1.4;
  const b = 0.6;
  return docs
    .map((d) => {
      let score = 0;
      let keywordHits = 0;
      for (const t of q) {
        const f = d.tf.get(t);
        if (!f) continue;
        score += idf(t) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
        if (d.keys.has(t)) {
          score += KEYWORD_BONUS * idf(t);
          keywordHits++;
        }
      }
      return { chunk: d.chunk, score, keywordHits };
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

/** Below this score we treat the question as not covered by the knowledge base. */
export const MIN_SCORE = 1.2;
/** A match with no keyword hit must score at least this much to count. */
const MIN_SCORE_NO_KEYWORD = 4;

/** True when the best hit is strong enough to answer from. */
export function isAnswerable(hit: Hit | undefined): hit is Hit {
  if (!hit) return false;
  return hit.keywordHits > 0 ? hit.score >= MIN_SCORE : hit.score >= MIN_SCORE_NO_KEYWORD;
}
