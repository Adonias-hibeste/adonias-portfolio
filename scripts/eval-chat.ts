/**
 * Retrieval eval for the "Ask me" assistant.
 * Each case is a real visitor-style question and the passage that must be retrieved first.
 * Run: npm run eval
 */
import { knowledge } from "../lib/knowledge";
import { isAnswerable, projectOf, retrieve } from "../lib/retrieval";
import { englishSearchWords, hasAmharic } from "../lib/retrieval.am";

type Case = { q: string; expect: string | string[] | null };

const cases: Case[] = [
  { q: "What has he shipped?", expect: "shipped" },
  { q: "Does he build AI agents?", expect: "ai" },
  { q: "Has he built a RAG system?", expect: "ai" },
  { q: "Is he available for a new project?", expect: "availability" },
  { q: "Can I hire him?", expect: "availability" },
  { q: "Which time zone is he in?", expect: "location" },
  { q: "Where is he based?", expect: "location" },
  { q: "Has he used Firebase?", expect: "realtime" },
  { q: "What's his tech stack?", expect: "stack" },
  { q: "Does he know TypeScript and Node.js?", expect: "stack" },
  { q: "How much does he charge?", expect: "pricing" },
  { q: "What are his rates?", expect: "pricing" },
  { q: "Where did he study?", expect: "education" },
  { q: "How can I contact him?", expect: "contact" },
  { q: "Tell me about Doulado", expect: "project-doulado" },
  { q: "What did he do at Hababond?", expect: "project-hababond" },
  { q: "Tell me about Sefere Social", expect: "project-sefere-social" },
  { q: "What is Sefere Theme Studio?", expect: "project-sefere-theme-studio" },
  { q: "What did he do at Dopebase?", expect: "dopebase" },
  { q: "Does he do Flutter?", expect: "mobile" },
  { q: "Does he know Flutter?", expect: "mobile" },
  { q: "Do you know a good restaurant?", expect: null },
  { q: "Has he built video calling?", expect: "realtime" },
  { q: "What do clients say about him?", expect: "reviews" },
  { q: "Is he a Senior Architect?", expect: "title" },
  { q: "Is he a senior developer?", expect: "title" },
  { q: "What is his job title?", expect: "title" },
  { q: "የሙያ መጠሪያው ምንድን ነው?", expect: "title" },
  { q: "ደንበኞች ምን ይላሉ?", expect: "reviews" },
  { q: "How does he work with clients?", expect: "process" },
  { q: "Where has he worked before?", expect: "experience" },
  { q: "Has he done face verification?", expect: ["project-sefere-social", "project-hababond"] },
  { q: "What backend did Doulado use?", expect: "project-doulado" },
  // The products. "project-salesval" accepts any passage of the case study, "project-salesval-5" only its fifth section.
  { q: "What is SalesVal?", expect: "project-salesval" },
  { q: "Tell me about ApplyVue", expect: "project-applyvue" },
  { q: "What is EthioParts?", expect: "project-ethioparts" },
  { q: "How was SalesVal tested?", expect: "project-salesval-5" },
  { q: "Is SalesVal live on WhatsApp?", expect: "project-salesval" },
  { q: "What is not finished in EthioParts?", expect: "project-ethioparts-4" },
  { q: "Does ApplyVue have users?", expect: "project-applyvue-4" },
  { q: "Does EthioParts work offline?", expect: "project-ethioparts" },
  { q: "What problem does ApplyVue solve?", expect: "project-applyvue-1" },
  { q: "What did he use to build SalesVal?", expect: "project-salesval" },
  { q: "Does SalesVal answer in Amharic?", expect: "project-salesval" },
  { q: "Which AI model does ApplyVue run on?", expect: "project-applyvue" },
  { q: "Can I try the ApplyVue demo?", expect: "project-applyvue" },
  // Out of scope: must NOT match anything strongly.
  { q: "What is his favourite football team?", expect: null },
  { q: "Can you write me a poem about cats?", expect: null },
  // Amharic. These use only the word list, the way the site does before it asks the model.
  { q: "ምን ምን ሠርቷል?", expect: "shipped" },
  { q: "AI ኤጀንቶችን ይገነባል?", expect: "ai" },
  { q: "ለሥራ ዝግጁ ነው?", expect: "availability" },
  { q: "የት ነው የተማረው?", expect: "education" },
  { q: "ዋጋው ስንት ነው?", expect: "pricing" },
  { q: "የት ይኖራል?", expect: "location" },
  { q: "እንዴት ላግኘው እችላለሁ?", expect: "contact" },
  { q: "Flutter ያውቃል?", expect: "mobile" },
  { q: "ስለ Doulado ንገረኝ", expect: "project-doulado" },
  { q: "SalesVal ምንድን ነው?", expect: "project-salesval" },
  { q: "የሥራ ልምዱ ምንድን ነው?", expect: "experience" },
  { q: "የኢትዮጵያ ዋና ከተማ ማን ናት?", expect: null },
  { q: "ጥሩ ምግብ ቤት ታውቃለህ?", expect: null },
];

let pass = 0;
for (const c of cases) {
  const hits = retrieve(hasAmharic(c.q) ? `${englishSearchWords(c.q)} ${c.q}` : c.q, 3);
  const top = hits[0];
  const got = isAnswerable(top) ? top.chunk.id : null;
  const accepted: (string | null)[] = got ? [got, projectOf(got) ?? got] : [null];
  // An answer the owner wrote in content/faq.md may take the place of the built-in passage.
  const fromFaq = c.expect !== null && (got ?? "").startsWith("faq-");
  const ok = fromFaq || (Array.isArray(c.expect) ? c.expect : [c.expect]).some((e) => accepted.includes(e));
  if (ok) pass++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${c.q}  →  ${got ?? "(no answer)"}${ok ? "" : `  (expected ${Array.isArray(c.expect) ? c.expect.join(" or ") : c.expect ?? "no answer"})`}  [${top ? top.score.toFixed(2) : "0"}]`);
}
// The assistant must never read a title that a client wrote in a review.
const reviews = knowledge.find((c) => c.id === "reviews");
if (/\b(senior|architect|expert)\b/i.test(`${reviews?.text} ${reviews?.short}`)) {
  console.log("FAIL  the reviews passage names a title that is not his");
  process.exit(1);
}
console.log(`\n${pass}/${cases.length} passed`);
if (pass !== cases.length) process.exit(1);
