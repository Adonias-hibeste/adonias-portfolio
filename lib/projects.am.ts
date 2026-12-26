import type { Project } from "./projects";

/**
 * The Amharic text of each client project, by slug. The owner must read and approve it.
 * `alts` are the descriptions of the screenshots, in the same order as in lib/projects.ts.
 */
export const projectsAm: Record<
  string,
  Partial<Pick<Project, "type" | "client" | "location" | "role" | "period" | "status" | "summary" | "problem" | "built">> & {
    alts: string[];
  }
> = {
  hababond: {
    type: "የሞባይል መተግበሪያ",
    location: "ቶሮንቶ፣ ካናዳ",
    role: "የሞባይል መተግበሪያ ዴቨሎፐር፣ ሙሉ ጊዜ",
    period: "ጁላይ – ኖቬምበር 2026",
    summary:
      "በFirebase ላይ በተገነባ የማህበራዊ እና የdating መድረክ የiOS እና የAndroid መተግበሪያዎች ላይ ሠርቻለሁ፦ የቀጥታ ቻት እና የቪዲዮ ጥሪ፣ እንዲሁም የመረጋጋት እና የፍጥነት ማሻሻያ ሥራዎች።",
    problem:
      "እያደገ ያለ የማህበራዊ እና የdating መድረክ አስተማማኝ የቀጥታ አገልግሎቶች እና በiOSም በAndroidም የተረጋጋ መተግበሪያ ያስፈልገው ነበር።",
    built: [
      "በdating መድረኩ የiOS እና የAndroid መተግበሪያዎች ላይ ሠርቻለሁ",
      "የቀጥታ ቻት እና የቪዲዮ ጥሪ",
      "በካርታ ላይ የተመሠረተ ፍለጋ እና የመተግበሪያ ውስጥ ግዢዎች",
      "የሐሰት ፕሮፋይሎችን ለመቀነስ በML Kit የፊት ማረጋገጫ",
      "የመተግበሪያውን መረጋጋት እና ፍጥነት አሻሽያለሁ",
      "ብዙ የሦስተኛ ወገን ላይብረሪዎችን ወቅታዊ አድርጌ ጠብቄያለሁ",
    ],
    alts: [
      "የHababond መነሻ የፍለጋ ገጽ",
      "የHababond የፕሮፋይል ካርድ ከswipe አማራጮች ጋር",
      "የHababond የተዛመዱ ሰዎች ዝርዝር",
      "የHababond የፍለጋ ማጣሪያዎች",
      "የHababond የአካውንት ገጽ",
    ],
  },
  "hababond-social": {
    type: "የሞባይል መተግበሪያ",
    location: "ቶሮንቶ፣ ካናዳ",
    role: "የሞባይል መተግበሪያ ዴቨሎፐር፣ ሙሉ ጊዜ",
    period: "ጁላይ – ኖቬምበር 2026",
    summary:
      "ፊድ፣ የሽያጭ ዝርዝሮች፣ የቀጥታ መልእክት መላላኪያ እና ስለሚሸጡ ዕቃዎች መወያያ ያለው የማህበራዊ ሚዲያ እና የገበያ መተግበሪያ።",
    problem:
      "ተጠቃሚዎች የማህበራዊ ፊድ እና የገበያ ቦታን በአንድ መተግበሪያ ውስጥ፣ ከሚገዙትና ከሚሸጡት ዕቃ ጋር የተያያዘ መልእክት መላላኪያ ጨምሮ ይፈልጉ ነበር።",
    built: [
      "9 ሞጁሎች ባሉት፣ feature-first አደረጃጀት ባለው የFlutter መተግበሪያ ላይ ሠርቻለሁ",
      "የማህበራዊ ፊዶች እና የተጠቃሚ ፕሮፋይሎች",
      "የገበያ ዝርዝሮች እና የምርት ገጾች",
      "የቀጥታ መልእክት መላላኪያ እና በዕቃ ላይ የሚደረግ ውይይት",
    ],
    alts: [
      "የHababond Social ፊድ",
      "የHababond Social የገበያ ዝርዝሮች",
      "የHababond Social የምርት ገጽ",
      "የHababond Social የመልእክቶች ዝርዝር",
      "የHababond Social የተጠቃሚ ፕሮፋይል",
    ],
  },
  doulado: {
    type: "የሞባይል መተግበሪያ",
    location: "ዋዮሚንግ፣ አሜሪካ",
    role: "Flutter ዴቨሎፐር፣ ሙሉ ጊዜ",
    period: "ማርች – ጁላይ 2026",
    summary:
      "የክሊኒካል ሥራ ማስተዳደሪያ የድር መድረክን ወደ cross-platform Flutter መተግበሪያ አዛውሬያለሁ፤ ቀጠሮ ማስያዣ፣ ክሊኒካል ማስታወሻዎች፣ ደረሰኝ ማዘጋጃ፣ ደህንነቱ የተጠበቀ ቻት እና የቴሌሄልዝ ቪዲዮ ሞጁሎችን ይዟል።",
    problem:
      "ዱላዎች (doulas) እና የወሊድ ባለሙያዎች ደንበኞችን፣ ቀጠሮዎችን፣ ደረሰኞችን፣ ቻትን እና ቴሌሄልዝን በተለያዩ መሣሪያዎች ያስተዳድሩ ነበር፤ ይህም ለደንበኞቻቸው የሚሰጡትን ጊዜ ይወስድባቸው ነበር።",
    built: [
      "የድር መድረኩን ወደ cross-platform Flutter መተግበሪያ አዛውሬያለሁ",
      "በfeature-first አደረጃጀት 11 ሞጁሎች",
      "ቀጠሮ ማስያዣ፣ rich text ያላቸው ክሊኒካል ማስታወሻዎች እና ደረሰኝ ማዘጋጃ",
      "በServer-Sent Events የሚሠራ ደህንነቱ የተጠበቀ የቀጥታ ቻት",
      "የቴሌሄልዝ ቪዲዮ ክፍለ-ጊዜዎች",
      "መተግበሪያውን በሚያንቀሳቅሰው የNode.js፣ Express እና PostgreSQL backend ላይም ሠርቻለሁ",
    ],
    alts: [
      "የDoulado ዳሽቦርድ ገጽ",
      "የDoulado የደንበኛ ፕሮፋይል ገጽ",
      "የDoulado ደህንነቱ የተጠበቀ የቻት ገጽ",
      "የDoulado የቅንብሮች ገጽ",
    ],
  },
  "sefere-social": {
    type: "የሞባይል መተግበሪያ",
    client: "Sefere (ግለሰብ ደንበኛ)",
    location: "አሜሪካ",
    role: "Flutter ዴቨሎፐር፣ በኮንትራት",
    period: "ዲሴምበር 2025 – ማርች 2026",
    status: "በiOS App Store ላይ ተለቋል",
    summary:
      "በአሜሪካ ለሚኖረው የኢትዮጵያ እና የሐበሻ ማህበረሰብ የተሠራ የማህበራዊ ትስስር መተግበሪያ። ከሐሳብ ጀምሮ በiOS App Store ላይ እስኪለቀቅ ድረስ አድርሻዋለሁ።",
    problem:
      "በአሜሪካ የሚኖረው የኢትዮጵያ እና የሐበሻ ማህበረሰብ ሰዎችን የሚተዋወቅበት፣ የማህበረሰብ ዝግጅቶችን የሚያገኝበት እና የአካባቢ አገልግሎቶችን የሚፈልግበት የራሱ ቦታ አልነበረውም።",
    built: [
      "መተግበሪያውን በFlutter ከሐሳብ ጀምሮ በiOS App Store ላይ እስኪለቀቅ (v1) ገንብቻለሁ",
      "በአባላት መካከል የቀጥታ ቻት",
      "በአቅራቢያ ያሉ ሰዎችን በአካባቢ ላይ ተመሥርቶ መፈለጊያ",
      "የማህበረሰብ ዝግጅቶች እና የአገልግሎቶች ማውጫ",
      "የመተግበሪያ ውስጥ ግዢዎች",
      "አባላት ፕሮፋይሎች እውነተኛ መሆናቸውን እንዲያውቁ በGoogle ML Kit የፊት ማረጋገጫ",
      "ለauth፣ ለዳታ እና ለማሳወቂያዎች የFirebase backend",
    ],
    alts: [
      "የSefere Social የፕሮፋይል ካርድ ከswipe አማራጮች ጋር",
      "የSefere Social የማህበረሰብ ዝግጅቶች ዝርዝር",
      "የSefere Social የአገልግሎቶች ማውጫ",
      "የSefere Social የትስስር ገጽ",
      "የSefere Social የቻት ውይይት",
    ],
  },
  "sefere-web": {
    type: "የድር መተግበሪያ",
    client: "Sefere (ግለሰብ ደንበኛ)",
    location: "አሜሪካ",
    role: "ፉል-ስታክ ዴቨሎፐር",
    period: "ዲሴምበር 2025 – ማርች 2026",
    summary:
      "ለSefere መድረክ የተሠራ ባለ ብዙ ሚና የድር ፖርታል፤ ለአስተዳዳሪዎች፣ ለአዘጋጆች፣ ለባለሙያዎች እና ለአስተዋዋቂዎች ዳሽቦርዶች ያሉት፣ በእንግሊዝኛ እና በአማርኛ።",
    problem:
      "በSefere ትስስር ውስጥ ያሉ አስተዳዳሪዎች እና አዘጋጆች ማረጋገጫዎችን፣ ዝግጅቶችን፣ ትንታኔዎችን እና ማስታወቂያዎችን የሚያስተዳድሩበት የዴስክቶፕ ማዕከል ያስፈልጋቸው ነበር።",
    built: [
      "ባለ ብዙ ሚና የNext.js ፖርታል፦ አስተዳዳሪ፣ አዘጋጅ፣ ባለሙያ እና አስተዋዋቂ",
      "በFirebase Auth በሚና ላይ የተመሠረተ መግቢያ",
      "የFirestore የደህንነት ደንቦች እና Cloud Functions",
      "የእንግሊዝኛ እና የአማርኛ ድጋፍ",
      "በVercel ላይ ተዘርግቷል",
    ],
    alts: [
      "የSefere Web Portal መነሻ ገጽ በእንግሊዝኛ",
      "የSefere Web Portal መነሻ ገጽ በአማርኛ",
      "የSefere Web Portal የፍለጋ ክፍል",
      "የSefere Web Portal የአገልግሎቶች ክፍል",
      "የSefere Web Portal በሚና ፖርታል የሚመረጥበት ገጽ",
    ],
  },
  "sefere-theme-studio": {
    type: "የድር መተግበሪያ",
    client: "Sefere (ግለሰብ ደንበኛ)",
    location: "አሜሪካ",
    role: "ፍሮንትኤንድ ዴቨሎፐር",
    period: "ዲሴምበር 2025 – ማርች 2026",
    summary:
      "የቀለም፣ የፊደል፣ የአቀማመጥ እና የእንቅስቃሴ ለውጦችን ወዲያውኑ የሚያሳይ እና ለSefere የሞባይል እና የድር መተግበሪያዎች design tokens የሚያወጣ የገጽታ ማረሚያ።",
    problem:
      "በSefere የሞባይል እና የድር መተግበሪያዎች መካከል design tokens ወጥ አድርጎ መጠበቅ በእጅ የሚሠራ እና ለስህተት የተጋለጠ ነበር።",
    built: [
      "ለቀለሞች፣ ለፊደሎች፣ ለአቀማመጥ እና ለእንቅስቃሴ ለውጡን ወዲያውኑ የሚያሳይ ማረሚያ",
      "የተዘጋጁ ገጽታዎች",
      "design tokens ማውጣት እና ማስገባት",
    ],
    alts: [
      "የSefere Theme Studio የቀለም ማረሚያ",
      "የSefere Theme Studio የፊደል ማረሚያ",
      "የSefere Theme Studio የአቀማመጥ ማረሚያ",
      "የSefere Theme Studio የእንቅስቃሴ ማረሚያ",
      "የSefere Theme Studio የተዘጋጁ ገጽታዎች",
    ],
  },
};
