import { useState } from "react";

// IELTS overall band: average of four skills, rounded to the nearest half band
// (x.25 rounds up to x.5, x.75 rounds up to the next whole band).
export const overallBand = (scores) => {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const f = Math.floor(avg), r = avg - f;
  return { avg, overall: r < 0.25 ? f : r < 0.75 ? f + 0.5 : f + 1 };
};

const SKILLS = ["Listening", "Reading", "Writing", "Speaking"];
const BandCalculator = () => {
  const [s, setS] = useState([7, 6.5, 6, 6.5]);
  const { avg, overall } = overallBand(s);
  return (
    <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-6">
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        {SKILLS.map((k, i) => (
          <div key={k}>
            <label htmlFor={`band-${k}`} className="flex justify-between text-sm font-semibold text-brand-navy"><span>{k}</span><span>{s[i].toFixed(1)}</span></label>
            <input id={`band-${k}`} type="range" min="0" max="9" step="0.5" value={s[i]} onChange={(e) => setS(s.map((x, j) => (j === i ? Number(e.target.value) : x)))} className="w-full accent-[#F47721]" />
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-brand-sky/70 p-4 flex flex-wrap items-center gap-x-8 gap-y-1" role="status" aria-live="polite">
        <p className="text-sm text-brand-ink">Average of four skills: <strong>{avg.toFixed(2)}</strong></p>
        <p className="text-lg font-extrabold text-brand-navy">Overall band: <span className="text-brand-orange">{overall.toFixed(1)}</span></p>
      </div>
      <p className="mt-3 text-xs text-brand-muted">Illustration only. Institutions can set separate minimum scores for each skill, so always check the exact requirement.</p>
    </div>
  );
};
export default BandCalculator;
