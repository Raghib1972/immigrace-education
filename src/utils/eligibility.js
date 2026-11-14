// Indicative profile check. Not an admission or visa decision.
const ENGLISH = {
  ielts: { label: "IELTS", low: 5.5, good: 6.5, strong: 7 },
  pte: { label: "PTE", low: 42, good: 58, strong: 65 },
  toefl: { label: "TOEFL iBT", low: 60, good: 80, strong: 95 },
};

export function englishLevel(test, score) {
  if (!test || test === "none") return { pts: 1, text: "You haven't taken an English test yet, so your level is unconfirmed.", state: "none" };
  const e = ENGLISH[test]; const s = Number(score);
  if (!s) return { pts: 1, text: "Add your overall score so we can assess your English level.", state: "none" };
  if (s >= e.strong) return { pts: 3, text: `${e.label} ${s} is strong and meets most course requirements.`, state: "strong" };
  if (s >= e.good) return { pts: 2, text: `${e.label} ${s} meets many course requirements. Some courses ask for more.`, state: "good" };
  if (s >= e.low) return { pts: 1, text: `${e.label} ${s} is below what most degrees ask for. A retake after focused preparation is advisable.`, state: "basic" };
  return { pts: 0, text: `${e.label} ${s} is well below typical degree requirements.`, state: "low" };
}

export function academicLevel(pct) {
  const p = Number(pct);
  if (p >= 75) return { pts: 3, text: `${p}% is a strong academic record for most universities.`, state: "strong" };
  if (p >= 65) return { pts: 2, text: `${p}% is solid and fits many universities.`, state: "good" };
  if (p >= 55) return { pts: 1, text: `${p}% is borderline for some courses. Shortlist carefully.`, state: "basic" };
  return { pts: 0, text: `${p}% is low for direct entry at most universities. Pathway or foundation programmes may be worth exploring.`, state: "low" };
}

const TIERS = {
  strong: "Competitive universities (for example Group of Eight in Australia or Auckland and Otago in New Zealand) are worth targeting, along with solid mid-tier options.",
  good: "Good mid-tier universities should be realistic, with a few competitive options as stretch choices.",
  basic: "Focus on universities and courses with lower entry thresholds, and consider pathway or diploma routes.",
  low: "Direct entry may be difficult. Pathway, foundation or diploma programmes are the more realistic route.",
};

export function assess({ country, level, percent, englishTest, englishScore, experience }) {
  const acad = academicLevel(percent);
  const eng = englishLevel(englishTest, englishScore);
  const exp = Number(experience) || 0;
  const bonus = level === "pg" && exp >= 2 ? 1 : 0;
  const total = acad.pts + eng.pts + bonus; // max 7
  const verdict = total >= 5 ? "Realistic" : total >= 3 ? "Need to strengthen" : "Significant work needed";

  const actions = [];
  if (eng.state === "none") actions.push({ when: "Month 1", text: "Take a free mock test, choose between IELTS, PTE and TOEFL, and book your exam date." });
  if (["basic", "low"].includes(eng.state)) actions.push({ when: "Months 1 to 3", text: "Join structured English test preparation and aim for a score that meets your target courses, then retake the exam.", to: "/preparation" });
  if (eng.state === "good") actions.push({ when: "Month 1", text: "Check your target courses' minimum band in each skill. A small improvement can widen your options.", to: "/preparation" });
  if (["basic", "low"].includes(acad.state)) actions.push({ when: "Month 1", text: "Talk to a counsellor about pathway, diploma or foundation options that build towards a degree." });
  if (level === "pg" && exp < 2) actions.push({ when: "Months 1 to 3", text: "Strengthen your profile with internships, projects or certifications relevant to your course." });
  actions.push({ when: "Months 2 to 3", text: "Shortlist 6 to 8 courses across ambitious, realistic and safe choices, and start your statement of purpose." });
  actions.push({ when: "Month 3", text: "Review budget and funds against the visa living-cost requirement for your country." });

  return { verdict, total, acad, eng, tier: TIERS[acad.state], actions: actions.slice(0, 5), country, level };
}
