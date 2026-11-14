import { AREAS, QUESTIONS } from "../data/careerData";

/** answers: { [questionId]: string[] of option ids } */
export function scoreAnswers(answers) {
  const totals = Object.fromEntries(Object.keys(AREAS).map((k) => [k, 0]));
  QUESTIONS.forEach((q) => {
    (answers[q.id] || []).forEach((oid) => {
      const opt = q.options.find((o) => o.id === oid);
      if (opt) Object.entries(opt.w).forEach(([k, v]) => { totals[k] += v; });
    });
  });
  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const top = ranked[0][1] || 1;
  return ranked.slice(0, 3).map(([key, score], i) => {
    const ratio = score / top;
    return { key, score, rank: i + 1, label: ratio >= 0.85 ? "Strong match" : ratio >= 0.6 ? "Good match" : "Worth exploring" };
  });
}

/** Normalised 0..1 score for every area (used by the radar chart). */
export function areaScores(answers) {
  const totals = Object.fromEntries(Object.keys(AREAS).map((k) => [k, 0]));
  QUESTIONS.forEach((q) => (answers[q.id] || []).forEach((oid) => {
    const opt = q.options.find((o) => o.id === oid);
    if (opt) Object.entries(opt.w).forEach(([k, v]) => { totals[k] += v; });
  }));
  const top = Math.max(...Object.values(totals), 1);
  return Object.entries(totals).map(([key, v]) => ({ key, ratio: v / top }));
}

/** Pick 5 careers: 2 from #1, 2 from #2, 1 from #3. */
export function pickCareers(matches) {
  const take = [2, 2, 1];
  return matches.flatMap((m, i) => AREAS[m.key].careers.slice(0, take[i]).map((c) => ({ ...c, areaKey: m.key })));
}
