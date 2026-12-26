import { getProjects } from "./projects";
import { site } from "./site";
import { am } from "./text.am";

/**
 * The assistant's answers in Amharic, one for each passage of lib/knowledge.ts, by the same id.
 * They are written by hand and say the same as the English passages. The owner must read and approve them.
 * The free model behind the English answers writes poor Amharic, so on the Amharic pages the assistant
 * answers with these passages. Set LLM_MODEL_AM to a model that writes good Amharic to have it write the answers.
 */
const base: Record<string, string> = {
  overview:
    "Adonias Hibeste በአዲስ አበባ፣ ኢትዮጵያ (UTC+3) የሚኖር ፉል-ስታክ AI ዴቨሎፐር ነው። AI ኤጀንቶችን፣ RAG ቻትቦቶችን እና በAI የሚሠሩ የድር እና የሞባይል መተግበሪያዎችን ይገነባል። ከኦገስት 2025 ጀምሮ በፍሪላንስ እየሠራ ሲሆን በአሜሪካ፣ በካናዳ እና በሮማኒያ ላሉ ደንበኞች ምርቶችን አቅርቧል፤ ከእነዚህም አንዱ በiOS App Store ላይ የተለቀቀ የFlutter መተግበሪያ ነው።",
  shipped:
    "ከኦገስት 2025 ጀምሮ አራት የደንበኛ ምርቶችን ሠርቷል፦ Sefere Social (በiOS App Store ላይ ተለቋል)፣ የDouladoን የድር መድረክ ወደ Flutter መተግበሪያ ማዛወር፣ በቶሮንቶ የሚገኘው የHababond የiOS እና የAndroid መተግበሪያዎች፣ እንዲሁም ለDopebase የመተግበሪያ ቴምፕሌቶች እና ድጋፍ። ለSefere በተጨማሪ ባለ ብዙ ሚና የድር ፖርታል እና የገጽታ ማረሚያ ገንብቷል።",
  ai: "AI ኤጀንቶችን፣ RAG (retrieval-augmented generation) ቻትቦቶችን እና የAI አገልግሎቶችን ይገነባል። ለዚህም የOpenAI፣ የAnthropic Claude፣ የGoogle Gemini እና የOpenRouter LLM APIዎችን፣ tool calling፣ prompt design እና በpgvector የሚሠራ vector search ይጠቀማል። ይህ ረዳት አንዱ ምሳሌ ነው፦ ከCVው እና ከፕሮጀክት ማብራሪያዎቹ ተዛማጅ ክፍሎችን ፈልጎ ከእነሱ ብቻ ይመልሳል።",
  stack:
    "AI፦ AI ኤጀንቶች፣ tool calling፣ RAG፣ vector search (pgvector)፣ LLM APIዎች (OpenAI፣ Anthropic Claude፣ Google Gemini፣ OpenRouter)፣ ቻትቦት ግንባታ፣ prompt design። Backend፦ TypeScript፣ JavaScript፣ Node.js፣ Express፣ REST APIs፣ Server-Sent Events፣ Gmail API። ዳታ፦ Supabase፣ PostgreSQL፣ Firebase። ሞባይል፦ React Native፣ Flutter፣ Dart፣ Swift፣ Riverpod፣ App Store Connect፣ Google Play Console። መሣሪያዎች፦ Git፣ Docker፣ Claude Code፣ Cursor።",
  mobile:
    "ሞባይል ረጅሙን ጊዜ የሠራበት ክህሎቱ ነው፦ Flutter፣ Dart፣ React Native እና Swift፤ ለstate management Riverpod፣ BLoC እና Provider፤ ለልቀት ደግሞ App Store Connect እና Google Play Console ይጠቀማል። Sefere Socialን በiOS App Store ላይ ለቋል፤ በDoulado እና በHababond የiOS እና የAndroid መተግበሪያዎች ላይም ሠርቷል።",
  web: "በድር በኩል Sefere Web Portalን ገንብቷል፤ ይህ Firebase Auth፣ የFirestore የደህንነት ደንቦች፣ Cloud Functions እና የእንግሊዝኛና የአማርኛ ድጋፍ ያለው ባለ ብዙ ሚና የNext.js መተግበሪያ ነው። እንዲሁም Sefere Theme Studio የተባለ በNext.js የተሠራ የገጽታ ማረሚያ ገንብቷል። በbackend በኩል በTypeScript፣ Node.js፣ Express፣ REST APIs እና Server-Sent Events ይሠራል።",
  realtime:
    "ለSefere Social በFirebase ላይ የቀጥታ ቻት ገንብቷል፤ በHababond ደግሞ በቀጥታ ቻት እና በቪዲዮ ጥሪ ላይ ሠርቷል። በDoulado በServer-Sent Events የሚሠራ ደህንነቱ የተጠበቀ ቻት እና የቴሌሄልዝ ቪዲዮ ክፍለ-ጊዜዎችን ገንብቷል።",
  location:
    "የሚኖረው በአዲስ አበባ፣ ኢትዮጵያ (UTC+3) ነው፤ ይህም ከአውሮፓ ጋር ሙሉ የሥራ ቀን ይገጣጠማል። በአሜሪካ እና በካናዳ ላሉ ቡድኖች በርቀት ሙሉ ጊዜ ሠርቷል።",
  availability: `አዎ፣ ለአዳዲስ ፕሮጀክቶች ዝግጁ ነው፦ AI ኤጀንቶች፣ RAG፣ እና ፉል-ስታክ የድር ወይም የሞባይል መተግበሪያዎች፤ በፍሪላንስ ወይም በኮንትራት። ምን መገንባት እንደሚፈልጉ በአጭሩ ገልጸው ወደ ${site.email} ኢሜይል ይላኩ።`,
  pricing: `ዋጋው በፕሮጀክቱ ስፋት ላይ የተመሠረተ ነው። ምን መገንባት እንደሚፈልጉ በአጭሩ ገልጸው ወደ ${site.email} ይላኩ፤ እንዴት እንደሚሠራው እና ግምታዊ ዋጋውን ይመልስልዎታል።`,
  education: "ከአርባ ምንጭ ዩኒቨርሲቲ፣ ኢትዮጵያ፣ በኤሌክትሪካል እና ኮምፒውተር ምህንድስና BSc ዲግሪ አለው፤ የተመረቀው በጁን 2025 ነው።",
  contact: `በዚህ ድረ-ገጽ «እንነጋገር» ክፍል ያለውን ቅጽ ይጠቀሙ፣ ወይም ወደ ${site.email} ኢሜይል ይላኩ። በLinkedIn (linkedin.com/in/adonias-hibeste) እና በGitHub (github.com/Adonias-hibeste) ላይም ይገኛል።`,
  process:
    "ሥራ ከመጀመሩ በፊት የሥራውን ስፋት በጽሑፍ ይስማማል፣ የሚሠሩ ማሳያዎችን በተደጋጋሚ ያጋራል፣ የAI አገልግሎቶችን ከመልቀቁ በፊት በእውነተኛ ጥያቄዎች ስብስብ ይፈትሻል፣ ኮዱንም ከREADME እና ከማስታወሻዎች ጋር በራስዎ repository ውስጥ ያስረክባል።",
  tools:
    "እንደ Claude Code እና Cursor ባሉ የAI ኮዲንግ መሣሪያዎች በፍጥነት ይገነባል፤ የሚያቀርበውን ኮድ ሁሉ ይገመግማል፣ ይሞክራል፣ ኃላፊነቱንም ይወስዳል።",
  dopebase:
    "በDopebase (ሮማኒያ)፣ ከኦገስት እስከ ዲሴምበር 2025፣ በFlutter፣ በReact Native እና በSwift የተሠሩ ለሽያጭ የሚቀርቡ የሞባይል መተግበሪያ ቴምፕሌቶችን ጠብቋል፣ አዘምኗል፤ ስህተቶችን አስተካክሏል፣ ጊዜ ያለፈበትን ኮድ ተክቷል፣ የዴቨሎፐሮችን ቴክኒካል ጥያቄዎችም መልሷል።",
  experience: `የሥራ ታሪክ፦ ${am.experience.map((e) => `${e.role}፣ ${e.company}፣ ${e.period} (${e.place})`).join("፤ ")}።`,
};

/** What he did on each client project, in the third person. */
const did: Record<string, string> = {
  hababond:
    "በFirebase ላይ በተገነባ የማህበራዊ እና የdating መድረክ የiOS እና የAndroid መተግበሪያዎች ላይ ሠርቷል፦ የቀጥታ ቻት እና የቪዲዮ ጥሪ፣ በካርታ ላይ የተመሠረተ ፍለጋ፣ የመተግበሪያ ውስጥ ግዢዎች፣ የሐሰት ፕሮፋይሎችን ለመቀነስ በML Kit የፊት ማረጋገጫ፣ እንዲሁም የመረጋጋት እና የፍጥነት ማሻሻያ።",
  "hababond-social":
    "9 ሞጁሎች ባሉት የFlutter የማህበራዊ ሚዲያ እና የገበያ መተግበሪያ ላይ ሠርቷል፦ የማህበራዊ ፊዶች እና የተጠቃሚ ፕሮፋይሎች፣ የገበያ ዝርዝሮች እና የምርት ገጾች፣ የቀጥታ መልእክት መላላኪያ እና በዕቃ ላይ የሚደረግ ውይይት።",
  doulado:
    "የክሊኒካል ሥራ ማስተዳደሪያ የድር መድረክን ወደ cross-platform Flutter መተግበሪያ አዛውሯል፦ 11 ሞጁሎች፣ ቀጠሮ ማስያዣ፣ ክሊኒካል ማስታወሻዎች፣ ደረሰኝ ማዘጋጃ፣ በServer-Sent Events የሚሠራ ደህንነቱ የተጠበቀ ቻት እና የቴሌሄልዝ ቪዲዮ። መተግበሪያውን በሚያንቀሳቅሰው የNode.js፣ Express እና PostgreSQL backend ላይም ሠርቷል።",
  "sefere-social":
    "በአሜሪካ ለሚኖረው የኢትዮጵያ እና የሐበሻ ማህበረሰብ የማህበራዊ ትስስር መተግበሪያን በFlutter ከሐሳብ ጀምሮ በiOS App Store ላይ እስኪለቀቅ ድረስ ገንብቷል፦ የቀጥታ ቻት፣ በአቅራቢያ ያሉ ሰዎችን መፈለጊያ፣ የማህበረሰብ ዝግጅቶች እና የአገልግሎቶች ማውጫ፣ የመተግበሪያ ውስጥ ግዢዎች፣ በGoogle ML Kit የፊት ማረጋገጫ፣ እና የFirebase backend።",
  "sefere-web":
    "ለSefere መድረክ ባለ ብዙ ሚና የNext.js የድር ፖርታል ገንብቷል፦ ለአስተዳዳሪዎች፣ ለአዘጋጆች፣ ለባለሙያዎች እና ለአስተዋዋቂዎች ዳሽቦርዶች፣ በFirebase Auth በሚና ላይ የተመሠረተ መግቢያ፣ የFirestore የደህንነት ደንቦች እና Cloud Functions፣ የእንግሊዝኛ እና የአማርኛ ድጋፍ፤ በVercel ላይ ተዘርግቷል።",
  "sefere-theme-studio":
    "የቀለም፣ የፊደል፣ የአቀማመጥ እና የእንቅስቃሴ ለውጦችን ወዲያውኑ የሚያሳይ የገጽታ ማረሚያ ገንብቷል፤ የተዘጋጁ ገጽታዎች አሉት፣ ለSefere የሞባይል እና የድር መተግበሪያዎች design tokens ያወጣል፣ ያስገባልም።",
};

const projects: Record<string, string> = Object.fromEntries(
  getProjects("am")
    .filter((p) => did[p.slug])
    .map((p) => [
      `project-${p.slug}`,
      `${p.title} (${p.client}፣ ${p.location})። ሚና፦ ${p.role}፣ ${p.period}። ${did[p.slug]} ቴክኖሎጂዎች፦ ${p.stack.join("፣ ")}።`,
    ]),
);

/** The Amharic answer for a passage, or null when it has none: a passage that comes from a file in content/. */
export function answerAm(id: string): string | null {
  return base[id] ?? projects[id] ?? null;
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
