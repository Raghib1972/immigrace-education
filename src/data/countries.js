// Study-abroad content. Figures are indicative and were checked in Nov 2026 against
// published guides; rules change often, so every page links to the official source.
export const LAST_CHECKED = "November 2026";

export const COUNTRIES = {
  australia: {
    slug: "australia", name: "Australia", flag: "🇦🇺", status: "active",
    tagline: "World-class education, diverse opportunities.",
    intro: "Australia combines globally recognised universities, a multicultural student life and a clear post-study work route. Entry rules have tightened in recent years, so a well-prepared, honest application matters more than ever.",
    official: [
      { label: "Student visa (Home Affairs)", href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { label: "Study Australia", href: "https://www.studyaustralia.gov.au" },
    ],
    facts: [
      { label: "Main intakes", value: "February/March and July (some courses also Nov)" },
      { label: "Student visa", value: "Subclass 500, with Genuine Student requirement" },
      { label: "Living-cost funds", value: "About AUD 29,710 per year, plus tuition and travel" },
      { label: "Visa fee", value: "AUD 2,000 to 2,500 (rose again from July 2026, check current fee)" },
      { label: "Work while studying", value: "Up to 48 hours per fortnight in term" },
      { label: "After study", value: "Temporary Graduate visa (subclass 485)" },
    ],
    why: [
      "Several universities consistently rank in the global top 100",
      "Courses are practical, with internships and industry links",
      "Safe, multicultural cities and a large Indian community",
      "Defined post-study work visa for eligible graduates",
      "Strong fields: IT, engineering, health, business, hospitality",
    ],
    fields: ["IT & Data Science", "Engineering", "Nursing & Health", "Business & Accounting", "Hospitality & Tourism", "Education"],
    universities: [
      { group: "Group of Eight (research-intensive)", list: ["University of Melbourne", "University of Sydney", "Australian National University", "UNSW Sydney", "Monash University", "University of Queensland", "University of Adelaide", "University of Western Australia"] },
      { group: "Popular for career-focused courses", list: ["UTS", "RMIT", "Deakin University", "Macquarie University", "Griffith University", "Curtin University", "QUT"] },
    ],
    costs: [
      { label: "Bachelor's tuition", value: "AUD 20,000 to 45,000 / year" },
      { label: "Master's tuition", value: "AUD 22,000 to 50,000 / year" },
      { label: "Living costs (visa benchmark)", value: "AUD 29,710 / year" },
      { label: "Health cover (OSHC)", value: "Compulsory for the whole visa period" },
    ],
    viz: { cur: "AUD", scale: 60000, bars: [["Bachelor's tuition", 20000, 45000], ["Master's tuition", 22000, 50000], ["Living costs (visa benchmark)", 29710, 29710]] },
    costNote: "Ranges are indicative and vary a lot by university, course and city. Medicine and some specialist courses cost more.",
    requirements: [
      { title: "Academics", text: "Class 12 for Bachelor's (usually 60 to 75%+ depending on course), Bachelor's degree for Master's. Top universities ask for more." },
      { title: "English", text: "Commonly IELTS 6.0 to 6.5 overall for most courses. PTE and TOEFL are also accepted. Each university sets its own score." },
      { title: "Genuine Student", text: "You must explain why this course, why Australia and how it fits your future. Generic or copied statements are a common refusal reason." },
      { title: "Funds & health cover", text: "Show you can pay tuition, living costs and travel, and hold OSHC for your whole stay." },
    ],
    steps: ["Shortlist courses and universities", "Check entry and English requirements", "Apply and receive an offer", "Accept offer and pay deposit to get your CoE", "Arrange OSHC and prepare financial evidence", "Lodge visa with Genuine Student statement", "Book accommodation and fly"],
    post: "Eligible graduates can apply for the Temporary Graduate visa (485) to work in Australia after study. The length depends on your qualification and rules have changed recently, so confirm the current duration for your course before you commit.",
    faqs: [
      { q: "Is IELTS compulsory for Australia?", a: "Almost always you need an English test (IELTS, PTE, TOEFL or similar). Some universities accept alternatives such as Duolingo or a medium-of-instruction letter for certain courses, but the visa side may still ask for a test. Check your specific course." },
      { q: "How much money do I need to show?", a: "The government living-cost benchmark is about AUD 29,710 per year, on top of your tuition and travel. Funds must be genuine and clearly sourced; sudden unexplained deposits are risky." },
      { q: "Can I work while studying?", a: "Yes. Student visa holders can generally work up to 48 hours per fortnight during study periods and full-time in official breaks. Do not rely on work to pay tuition." },
      { q: "Can I stay and work after my degree?", a: "Many graduates can apply for the Temporary Graduate visa (485). It is not automatic and conditions change, so check the latest rules." },
      { q: "Is it harder to get a student visa now?", a: "Yes, rules are stricter than before, with caps on new enrolments at provider level and more scrutiny of the Genuine Student statement. Good preparation makes a real difference." },
    ],
  },

  "new-zealand": {
    slug: "new-zealand", name: "New Zealand", flag: "🇳🇿", status: "active",
    tagline: "Quality education and a welcoming environment.",
    intro: "New Zealand offers internationally respected qualifications, smaller class sizes, a safe and friendly environment and a clear path from study to work. It suits students who prefer a calmer pace and close teacher support.",
    official: [
      { label: "Fee Paying Student Visa (INZ)", href: "https://www.immigration.govt.nz/visas/fee-paying-student-visa/" },
      { label: "Study with New Zealand", href: "https://www.studywithnewzealand.govt.nz" },
    ],
    facts: [
      { label: "Main intakes", value: "February and July (some providers have more)" },
      { label: "Student visa", value: "Fee Paying Student Visa" },
      { label: "Living-cost funds", value: "About NZD 20,000 per year, plus tuition" },
      { label: "Visa fee", value: "About NZD 850 (online)" },
      { label: "Work while studying", value: "Up to 25 hours per week in term (since Nov 2025)" },
      { label: "After study", value: "Post Study Work Visa, depending on level and length of study" },
    ],
    why: [
      "All eight universities are internationally ranked",
      "Smaller classes and approachable lecturers",
      "Safe, friendly and nature-rich lifestyle",
      "Work rights during study and after graduation for eligible students",
      "Strong fields: agriculture, environment, IT, engineering, health, tourism",
    ],
    fields: ["Agriculture & Environment", "IT & Engineering", "Health & Nursing", "Business & Management", "Tourism & Hospitality", "Design & Creative"],
    universities: [
      { group: "New Zealand's eight universities", list: ["University of Auckland", "University of Otago", "University of Canterbury", "Victoria University of Wellington", "Massey University", "University of Waikato", "Lincoln University", "Auckland University of Technology (AUT)"] },
    ],
    costs: [
      { label: "Bachelor's tuition", value: "NZD 22,000 to 40,000 / year" },
      { label: "Master's tuition", value: "NZD 26,000 to 45,000 / year" },
      { label: "Living costs (visa benchmark)", value: "About NZD 20,000 / year" },
      { label: "Health insurance", value: "Required for the period of study" },
    ],
    viz: { cur: "NZD", scale: 60000, bars: [["Bachelor's tuition", 22000, 40000], ["Master's tuition", 26000, 45000], ["Living costs (visa benchmark)", 20000, 20000]] },
    costNote: "Ranges are indicative. PhD students generally pay domestic-level tuition fees. Check each provider's current fee schedule.",
    requirements: [
      { title: "Academics", text: "Class 12 for Bachelor's, Bachelor's degree for Master's. Entry grades vary by university and course." },
      { title: "English", text: "Commonly IELTS 6.0 for Bachelor's and 6.5 for Master's. PTE and TOEFL are also accepted." },
      { title: "Genuine intention", text: "Immigration NZ checks that you genuinely intend to study and that your plan makes sense for your background." },
      { title: "Funds & documents", text: "Bank statements showing funds, medical and police certificates where required, and an offer from an approved provider." },
    ],
    steps: ["Shortlist courses and providers", "Check entry and English requirements", "Apply and receive an offer", "Accept the offer and pay tuition as required", "Prepare funds evidence, medical and police documents", "Apply online for the student visa", "Arrange accommodation and travel"],
    post: "Graduates of eligible qualifications can apply for a Post Study Work Visa. Its length depends on the level and duration of your study, and the rules have been updated recently, so check the current criteria for your course.",
    faqs: [
      { q: "How many hours can I work?", a: "Student visa holders can currently work up to 25 hours a week during term and full-time during scheduled holidays. Conditions are printed on your visa, so check them." },
      { q: "How much funding do I need to show?", a: "Around NZD 20,000 per year for living costs, plus tuition. Always confirm the current amount with Immigration New Zealand before applying." },
      { q: "Is New Zealand cheaper than Australia?", a: "Often, but not always. Tuition and living costs depend on the course and city. Our eligibility checker compares both against your budget." },
      { q: "Can I stay after finishing my degree?", a: "Many graduates can apply for a Post Study Work Visa. Length depends on your qualification level and study length." },
      { q: "How long does the visa take?", a: "Processing times vary by season. Apply at least three months before your course starts." },
    ],
  },

  canada: { slug: "canada", name: "Canada", flag: "🇨🇦", status: "soon", highlights: ["Respected universities and colleges", "Co-op and work-integrated programs", "Pathways to post-graduation work"] },
  "united-states": { slug: "united-states", name: "USA", flag: "🇺🇸", status: "soon", highlights: ["Largest choice of universities and programs", "Strong research and STEM options", "Scholarships and assistantships"] },
  "united-kingdom": { slug: "united-kingdom", name: "United Kingdom", flag: "🇬🇧", status: "soon", highlights: ["Shorter degrees, often 3 years Bachelor's, 1 year Master's", "Historic and globally ranked universities", "Graduate Route for work after study"] },
  germany: { slug: "germany", name: "Germany", flag: "🇩🇪", status: "soon", highlights: ["Low or no tuition at many public universities", "Strong engineering and technology", "Growing English-taught programs"] },
};

export const COUNTRY_LIST = Object.values(COUNTRIES);
