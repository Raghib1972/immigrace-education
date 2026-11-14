import { PRICES } from "../../shared/plans.js";
// Test-prep content. Prices are null until the client supplies them: pages then show
// "Contact us for fees" and the Enrol button collects an enquiry instead of taking payment.
// To enable payment for a plan: set price (in INR) and add VITE_RAZORPAY_KEY to .env.
export const LAST_CHECKED = "November 2026";

export const TESTS = {
  ielts: {
    slug: "ielts", name: "IELTS", full: "International English Language Testing System", color: "text-red-600", bg: "bg-red-50", tint: "from-red-600 to-brand-navy",
    tagline: "The most widely accepted English test for study, work and migration.",
    official: { label: "IELTS official site", href: "https://ielts.org" },
    about: "IELTS comes in Academic (for university study) and General Training (for work and migration) versions. Speaking is a face-to-face conversation with a trained examiner.",
    facts: [
      { label: "Scoring", value: "Band 0 to 9, in half bands" },
      { label: "Length", value: "About 2 hrs 45 mins (Speaking on the same or another day)" },
      { label: "Format", value: "Paper-based or computer-delivered at a test centre" },
      { label: "Speaking", value: "Face to face with an examiner" },
      { label: "Score validity", value: "2 years" },
    ],
    sections: [
      { name: "Listening", detail: "30 minutes, 4 recordings, 40 questions" },
      { name: "Reading", detail: "60 minutes, 3 long passages, 40 questions" },
      { name: "Writing", detail: "60 minutes, 2 tasks (report/letter and essay)" },
      { name: "Speaking", detail: "11 to 14 minutes, 3 parts with an examiner" },
    ],
    bestFor: ["You prefer speaking to a real person", "You like a traditional, varied question style", "You're applying to the UK, Canada, Australia or NZ", "You're considering migration pathways"],
    plans: [
      { id: "ielts-live", name: "IELTS Live Classes", for: "Structured preparation with a trainer", includes: ["Personalised study plan", "Live classes on all four skills", "Practice tests with feedback", "Speaking practice"], price: null },
      { id: "ielts-mock", name: "IELTS Mock Test Pack", for: "You've prepared and want exam practice", includes: ["Full-length mock tests", "Writing evaluation", "Score and improvement report"], price: null },
    ],
    faqs: [
      { q: "Which IELTS version do I need?", a: "Choose Academic for university admission. General Training is generally for work and some migration purposes. Check your university or visa requirement." },
      { q: "What score do I need?", a: "It depends on the course and country. Many courses ask for 6.0 to 6.5 overall, with minimum scores in each skill. Always check your specific program." },
      { q: "How long should I prepare?", a: "It varies a lot. Many students take 4 to 8 weeks of focused practice. Your starting level matters most." },
      { q: "Is IELTS accepted for Australia and New Zealand?", a: "Yes, IELTS is widely accepted by universities and immigration authorities in both. PTE and TOEFL are also commonly accepted." },
    ],
  },
  pte: {
    slug: "pte", name: "PTE", full: "Pearson Test of English Academic", color: "text-brand-blue", bg: "bg-brand-sky", tint: "from-brand-blue to-brand-navy",
    tagline: "A fully computer-based test with fast results.",
    official: { label: "PTE official site", href: "https://www.pearsonpte.com" },
    about: "PTE Academic is taken entirely on a computer, including Speaking, which you record into a microphone. Responses are scored by automated systems, so consistency and technique matter.",
    facts: [
      { label: "Scoring", value: "10 to 90" },
      { label: "Length", value: "About 2 hours, one sitting" },
      { label: "Format", value: "Computer-based at a test centre" },
      { label: "Speaking", value: "Recorded on computer, automated scoring" },
      { label: "Results", value: "Usually within a few days" },
      { label: "Score validity", value: "2 years" },
    ],
    sections: [
      { name: "Speaking & Writing", detail: "Read aloud, repeat sentence, describe image, summarise, essay" },
      { name: "Reading", detail: "Fill in the blanks, re-order paragraphs, multiple choice" },
      { name: "Listening", detail: "Summarise spoken text, fill in the blanks, dictation" },
    ],
    bestFor: ["You're comfortable typing and using a computer", "You'd rather not speak to an examiner", "You want quick results", "You like practising templates and technique"],
    plans: [
      { id: "pte-live", name: "PTE Live Classes", for: "Technique and templates with a trainer", includes: ["Task-by-task strategy", "Templates and practice", "Weekly speaking and writing feedback"], price: null },
      { id: "pte-mock", name: "PTE Mock Test Pack", for: "Exam-style practice", includes: ["Computer-based mock tests", "Score analysis", "Improvement plan"], price: null },
    ],
    faqs: [
      { q: "Is PTE accepted for Australia and New Zealand?", a: "PTE Academic is widely accepted by universities and immigration authorities in Australia and New Zealand. Always confirm for your course and visa." },
      { q: "Are PTE results really faster?", a: "Results are usually available faster than paper-based tests, often within a few days. Check current timelines when booking." },
      { q: "Does the computer score my speaking?", a: "Yes. PTE uses automated scoring, so clear pronunciation, fluency and completing each task fully matter." },
      { q: "Should I use templates?", a: "Templates can help with structure, but over-memorised answers can hurt. We teach flexible frameworks, not scripts." },
    ],
  },
  toefl: {
    slug: "toefl", name: "TOEFL", full: "TOEFL iBT", color: "text-emerald-600", bg: "bg-brand-mint", tint: "from-emerald-600 to-brand-navy",
    tagline: "Widely used for North American universities, now shorter and adaptive.",
    official: { label: "ETS TOEFL", href: "https://www.ets.org/toefl" },
    about: "TOEFL iBT changed in January 2026: it is shorter, Reading and Listening adapt to your level, and scores are reported on a new 1 to 6 band scale, shown alongside the older 0 to 120 scale during a transition. Check what your target universities now require.",
    facts: [
      { label: "Scoring", value: "1 to 6 bands in half points (0 to 120 also shown during transition)" },
      { label: "Length", value: "Roughly 90 minutes to 2 hours" },
      { label: "Format", value: "Computer-based (test centre or at home)" },
      { label: "Adaptive", value: "Reading and Listening" },
      { label: "Results", value: "Typically within about 72 hours" },
    ],
    sections: [
      { name: "Reading", detail: "Multistage adaptive, about 30 minutes" },
      { name: "Listening", detail: "Multistage adaptive, about 30 minutes" },
      { name: "Speaking", detail: "Shorter, focused tasks including listen-and-repeat" },
      { name: "Writing", detail: "Tasks such as building sentences, an email and a discussion post" },
    ],
    bestFor: ["You're applying to US or Canadian universities", "You prefer academic, campus-style content", "You want a shorter test", "Your target schools list TOEFL"],
    plans: [
      { id: "toefl-live", name: "TOEFL Skills Training", for: "Skill building for the new format", includes: ["Updated format training", "Speaking and writing feedback", "Targeted guidance"], price: null },
      { id: "toefl-mock", name: "TOEFL Mock Test Pack", for: "Practice under test conditions", includes: ["Mock tests", "Score report", "Improvement plan"], price: null },
    ],
    faqs: [
      { q: "What changed in TOEFL in 2026?", a: "From 21 January 2026 the test became shorter, with adaptive Reading and Listening, new task types, and a 1 to 6 band scale. Old 0 to 120 scores are also shown during the transition." },
      { q: "Do universities accept the new scores?", a: "Most are updating requirements. Check each university's current minimum on its website before you book." },
      { q: "Is TOEFL accepted for Australia and New Zealand?", a: "It is commonly accepted for study, but minimum scores vary and some visa categories prefer other tests. Confirm for your case." },
      { q: "Can I take it at home?", a: "ETS offers an at-home option in many regions with proctoring. Check availability and rules when you register." },
    ],
  },
};
export const TEST_LIST = Object.values(TESTS);

export const COMPARE = [
  ["Scoring", "Bands 0 to 9", "10 to 90", "1 to 6 bands"],
  ["Speaking", "Face to face with examiner", "Recorded on computer", "Recorded on computer"],
  ["Delivery", "Paper or computer", "Computer only", "Computer (centre or home)"],
  ["Length", "About 2 hr 45 min", "About 2 hours", "About 90 min to 2 hrs"],
  ["Often chosen for", "UK, Australia, NZ, Canada", "Australia, NZ, UK", "USA, Canada"],
];

export const LANGUAGES = {
  french: { name: "French", flag: "🇫🇷", why: ["Useful for study and life in France, Belgium, Switzerland and Canada", "French ability can add value in Canadian immigration pathways", "A distinct skill on CVs for international roles"], plans: [
    { id: "french-a1a2", name: "French A1 to A2", for: "Complete beginners", includes: ["Speaking and listening basics", "Grammar and vocabulary", "Practice and assessment"], price: null },
    { id: "french-b1", name: "French B1 to B2", for: "Continuing learners", includes: ["Conversation and writing", "Exam-style practice", "Progress assessment"], price: null } ] },
  german: { name: "German", flag: "🇩🇪", why: ["Many public universities in Germany charge low or no tuition", "Helps with daily life, internships and jobs", "Required by many programs taught in German"], plans: [
    { id: "german-a1a2", name: "German A1 to A2", for: "Complete beginners", includes: ["Speaking and listening basics", "Grammar and vocabulary", "Practice and assessment"], price: null },
    { id: "german-b1", name: "German B1 to B2", for: "Continuing learners", includes: ["Conversation and writing", "Exam-style practice", "Progress assessment"], price: null } ] },
};
export const LEVELS = [
  ["A1", "Beginner", "Introduce yourself and handle simple everyday phrases."],
  ["A2", "Elementary", "Handle routine tasks and talk about familiar topics."],
  ["B1", "Intermediate", "Deal with most travel and study situations."],
  ["B2", "Upper intermediate", "Communicate fluently on a wide range of topics."],
];

// --- Test selector
export const SELECTOR = [
  { id: "country", q: "Where do you plan to study?", opts: [
    { l: "Australia", w: { ielts: 1, pte: 2, toefl: 0 } },
    { l: "New Zealand", w: { ielts: 2, pte: 1, toefl: 0 } },
    { l: "Canada", w: { ielts: 2, pte: 1, toefl: 1 } },
    { l: "UK", w: { ielts: 3, pte: 1, toefl: 0 } },
    { l: "USA", w: { ielts: 0, pte: 0, toefl: 3 } },
    { l: "Germany or elsewhere in Europe", w: { ielts: 2, pte: 0, toefl: 2 } },
    { l: "Not sure yet", w: { ielts: 1, pte: 1, toefl: 1 } },
  ]},
  { id: "purpose", q: "What do you need the test for?", opts: [
    { l: "University admission only", w: { ielts: 1, pte: 1, toefl: 1 } },
    { l: "Visa or migration points as well", w: { ielts: 2, pte: 2, toefl: 0 } },
  ]},
  { id: "typing", q: "How comfortable are you typing on a computer?", opts: [
    { l: "Very comfortable and fast", w: { ielts: 0, pte: 2, toefl: 2 } },
    { l: "Okay", w: { ielts: 1, pte: 1, toefl: 1 } },
    { l: "I prefer writing by hand", w: { ielts: 3, pte: 0, toefl: 0 } },
  ]},
  { id: "speaking", q: "For the speaking test, which do you prefer?", opts: [
    { l: "Talking to a real person", w: { ielts: 3, pte: 0, toefl: 0 } },
    { l: "Speaking into a computer", w: { ielts: 0, pte: 2, toefl: 2 } },
    { l: "No strong preference", w: { ielts: 1, pte: 1, toefl: 1 } },
  ]},
  { id: "results", q: "How soon do you need your score?", opts: [
    { l: "As soon as possible", w: { ielts: 0, pte: 2, toefl: 2 } },
    { l: "I have time", w: { ielts: 1, pte: 1, toefl: 1 } },
  ]},
  { id: "style", q: "Which kind of questions suit you?", opts: [
    { l: "A mix of varied question types", w: { ielts: 2, pte: 0, toefl: 1 } },
    { l: "Short, technique-based tasks", w: { ielts: 0, pte: 3, toefl: 1 } },
    { l: "Academic, campus-style content", w: { ielts: 0, pte: 0, toefl: 3 } },
  ]},
  { id: "time", q: "How much time do you have to prepare?", opts: [
    { l: "Under 3 weeks", w: { ielts: 0, pte: 1, toefl: 1 } },
    { l: "1 to 2 months", w: { ielts: 1, pte: 1, toefl: 1 } },
    { l: "3 months or more", w: { ielts: 1, pte: 1, toefl: 1 } },
  ]},
  { id: "accept", q: "Do you know which tests your target universities accept?", opts: [
    { l: "Yes, several tests", w: { ielts: 0, pte: 0, toefl: 0 } },
    { l: "Only one test", w: { ielts: 0, pte: 0, toefl: 0 }, note: "Take the test your university lists. That matters more than any quiz result." },
    { l: "Not yet", w: { ielts: 0, pte: 0, toefl: 0 }, note: "Check your shortlisted universities' English requirements before you book." },
  ]},
];

// --- Mock test (short diagnostic, NOT an official test)
export const MOCK = [
  { q: "She ___ to the library every Saturday.", opts: ["go", "goes", "going", "gone"], a: 1 },
  { q: "If I ___ more time, I would travel abroad.", opts: ["have", "will have", "had", "having"], a: 2 },
  { q: "The report must be submitted ___ Friday.", opts: ["by", "at", "in", "since"], a: 0 },
  { q: "I look forward ___ you soon.", opts: ["to see", "to seeing", "seeing", "see"], a: 1 },
  { q: "By next year, she ___ her degree.", opts: ["will complete", "completes", "will have completed", "is completing"], a: 2 },
  { q: "Despite ___ tired, he finished the run.", opts: ["be", "being", "was", "been"], a: 1 },
  { q: "Which word is closest in meaning to 'meticulous'?", opts: ["careless", "careful and precise", "quick", "friendly"], a: 1 },
  { q: "Which word is closest in meaning to 'reluctant'?", opts: ["eager", "unwilling", "tired", "certain"], a: 1 },
  { passage: "Urban gardens have grown in popularity as city residents look for ways to reduce food costs and spend time outdoors. Although these gardens rarely supply all of a family's vegetables, studies suggest they improve community ties and awareness of where food comes from.", q: "What is the main idea of the passage?", opts: ["Urban gardens can replace supermarkets", "Urban gardens offer benefits beyond food", "City residents dislike gardening", "Gardens are too expensive for families"], a: 1 },
  { passage: "Urban gardens have grown in popularity as city residents look for ways to reduce food costs and spend time outdoors. Although these gardens rarely supply all of a family's vegetables, studies suggest they improve community ties and awareness of where food comes from.", q: "According to the passage, urban gardens usually...", opts: ["feed a family completely", "cost more than shop food", "do not provide all the vegetables a family needs", "are banned in cities"], a: 2 },
];

// Prices come from shared/plans.js (also used by the payment API).
[...Object.values(TESTS), ...Object.values(LANGUAGES)].forEach((g) => g.plans.forEach((pl) => { pl.price = PRICES[pl.id] ?? null; }));
