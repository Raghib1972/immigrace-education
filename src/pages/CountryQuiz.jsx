import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import { QUIZ, QUIZ_COUNTRIES } from "../data/quizData";

// What to verify: neutral, course- and rule-level checks (no outcome claims). Keyed by quiz country code.
const VERIFY = {
  au: ["Whether your course and its entry requirements are available at the provider", "Total annual cost for the city and institution", "Current official study-visa conditions"],
  nz: ["Whether your desired programme is available and its entry requirements", "Total annual cost, including living costs", "Current official study-visa conditions"],
  ca: ["Programme and institution requirements, including any provincial attestation needs", "Total annual cost and current funds rules", "Whether the course is eligible for any post-study work options"],
  us: ["Admission requirements and any tests the university asks for", "Total cost after any funding you can confirm", "Current student-visa and work-training rules"],
  uk: ["Entry requirements and English-test acceptance for the course", "Total cost, including the health surcharge and living costs", "Current official Student visa and graduate-stay rules"],
  de: ["Whether the programme is taught in English or German, and the language proof needed", "Tuition rules for the state or university, plus living costs and blocked-account funds", "APS, recognition and application-route requirements"],
};
// Short answer-specific reasons: derived from the highest-weighted answers that favoured the country.
const reasonsFor = (k, picked) => QUIZ.map((qq) => { const o = qq.opts[picked[qq.id]]; return o && o.w[k] ? { w: o.w[k], text: `You chose “${o.l}”.` } : null; }).filter(Boolean).sort((a, b) => b.w - a.w).slice(0, 3).map((r) => r.text);

const CountryQuiz = () => {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState({}); // question id -> option index (kept when going Back)
  const done = i === QUIZ.length;
  const q = QUIZ[i];

  const ranking = () => {
    const t = Object.fromEntries(Object.keys(QUIZ_COUNTRIES).map((k) => [k, 0]));
    QUIZ.forEach((qq) => { const o = qq.opts[picked[qq.id]]; if (o) Object.entries(o.w).forEach(([k, v]) => { t[k] += v; }); });
    return Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => ({ k, ...QUIZ_COUNTRIES[k], why: reasonsFor(k, picked), verify: VERIFY[k] }));
  };
  const top = done ? ranking() : [];
  const shortlist = `/free-study-abroad-counselling?source=country-quiz&dest=${encodeURIComponent("Multiple destinations")}&note=${encodeURIComponent(`Country quiz top destinations: ${top.map((c) => c.name).join(", ")}. Answers: ${QUIZ.map((qq) => qq.opts[picked[qq.id]]?.l).filter(Boolean).join("; ")}`.slice(0, 290))}`;

  return (
    <>
      <Seo title="Which Country Could Be Right for Your Studies?" description="Answer six quick questions to explore study destinations aligned with your priorities. A starting point, not a prediction of admission or visa outcomes." />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
        <div className="wrap pt-5 pb-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: "Country Quiz" }]} />
          <div className="mt-8 grid md:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">Which Country Could Be Right for Your Studies?</h1>
              <p className="mt-3 max-w-2xl text-brand-ink leading-relaxed">Answer six quick questions to explore destinations aligned with your priorities. Your results are a starting point, not a prediction of admission, employment or visa outcomes.</p>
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
              <div className="flex items-center gap-3 text-xs text-brand-muted">
                <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Progress" aria-valuenow={i + 1} aria-valuemin={1} aria-valuemax={QUIZ.length}><div className="h-full bg-brand-orange transition-all" style={{ width: `${((i + 1) / QUIZ.length) * 100}%` }} /></div>
                <span className="font-semibold">Question {i + 1} of {QUIZ.length}</span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-brand-navy">{q.q}</h2>
              <div className="mt-5 grid gap-3" role="radiogroup" aria-label={q.q}>
                {q.opts.map((o, n) => (
                  <button key={o.l} type="button" role="radio" aria-checked={picked[q.id] === n}
                    onClick={() => { setPicked({ ...picked, [q.id]: n }); setTimeout(() => setI((x) => x + 1), 150); }}
                    className={`text-left rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${picked[q.id] === n ? "border-brand-orange bg-[#FFF4EC]" : "border-slate-200 hover:border-brand-blue/50"}`}>{o.l}</button>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                {i > 0 ? <button type="button" onClick={() => setI(i - 1)} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue"><ArrowLeft className="w-4 h-4" />Back</button> : <span />}
                {picked[q.id] !== undefined && <button type="button" onClick={() => setI(i + 1)} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">{i === QUIZ.length - 1 ? "View my destinations" : "Next"}<ArrowRight className="w-4 h-4" /></button>}
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">Destinations Worth Exploring</h2>
              <p className="mt-2 text-brand-ink">Based on your selected priorities, these countries may be worth investigating. Your final choice should depend on a real course, institution, total cost and current requirements.</p>
              <div className="mt-5 space-y-4">
                {top.map((c, n) => (
                  <article key={c.k} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl" aria-hidden="true">{c.flag}</span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-extrabold text-brand-navy">{c.name}</h3><span className="text-xs font-bold rounded-full bg-brand-sky text-brand-blue px-2.5 py-1">Result {n + 1}</span><span className="text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-1">Worth exploring</span></div>
                        <p className="mt-1 text-sm text-brand-muted">{c.blurb}</p>
                        <div className="mt-3 grid sm:grid-cols-2 gap-4 text-sm">
                          <div><h4 className="font-bold text-brand-navy">Why it appeared</h4><ul className="mt-1 list-disc pl-5 text-brand-ink space-y-1">{c.why.map((w) => <li key={w}>{w}</li>)}</ul></div>
                          <div><h4 className="font-bold text-brand-navy">What to verify</h4><ul className="mt-1 list-disc pl-5 text-brand-ink space-y-1">{c.verify.map((w) => <li key={w}>{w}</li>)}</ul></div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <Link to={`/study-abroad/${c.slug}`} className="inline-flex items-center gap-1 rounded-lg bg-brand-navy text-white px-4 py-2 text-sm font-bold hover:bg-brand-ink">Explore Country Guide<ArrowRight className="w-4 h-4" /></Link>
                          <Link to="/career#course-finder" className="inline-flex items-center gap-1 rounded-lg border-2 border-brand-navy text-brand-navy px-4 py-2 text-sm font-bold hover:bg-brand-sky">Compare Courses</Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-xs text-brand-muted">Results show how closely your answers matched general patterns. A higher result does not mean a country is better for everyone. This quiz doesn't check whether a specific course is available, so verify programme-level details before deciding.</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link to={shortlist} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md">Discuss My Destination Shortlist<ArrowRight className="w-4 h-4" /></Link>
                <button onClick={() => setI(QUIZ.length - 1)} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-5 py-3 hover:bg-brand-sky"><ArrowLeft className="w-4 h-4" />Change answer</button>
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
