/**
 * Search words for questions written in Amharic.
 * The CV and the project write-ups are in English, so the search needs English words.
 * This list turns the Amharic words a visitor is likely to use into the English words of the search.
 * It needs no model, so it is instant and always gives the same result.
 * A plural or a suffix changes the last letter of an Amharic word, so some words are listed without it.
 */

/** Amharic has several letters for the same sound. Both spellings of a word must match. */
function normalize(text: string): string {
  return Array.from(text.toLowerCase())
    .map((ch) => {
      const c = ch.codePointAt(0)!;
      if (c >= 0x1220 && c <= 0x1227) return String.fromCodePoint(c + 0x10); // ሠ → ሰ
      if (c >= 0x1210 && c <= 0x1217) return String.fromCodePoint(c - 0x10); // ሐ → ሀ
      if (c >= 0x1280 && c <= 0x1287) return String.fromCodePoint(c - 0x80); // ኀ → ሀ
      if (c >= 0x12d0 && c <= 0x12d6) return String.fromCodePoint(c - 0x30); // ዐ → አ
      if (c >= 0x1340 && c <= 0x1346) return String.fromCodePoint(c - 0x08); // ፀ → ጸ
      return ch;
    })
    .join("");
}

type Entry = { stems: string[]; english: string };

/** Words that say what the question is about. */
const TOPICS: Entry[] = [
  { stems: ["ዝግጁ", "ይገኛል", "መቅጠር", "ልቀጥር", "ቅጠር", "ነፃ ነው", "ክፍት ነው", "መጀመር ይችላል"], english: "available availability hire" },
  { stems: ["ዋጋ", "ክፍያ", "ያስከፍል", "ስንት ብር", "ስንት ዶላር", "በሰዓት ስንት", "ውድ"], english: "rates price charge cost pricing" },
  { stems: ["የሰዓት ሰቅ", "የጊዜ ሰቅ", "ሰቅ"], english: "time zone" },
  { stems: ["የት ይኖራል", "የሚኖረው", "ይኖራል", "የት ነው ያለው", "የትኛው ከተማ", "የትኛው ሀገር", "የትኛው አገር", "አድራሻ", "መገኛ"], english: "where based location" },
  { stems: ["ተማረ", "ትምህርት", "ዩኒቨርሲቲ", "ዲግሪ", "ተመረቀ", "ኮሌጅ"], english: "study education university degree" },
  { stems: ["ላግኘው", "ማግኘት", "አገኘዋለሁ", "ኢሜይል", "ኢሜል", "መገናኘት", "ላናግረው", "ማናገር", "መልእክት"], english: "contact email reach" },
  { stems: ["ኤጀን", "ኤጄን", "ሰው ሰራሽ"], english: "AI agents" },
  { stems: ["ቻትቦ", "ሰነድ", "ሰነዶ", "ረዳት", "ረዳቶ"], english: "RAG chatbot assistant" },
  { stems: ["ሞባይል", "የስልክ መተግበሪያ"], english: "mobile Flutter apps" },
  { stems: ["ድር ", "የድር", "ዌብ", "ድረ-ገጽ", "ድረገጽ", "ድህረ ገጽ"], english: "web website Next.js" },
  { stems: ["ቴክኖሎጂ", "መሣሪያ", "ቋንቋ", "ክህሎት", "ችሎታ", "ዳታቤዝ"], english: "tech stack skills" },
  { stems: ["ልምድ", "ልምዱ", "ልምዶ", "የት ሠርቷል", "የት ነው የሠራው", "ቀጣሪ", "ከዚህ በፊት", "ስንት ዓመት", "ስንት አመት"], english: "experience worked before" },
  { stems: ["ማን ነው", "ማነው", "ስለ እሱ", "ስለሱ", "ራሱን"], english: "who about summary background" },
  { stems: ["የቪዲዮ ጥሪ", "ቪዲዮ", "ቀጥታ", "ቅጽበታዊ"], english: "real-time chat video calling" },
  { stems: ["የፊት ማረጋገጫ", "ፊት ማረጋገጥ"], english: "face verification" },
  { stems: ["መጠሪያ", "ሲኒየር", "አርክቴክት", "ማዕረግ"], english: "title" },
  { stems: ["አስተያየ", "ምስክርነ", "ደንበኞች ምን ይላሉ"], english: "reviews clients say" },
  { stems: ["እንዴት ነው የሚሠራው", "አሠራር", "ሂደት", "ከደንበኞች ጋር"], english: "process work with clients" },
];

/** Words that only say "his work". They are used when nothing above matched. */
const GENERAL: Entry[] = [
  { stems: ["ሠር", "ሠራ", "ሥራ", "ገነባ", "ገንብ", "ፕሮጀክ", "ምርት", "ምርቶ", "አቅርቧል", "ለቀቀ"], english: "shipped built projects work" },
];

const prepare = (entries: Entry[]) => entries.map((e) => ({ ...e, stems: e.stems.map(normalize) }));
const topics = prepare(TOPICS);
const general = prepare(GENERAL);

/** True when the text has Amharic letters in it. */
export const hasAmharic = (text: string) => /[\u1200-\u139F]/.test(text);

/** The English search words for a question in Amharic. Empty when no word is known. */
export function englishSearchWords(question: string): string {
  const q = normalize(question);
  const match = (entries: Entry[]) => entries.filter((e) => e.stems.some((s) => q.includes(s))).map((e) => e.english);
  const found = match(topics);
  return (found.length > 0 ? found : match(general)).join(" ");
}
