import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import { Meter } from "../components/viz/Charts";
import { SELECTOR, TESTS } from "../data/prepData";

const REASONS = {
  ielts: "You lean towards a face-to-face speaking test, handwriting or a varied question style, and IELTS is widely accepted for your plans.",
  pte: "Your answers point to a computer-based test with technique-driven tasks and quicker results.",
  toefl: "Your answers point to an academic, computer-based test, which is common for North American universities.",
};

const TestSelector = () => {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState({});
  const done = i === SELECTOR.length;
  const q = SELECTOR[i];

  const result = () => {
    const t = { ielts: 0, pte: 0, toefl: 0 };
    SELECTOR.forEach((s) => { const o = s.opts[pick[s.id]]; if (o) Object.entries(o.w).forEach(([k, v]) => { t[k] += v; }); });
    const ranked = Object.entries(t).sort((a, b) => b[1] - a[1]);
    const notes = SELECTOR.map((s) => s.opts[pick[s.id]]?.note).filter(Boolean);
    return { ranked, notes, tie: ranked[0][1] - ranked[1][1] <= 1 };
  };

  return (
    <>
      <Seo title="Which Test Should I Take?" description="Answer 8 questions and get a recommendation for IELTS, PTE or TOEFL." />
      <section className="hero-wash"><div className="wrap pt-5 pb-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Prepare", to: "/preparation" }, { label: "Test Selector" }]} />
        <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Which test should I take?</h1>
        <p className="mt-3 max-w-2xl t-lead text-brand-ink">Eight quick questions, one clear recommendation.</p>
      </div></section>
      <section className="section"><div className="wrap max-w-3xl">
        {!done ? (
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
            <div className="flex items-center gap-3 text-xs text-brand-muted"><div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Progress" aria-valuenow={i} aria-valuemin={0} aria-valuemax={SELECTOR.length}><div className="h-full bg-brand-blue transition-all" style={{ width: `${(i / SELECTOR.length) * 100}%` }} /></div>Question {i + 1} of {SELECTOR.length}</div>
            <h2 className="mt-5 t-lead-lg font-extrabold text-brand-navy">{q.q}</h2>
            <div className="mt-5 grid gap-3" role="radiogroup" aria-label={q.q}>
              {q.opts.map((o, n) => <button key={o.l} type="button" role="radio" aria-checked={pick[q.id] === n} onClick={() => { setPick({ ...pick, [q.id]: n }); setTimeout(() => setI((x) => x + 1), 150); }} className={`text-left rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${pick[q.id] === n ? "border-brand-blue bg-brand-sky" : "border-slate-200 hover:border-brand-blue/50"}`}>{o.l}</button>)}
            </div>
            {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue"><ArrowLeft className="w-4 h-4" />Back</button>}
          </div>
        ) : (() => {
          const { ranked, notes, tie } = result();
          const [best, second] = [TESTS[ranked[0][0]], TESTS[ranked[1][0]]];
          return (
            <div>
              <p className="text-sm font-semibold text-brand-blue">Our recommendation</p>
              <h2 className="t-h2 font-extrabold text-brand-navy">{best.name}</h2>
              <p className="mt-3 text-brand-ink">{REASONS[best.slug]}</p>
              <div className="mt-5 space-y-3 rounded-2xl bg-white border border-slate-100 p-4">{ranked.map(([k, v]) => <Meter key={k} label={TESTS[k].name} right={`${Math.round((v / Math.max(ranked[0][1], 1)) * 100)}%`} value={v / Math.max(ranked[0][1], 1)} color={k === ranked[0][0] ? "bg-brand-green" : "bg-brand-blue/60"} />)}</div>
              {tie && <p className="mt-3 rounded-xl bg-brand-sky p-4 text-sm text-brand-ink"><b>{second.name}</b> scored almost the same, so both could work for you. Take the one your university or visa category lists.</p>}
              {notes.map((n) => <p key={n} className="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{n}</p>)}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Btn to={`/preparation/${best.slug}`} variant="navy" arrow>See {best.name} courses</Btn>
                <Btn to="/preparation/mock-test" variant="outline">Try a mini mock test</Btn>
                <button onClick={() => { setPick({}); setI(0); }} className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-sky"><RotateCcw className="w-4 h-4" />Retake</button>
              </div>
              <p className="mt-5 text-xs text-brand-muted">This is guidance based on general patterns. Always check which tests your target university and visa category accept. <Link to="/career/counselling" className="underline">Talk to a counsellor</Link> if you're unsure.</p>
            </div>
          );
        })()}
      </div></section>
    </>
  );
};
export default TestSelector;
