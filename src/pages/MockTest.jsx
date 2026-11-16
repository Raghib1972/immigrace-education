import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import BookingForm from "../components/common/BookingForm";
import { Ring } from "../components/viz/Charts";
import { MOCK } from "../data/prepData";
import readyImg from "../assets/test/ready.jpg";

const band = (s) => s >= 8 ? ["Strong foundation", "Your basics look solid. A full mock test will show where to push your score higher. Focus on timing and the speaking and writing tasks."]
  : s >= 5 ? ["Developing", "You have a workable base with some gaps. A structured plan targeting grammar accuracy and vocabulary can lift your score."]
  : ["Building foundations", "You'd benefit from strengthening core grammar and vocabulary before exam technique. Start earlier and build gradually."];

const MockTest = () => {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState([]);
  const done = i === MOCK.length;
  const q = MOCK[i];
  const score = ans.filter((a, n) => a === MOCK[n].a).length;
  const [label, advice] = band(score);

  return (
    <>
      <Seo title="Free Mini Mock Test" description="A quick 10-question English check to see where you stand before IELTS, PTE or TOEFL." />
      <section className="hero-wash"><div className="wrap pt-5 pb-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Prepare", to: "/preparation" }, { label: "Mini Mock Test" }]} />
        <div className="mt-8 grid md:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
          <div>
            <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Free mini mock test</h1>
            <p className="mt-3 max-w-2xl t-lead text-brand-ink">Ten quick questions on grammar, vocabulary and reading. It's a rough check, not an official test or a score prediction.</p>
          </div>
          <img src={readyImg} alt="Two students writing answers on paper" width="1600" height="1066" className="hidden md:block w-full h-44 object-cover rounded-3xl shadow-lg border-4 border-white" />
        </div>
      </div></section>
      <section className="section"><div className="wrap max-w-3xl">
        {!done ? (
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
            <div className="flex items-center gap-3 text-xs text-brand-muted"><div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Progress" aria-valuenow={i} aria-valuemin={0} aria-valuemax={MOCK.length}><div className="h-full bg-brand-blue transition-all" style={{ width: `${(i / MOCK.length) * 100}%` }} /></div>Question {i + 1} of {MOCK.length}</div>
            {q.passage && <p className="mt-5 rounded-xl bg-brand-sky/60 p-4 text-sm text-brand-ink leading-relaxed">{q.passage}</p>}
            <h2 className="mt-5 text-lg sm:text-xl font-extrabold text-brand-navy">{q.q}</h2>
            <div className="mt-4 grid gap-3" role="radiogroup" aria-label={q.q}>
              {q.opts.map((o, n) => <button key={o} type="button" role="radio" aria-checked={false} onClick={() => { setAns([...ans, n]); setTimeout(() => setI((x) => x + 1), 120); }} className="text-left rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium hover:border-brand-blue/50 hover:bg-brand-sky/50">{o}</button>)}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl bg-brand-mint/70 p-6">
              <p className="text-sm font-semibold text-brand-green">Your result</p>
              <div className="mt-2 flex items-center gap-5"><Ring value={score / MOCK.length} size={112} stroke={10} color="#10A37F"><p className="text-3xl font-black text-brand-navy leading-none">{score}<span className="text-base text-brand-muted">/{MOCK.length}</span></p></Ring>
              <p className="text-xl font-extrabold text-brand-navy">{label}</p></div>
              <p className="mt-2 text-brand-ink">{advice}</p>
              <p className="mt-3 text-xs text-brand-muted">A short quiz can't measure your real level. For an accurate picture, take a full-length mock test with feedback.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Btn to="/preparation/test-selector" variant="navy" arrow>Which test should I take?</Btn>
              <Btn to="/preparation" variant="outline">See our courses</Btn>
              <button onClick={() => { setAns([]); setI(0); }} className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-sky"><RotateCcw className="w-4 h-4" />Retake</button>
            </div>
            <BookingForm type="mock-test" source="mini-mock-test" title="Get a full mock test and study plan" button="Request Free Mock Test" defaultMessage={`I scored ${score}/${MOCK.length} on the mini mock test (${label}).`} />
          </div>
        )}
      </div></section>
    </>
  );
};
export default MockTest;
