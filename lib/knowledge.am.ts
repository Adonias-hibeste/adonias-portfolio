import { getCaseStudies, getProfile } from "./content";
import { ownProducts } from "./knowledge";

/**
 * The assistant's answers in Amharic, one for each passage of lib/knowledge.ts, by the same id.
 * They are written by hand, in content/profile.am.md and in the `assistant` line of content/case-studies/am/,
 * and say the same as the English passages. The owner must read and approve them.
 * The free model behind the English answers writes poor Amharic, so on the Amharic pages the assistant
 * answers with these passages. Set LLM_MODEL_AM to a model that writes good Amharic to have it write the answers.
 */
const names = (items: typeof ownProducts) => items.map((s) => s.title).join("፣ ");
const aiProducts = ownProducts.filter((s) => s.categories.includes("ai-agents"));

/** The general passages name his own products too. */
const additions: Record<string, string> = {
  shipped: ownProducts.length > 0 ? ` የራሱ ምርቶች፦ ${names(ownProducts)}።` : "",
  ai: aiProducts.length > 0 ? ` በAI የሚሠሩ የራሱ ምርቶች፦ ${names(aiProducts)}።` : "",
};

const answers = new Map<string, string>([
  ...getProfile("am").map((p): [string, string] => [p.id, p.text + (additions[p.id] ?? "")]),
  ...getCaseStudies("am")
    .filter((s) => s.assistant && !s.confidential)
    .map((s): [string, string] => [
      `project-${s.slug}`,
      `${s.title} (${s.client}፣ ${s.location})። ሚና፦ ${s.role}፣ ${s.period}። ${s.assistant} ቴክኖሎጂዎች፦ ${s.stack.join("፣ ")}።`,
    ]),
]);

/** The Amharic answer for a passage, or null when it has none: a project that is written only in English. */
export function answerAm(id: string): string | null {
  return answers.get(id) ?? null;
}

const SOURCE_LABELS: Record<string, string> = {
  "CV · Experience": "CV · የሥራ ልምድ",
  "CV · Skills": "CV · ክህሎቶች",
  "CV · Education": "CV · ትምህርት",
  "Project write-ups": "የፕሮጀክት ማብራሪያዎች",
  Contact: "ያግኙኝ",
  "How he works": "የአሠራር ሂደት",
  "Upwork and client reviews": "Upwork እና የደንበኛ አስተያየቶች",
  "Questions clients ask": "ደንበኞች የሚጠይቋቸው ጥያቄዎች",
};

/** The name of a source on the Amharic pages, for example "CV · Skills" or "Doulado case study". */
export function sourceLabelAm(source: string) {
  return SOURCE_LABELS[source] ?? source.replace(/^(.+) case study$/, "የ$1 ማብራሪያ");
}
