// Articles. Body blocks: { t: "h2" | "p" | "ul", x: string | string[] }.
// Facts were checked in Nov 2026; keep the "check official sources" notes when editing.
export const CATEGORIES = { all: "All", career: "Career", "study-abroad": "Study Abroad", "test-prep": "Test Prep" };

export const POSTS = [
  {
    slug: "ielts-vs-pte-vs-toefl", category: "test-prep", date: "2026-11-05", emoji: "📝", featured: true,
    title: "IELTS vs PTE vs TOEFL: Which English Test Is Right for You?",
    excerpt: "The three tests are all widely accepted, but they feel very different. Here is how to choose without guessing.",
    cta: { label: "Take the 2-minute test selector", to: "/preparation/test-selector" },
    body: [
      { t: "p", x: "If you are applying to universities abroad, you will almost certainly need one English test. The good news is that most institutions in Australia and New Zealand accept IELTS, PTE Academic and TOEFL. The better question is not which test is best, but which one suits you." },
      { t: "h2", x: "How they differ" },
      { t: "ul", x: [
        "IELTS: scored in bands from 0 to 9. Speaking is a face-to-face conversation with an examiner. You can take it on paper or computer at a test centre.",
        "PTE Academic: scored from 10 to 90. It is fully computer-based, and your speaking is recorded and scored automatically. It takes about two hours.",
        "TOEFL iBT: redesigned in January 2026. It is shorter, Reading and Listening adapt to your level, and scores use a new 1 to 6 band scale shown alongside the older 0 to 120 scale for now.",
      ]},
      { t: "h2", x: "Which one for which student" },
      { t: "p", x: "Students who like talking to a real person and writing by hand often feel more comfortable with IELTS. Students who type quickly, prefer technique-driven tasks and want faster results often like PTE. Students applying to North American universities frequently choose TOEFL because many schools list it." },
      { t: "h2", x: "Check before you book" },
      { t: "p", x: "Whatever the quiz says, the test that matters is the one your university and visa category accept. Minimum scores also differ by course, and some require a minimum in each skill. Confirm on the university's website before you pay for an exam." },
      { t: "h2", x: "A practical way to decide" },
      { t: "ul", x: ["List your shortlisted courses and note which tests they accept.", "Try a free sample of each format.", "Pick the one where your practice scores are highest with the least stress.", "Give yourself enough time. Many students prepare for several weeks."] },
    ],
  },
  {
    slug: "choose-career-after-12th", category: "career", date: "2026-11-02", emoji: "🎯",
    title: "How to Choose a Career After Class 12 (Without the Pressure)",
    excerpt: "A calm, practical way to move from \"I don't know\" to a shortlist you can actually research.",
    cta: { label: "Take the free career assessment", to: "/career#assessment" },
    body: [
      { t: "p", x: "Choosing a career at 17 or 18 feels huge, and everyone around you has an opinion. The goal is not to find the one perfect answer. It is to narrow many options to two or three you can test properly." },
      { t: "h2", x: "1. Start with yourself, not the course" },
      { t: "p", x: "Notice what you enjoy, what you are good at, and what kind of work environment suits you. A career that matches your interests and strengths is easier to stay committed to than one chosen only for salary or status." },
      { t: "h2", x: "2. Explore fields, not just famous degrees" },
      { t: "p", x: "Many students only know engineering, medicine and management. In reality there are dozens of fields, from data and design to public health and renewable energy. Read about what people in each field do every day." },
      { t: "h2", x: "3. Check the practical side" },
      { t: "ul", x: ["How long is the degree, and what does it cost?", "Are there entrance exams, and when?", "What can you do after: jobs, further study, or work abroad?", "Does the career need a licence or registration, especially if you want to work in another country?"] },
      { t: "h2", x: "4. Talk to real people" },
      { t: "p", x: "Speak with someone working in the field, a senior student, or a counsellor. One honest conversation often tells you more than hours of searching." },
      { t: "h2", x: "5. Keep the door open" },
      { t: "p", x: "Choose a path that lets you adjust later. Many degrees lead to several careers, and skills like communication, data and problem solving travel across fields." },
    ],
  },
  {
    slug: "study-in-australia-2026-guide", category: "study-abroad", date: "2026-10-28", emoji: "🇦🇺",
    title: "Studying in Australia in 2026: What Indian Students Should Know",
    excerpt: "Rules have tightened. Here is what to prepare, what it costs, and where applications go wrong.",
    cta: { label: "Read our Australia guide", to: "/study-abroad/australia" },
    body: [
      { t: "p", x: "Australia remains a popular choice for Indian students, but the student visa process is stricter than it used to be. A well-prepared application matters more than ever. This is a summary. Always confirm current rules with the Department of Home Affairs." },
      { t: "h2", x: "Money you will need to show" },
      { t: "p", x: "The government's living-cost benchmark for the main applicant is about AUD 29,710 per year, on top of tuition and travel. Funds should be genuine and clearly documented. Large, unexplained deposits can raise questions." },
      { t: "h2", x: "The Genuine Student requirement" },
      { t: "p", x: "Since 2024 the Genuine Student requirement has replaced the older Genuine Temporary Entrant test. You need to explain, in your own words, why this course, why Australia and how it fits your future. Copied or generic statements are a common reason for refusal." },
      { t: "h2", x: "English and academics" },
      { t: "p", x: "Many courses ask for IELTS 6.0 to 6.5 overall, with PTE and TOEFL also accepted, but each university sets its own level. Academic requirements depend on the course and institution." },
      { t: "h2", x: "Work and life after study" },
      { t: "ul", x: ["Student visa holders can generally work up to 48 hours per fortnight during study periods.", "Eligible graduates may apply for the Temporary Graduate visa (subclass 485). Duration depends on your qualification.", "Visa fees have increased in recent years. Check the current fee before budgeting."] },
      { t: "h2", x: "Common mistakes" },
      { t: "ul", x: ["Choosing a course only because it is cheap or easy to enter.", "Weak or copied Genuine Student statements.", "Applying late, when places or processing slots are tight.", "Not budgeting for health cover, travel and the first months' expenses."] },
    ],
  },
  {
    slug: "australia-vs-new-zealand", category: "study-abroad", date: "2026-10-22", emoji: "🌏",
    title: "Australia or New Zealand? How to Compare Before You Choose",
    excerpt: "Two close neighbours, two different student experiences. A simple framework for deciding.",
    cta: { label: "Find your best-fit country", to: "/study-abroad/country-quiz" },
    body: [
      { t: "p", x: "Australia and New Zealand are often shortlisted together. Both offer respected qualifications, English-language study and a route to work after graduation. The experience, however, can feel quite different." },
      { t: "h2", x: "Size and lifestyle" },
      { t: "p", x: "Australia has large multicultural cities and a big intake of international students. New Zealand is smaller and calmer, with close access to nature and often smaller classes." },
      { t: "h2", x: "Costs and funds" },
      { t: "p", x: "For visa purposes Australia's living-cost benchmark is about AUD 29,710 per year, while New Zealand's is about NZD 20,000. Tuition varies by university and course in both countries, so compare real fee schedules for the programs you like." },
      { t: "h2", x: "Work rights" },
      { t: "p", x: "Australia generally allows up to 48 hours per fortnight in term. New Zealand raised the limit to 25 hours per week from November 2025. Neither should be relied on to pay tuition." },
      { t: "h2", x: "After graduation" },
      { t: "p", x: "Australia offers the Temporary Graduate visa (485) and New Zealand offers a Post Study Work Visa. Length and eligibility depend on your qualification, and the rules change, so check current criteria." },
      { t: "h2", x: "How to decide" },
      { t: "ul", x: ["Start with the course: which country offers it at a university you like?", "Compare total cost, not just tuition.", "Think about the lifestyle you want for several years.", "Check English test and academic requirements for each."] },
    ],
  },
  {
    slug: "is-study-abroad-right-for-you", category: "study-abroad", date: "2026-10-15", emoji: "🧭",
    title: "Is Studying Abroad Right for You? 7 Honest Questions to Ask First",
    excerpt: "Going abroad is not always the answer. These questions help you find out if it is yours.",
    cta: { label: "Book a free counselling session", to: "/career/counselling" },
    body: [
      { t: "p", x: "Studying abroad can be life-changing, and it is also expensive, demanding and not right for everyone. Before you start applications, answer these questions honestly." },
      { t: "h2", x: "The seven questions" },
      { t: "ul", x: [
        "Do I know what I want to study, and why?",
        "Could I get a similar education in India at lower cost?",
        "Can my family and I afford the full cost, including living expenses, without stress?",
        "Am I ready to live independently, far from home?",
        "Do I have the grades and English level for my target courses, or a realistic plan to reach them?",
        "What is my plan after graduation if work visas change?",
        "Am I choosing this for myself, or because of pressure or trends?",
      ]},
      { t: "h2", x: "What your answers tell you" },
      { t: "p", x: "If several answers are unclear, that is useful information, not failure. It may mean you need more time, a clearer course choice or a different route, such as an Indian degree followed by a Master's abroad." },
      { t: "h2", x: "Get a second opinion" },
      { t: "p", x: "A good counsellor will tell you when abroad is not the best fit. If someone promises guaranteed admission or visas, be careful, since no one can guarantee those outcomes." },
    ],
  },
];

export const wordCount = (p) => p.body.reduce((n, b) => n + (Array.isArray(b.x) ? b.x.join(" ") : b.x).split(/\s+/).length, 0);
export const readTime = (p) => Math.max(2, Math.round(wordCount(p) / 200));
export const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
