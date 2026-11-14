export const QUIZ_COUNTRIES = {
  au: { name: "Australia", slug: "australia", flag: "🇦🇺", live: true, blurb: "Big, diverse cities, practical courses and a defined post-study work visa." },
  nz: { name: "New Zealand", slug: "new-zealand", flag: "🇳🇿", live: true, blurb: "Calm, safe and close-knit, with strong support for students and nature-led fields." },
  ca: { name: "Canada", slug: "canada", flag: "🇨🇦", live: false, blurb: "Welcoming and work-integrated programs, with cold winters." },
  us: { name: "USA", slug: "united-states", flag: "🇺🇸", live: false, blurb: "Largest choice of universities and strong research and STEM options." },
  uk: { name: "United Kingdom", slug: "united-kingdom", flag: "🇬🇧", live: false, blurb: "Shorter degrees and globally ranked universities." },
  de: { name: "Germany", slug: "germany", flag: "🇩🇪", live: false, blurb: "Low-cost public universities and strong engineering." },
};

// Weights are a judgement-based guide, not data. Tune freely.
export const QUIZ = [
  { id: "budget", q: "What is your total yearly budget (tuition + living)?", opts: [
    { l: "Under ₹15 lakh", w: { de: 3, nz: 1 } },
    { l: "₹15 to 25 lakh", w: { de: 2, nz: 2, uk: 1, ca: 1, au: 1 } },
    { l: "₹25 to 40 lakh", w: { au: 2, ca: 2, uk: 2, nz: 1, us: 1 } },
    { l: "₹40 lakh or more", w: { us: 3, uk: 2, au: 1, ca: 1 } },
  ]},
  { id: "goal", q: "What matters most to you after your degree?", opts: [
    { l: "Working and building a life abroad", w: { ca: 3, au: 2, nz: 2, de: 1 } },
    { l: "A top-ranked name or research career", w: { us: 3, uk: 3, au: 1 } },
    { l: "Starting my career quickly", w: { uk: 3, au: 1, ca: 1 } },
    { l: "Keeping costs as low as possible", w: { de: 3, nz: 1 } },
  ]},
  { id: "level", q: "What level will you study?", opts: [
    { l: "Bachelor's", w: { au: 1, nz: 1, ca: 1, us: 1, uk: 1 } },
    { l: "Master's (coursework)", w: { uk: 2, au: 1, ca: 1, nz: 1 } },
    { l: "Master's / PhD (research)", w: { us: 2, de: 2, uk: 1 } },
  ]},
  { id: "life", q: "What kind of place suits you?", opts: [
    { l: "Big, busy, multicultural cities", w: { uk: 2, au: 1, us: 1, ca: 1 } },
    { l: "Calm, safe and close to nature", w: { nz: 3, ca: 1, au: 1 } },
    { l: "A balance of both", w: { au: 2, ca: 1, de: 1 } },
  ]},
  { id: "climate", q: "Which climate do you prefer?", opts: [
    { l: "Warm and sunny", w: { au: 3, us: 1 } },
    { l: "Mild and moderate", w: { nz: 2, uk: 1, de: 1 } },
    { l: "I'm fine with cold winters", w: { ca: 3, de: 1, uk: 1 } },
  ]},
  { id: "field", q: "Which field are you most likely to study?", opts: [
    { l: "Technology or engineering", w: { de: 2, us: 2, ca: 1, au: 1 } },
    { l: "Health or nursing", w: { au: 2, nz: 1, uk: 1, ca: 1 } },
    { l: "Business or management", w: { uk: 2, au: 1, us: 1 } },
    { l: "Agriculture or environment", w: { nz: 3, au: 1 } },
    { l: "Creative or design", w: { uk: 2, us: 1, au: 1 } },
  ]},
];
