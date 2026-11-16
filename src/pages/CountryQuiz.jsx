import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import { Meter } from "../components/viz/Charts";
import { QUIZ, QUIZ_COUNTRIES } from "../data/quizData";

const CountryQuiz = () => {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState({}); // qid -> option index
  const done = i === QUIZ.length;
  const q = QUIZ[i];

  const ranking = () => {
    const t = Object.fromEntries(Object.keys(QUIZ_COUNTRIES).map((k) => [k, 0]));
    QUIZ.forEach((qq) => { const o = qq.opts[picked[qq.id]]; if (o) Object.entries(o.w).forEach(([k, v]) => { t[k] += v; }); });
    const sorted = Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const top = sorted[0][1] || 1;
    return sorted.map(([k, s]) => ({ k, ...QUIZ_COUNTRIES[k], pct: s / top, fit: s / top >= 0.8 ? "Strong fit" : "Good fit" }));
  };

  return (
    <>
      <Seo title="Which Country Should I Study In?" description="Answer 6 questions and get a personalised ranking of study destinations." />
      <section className="hero-wash">
        <div className="wrap pt-5 pb-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: "Country Quiz" }]} />
          <div className="mt-8 grid md:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <div>
              <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Which country should I study in?</h1>
              <p className="mt-3 max-w-2xl t-lead text-brand-ink">Six quick questions. We'll rank the destinations that best match your budget, goals and lifestyle.</p>
            </div>
            <div className="hidden md:block rounded-3xl overflow-hidden shadow-lg border-4 border-white" data-no-reveal>
              <img src="/images/study-abroad/study-destinations.jpg" alt="A traveller sitting on a globe surrounded by landmarks" width="740" height="416" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap max-w-3xl">
          {!done ? (
            <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
              <div className="flex items-center gap-3 text-xs text-brand-muted"><div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Progress" aria-valuenow={i} aria-valuemin={0} aria-valuemax={QUIZ.length}><div className="h-full bg-brand-blue transition-all" style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>Question {i + 1} of {QUIZ.length}</div>
              <h2 className="mt-5 t-lead-lg font-extrabold text-brand-navy">{q.q}</h2>
              <div className="mt-5 grid gap-3" role="radiogroup" aria-label={q.q}>
                {q.opts.map((o, n) => (
                  <button key={o.l} type="button" role="radio" aria-checked={picked[q.id] === n}
                    onClick={() => { setPicked({ ...picked, [q.id]: n }); setTimeout(() => setI((x) => x + 1), 150); }}
                    className={`text-left rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${picked[q.id] === n ? "border-brand-blue bg-brand-sky" : "border-slate-200 hover:border-brand-blue/50"}`}>{o.l}</button>
                ))}
              </div>
              {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue"><ArrowLeft className="w-4 h-4" />Back</button>}
            </div>
          ) : (
            <div>
              <h2 className="t-h2 font-extrabold text-brand-navy">Your best-fit destinations</h2>
              <div className="mt-5 space-y-4">
                {ranking().map((c, n) => (
                  <article key={c.k} className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-4">
                    <span className="t-h1" aria-hidden="true">{c.flag}</span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-extrabold text-brand-navy">#{n + 1} {c.name}</h3><span className="text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-1">{c.fit}</span>{!c.live && <span className="text-xs rounded bg-slate-100 text-brand-muted px-2 py-0.5">Guide coming soon</span>}</div>
                      <p className="mt-1 text-sm text-brand-muted">{c.blurb}</p><Meter className="mt-3" value={c.pct} label="Match with your answers" right={`${Math.round(c.pct * 100)}%`} color={n === 0 ? "bg-brand-green" : "bg-brand-blue"} />
                      <Link to={`/study-abroad/${c.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline">{c.live ? `Read the ${c.name} guide` : `Talk to us about ${c.name}`}<ArrowRight className="w-4 h-4" /></Link>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-brand-muted">This ranking is a starting point based on general patterns, not advice on your individual case.</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Btn to="/study-abroad/eligibility" variant="navy" arrow>Check My Eligibility</Btn>
                <Btn to="/career/counselling" variant="outline">Discuss with a Counsellor</Btn>
                <button onClick={() => { setPicked({}); setI(0); }} className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-sky"><RotateCcw className="w-4 h-4" />Retake</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
export default CountryQuiz;
