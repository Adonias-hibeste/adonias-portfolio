import type { Lang } from "./i18n";
import { about, assistant, contact, education, experience, facts, nav, opening, services, site } from "./site";
import { am } from "./text.am";

type Link = { label: string; href: string };
type Job = { period: string; role: string; company: string; place: string; delivered?: string };

/** The words of the chat window. */
export type ChatText = {
  live: string;
  conversation: string;
  assistant: string;
  you: string;
  problem: string;
  sources: string;
  looking: string;
  more: string;
  pick: string;
  suggested: string;
  yourQuestion: string;
  stop: string;
  ask: string;
  newChat: string;
  wrong: string;
  noAnswer: string;
};

/** The words of the contact form. {name} and {email} are filled in when the sentence is shown. */
export type FormText = {
  title: string;
  name: string;
  email: string;
  company: string;
  message: string;
  errorName: string;
  errorEmail: string;
  errorMessage: string;
  sending: string;
  send: string;
  writeInApp: string;
  sentTitle: string;
  sentText: string;
  another: string;
  failed: string;
  alsoWrite: string;
  opened: string;
  subject: string;
  website: string;
};

/** Every word on the site that is not a project. One of these exists for each language. */
export type SiteText = {
  role: string;
  description: string;
  city: string;
  nav: readonly Link[];
  opening: { headline: string; lead: string; primary: Link; secondary: Link };
  facts: readonly { label: string; value?: string; dot?: boolean; links?: readonly Link[] }[];
  services: readonly {
    name: string;
    line: string;
    category: "ai-agents" | "document-assistants" | "saas" | "mobile";
    prefer?: string;
    fallback?: Link;
  }[];
  assistant: {
    heading: string;
    intro: string;
    name: string;
    scope: string;
    greeting: string;
    suggestions: readonly string[];
    placeholder: string;
    privacy: string;
    builtWith: string;
  };
  about: readonly string[];
  experience: readonly Job[];
  education: readonly Job[];
  contact: { heading: string; sentence: string; formNote: string; helps: readonly string[] };
  chat: ChatText;
  form: FormText;
  ui: {
    skip: string;
    getInTouch: string;
    menu: string;
    close: string;
    mainNav: string;
    darkTheme: string;
    lastUpdated: string;
    introduction: string;
    factsLabel: string;
    selectedWork: string;
    clientWork: string;
    allWork: string;
    allWorkDescription: string;
    services: string;
    shownIn: string;
    proof: string;
    upworkProfile: string;
    questions: string;
    about: string;
    experienceEducation: string;
    downloadCv: string;
    email: string;
    helpsLabel: string;
    elsewhere: string;
    bookCall: string;
    filterProjects: string;
    all: string;
    builtWith: string;
    caseStudy: string;
    caseStudyTitle: string;
    confidential: string;
    blurredAlt: string;
    ownProduct: string;
    nextCaseStudy: string;
    more: string;
    role: string;
    year: string;
    stack: string;
    status: string;
    screenshots: string;
    howItWorks: string;
    systemDiagram: string;
    openDemo: string;
    demoOnRequest: string;
    demoVideo: string;
    notFoundTitle: string;
    notFoundLead: string;
    backHome: string;
    categories: Record<"ai-agents" | "document-assistants" | "saas" | "mobile", string>;
  };
};

const en: SiteText = {
  role: site.role,
  description: site.description,
  city: site.city,
  nav,
  opening,
  facts,
  services,
  assistant: { heading: "Ask this site", ...assistant },
  about,
  experience,
  education,
  contact,
  chat: {
    live: "Live",
    conversation: "Conversation",
    assistant: "Assistant",
    you: "You",
    problem: "Problem",
    sources: "Sources",
    looking: "Looking through the CV and project write-ups.",
    more: "More questions to try",
    pick: "Pick a question or type your own",
    suggested: "Suggested questions",
    yourQuestion: "Your question",
    stop: "Stop",
    ask: "Ask",
    newChat: "Start a new chat",
    wrong: "Something went wrong. Please try again.",
    noAnswer: "No answer came back. Please try asking again.",
  },
  form: {
    title: "Send me a message",
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    message: "What do you want to build?",
    errorName: "Please write your name.",
    errorEmail: "Please write an email address I can reply to.",
    errorMessage: "Please write a sentence or two about your project.",
    sending: "Sending",
    send: "Send message",
    writeInApp: "Write it in your email app",
    sentTitle: "Message sent",
    sentText: "Thank you, {name}. I'll reply to {email}.",
    another: "Send another message",
    failed: "The message could not be sent.",
    alsoWrite: "You can also write to",
    opened: "Your email app should now be open with the message ready to send. If nothing opened, write to",
    subject: "Project inquiry from {name}",
    website: "Website",
  },
  ui: {
    skip: "Skip to content",
    getInTouch: "Get in touch",
    menu: "Menu",
    close: "Close",
    mainNav: "Main",
    darkTheme: "Dark theme",
    lastUpdated: "Last updated",
    introduction: "Introduction",
    factsLabel: "Facts",
    selectedWork: "Selected work",
    clientWork: "Client work",
    allWork: "All work",
    allWorkDescription: "Every project on this site, newest first: own products and client work.",
    services: "How I can help",
    shownIn: "Shown in:",
    proof: "Proof",
    upworkProfile: "Upwork profile",
    questions: "Questions clients ask",
    about: "About",
    experienceEducation: "Experience and education",
    downloadCv: "Download my CV (PDF)",
    email: "Email",
    helpsLabel: "It helps to say",
    elsewhere: "Elsewhere",
    bookCall: "Book a call",
    filterProjects: "Filter projects",
    all: "All",
    builtWith: "Built with",
    caseStudy: "{title} case study",
    caseStudyTitle: "{title} — case study",
    confidential: "Confidential project",
    blurredAlt: "Blurred screenshot of a confidential project",
    ownProduct: "Own product",
    nextCaseStudy: "Next case study",
    more: "More",
    role: "Role",
    year: "Year",
    stack: "Stack",
    status: "Status",
    screenshots: "Screenshots",
    howItWorks: "How it works",
    systemDiagram: "The parts of the system, from top to bottom",
    openDemo: "Open the live demo",
    demoOnRequest: "Demo on request",
    demoVideo: "demo video",
    notFoundTitle: "This page doesn't exist.",
    notFoundLead: "The link may be old, or the project may have moved.",
    backHome: "Back to home",
    categories: {
      "ai-agents": "AI agents",
      "document-assistants": "Document assistants",
      saas: "SaaS",
      mobile: "Mobile",
    },
  },
};

/** The words of the site in a language. */
export function getText(lang: Lang): SiteText {
  return lang === "am" ? am : en;
}
