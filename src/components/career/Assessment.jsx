import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { QUESTIONS, STEPS } from "../../data/careerData";
import { scoreAnswers } from "../../utils/careerScoring";
import { submitLead } from "../../utils/submitLead";

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const Assessment = () => {
  const nav = useNavigate();
  const [i, setI] = useState(0);                       // question index; QUESTIONS.length = lead form
  const [answers, setAnswers] = useState({});
  const [lead, setLead] = useState({ name: "", whatsapp: "", email: "", consent: true });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  const total = QUESTIONS.length;
  const onLead = i === total;
  const q = QUESTIONS[i];
  const step = onLead ? 4 : q.step;
  const picked = (!onLead && answers[q.id]) || [];

  const toggle = (oid) => {
    const cur = answers[q.id] || [];
    let next;
    if (q.max === 1) next = [oid];
    else if (cur.includes(oid)) next = cur.filter((x) => x !== oid);
    else next = cur.length < q.max ? [...cur, oid] : cur;
    setAnswers({ ...answers, [q.id]: next });
  };

  const finish = async (e) => {
    e.preventDefault();
    const er = {};
    if (!lead.name.trim()) er.name = "Please enter your name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(lead.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number.";
    if (!/\S+@\S+\.\S+/.test(lead.email)) er.email = "Enter a valid email address.";
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    const matches = scoreAnswers(answers);
    const payload = { lead: { name: lead.name.trim(), whatsapp: lead.whatsapp.trim(), email: lead.email.trim() }, answers, matches, stage: answers.stage?.[0] || "" };
    try { sessionStorage.setItem("immigrace-career-report", JSON.stringify(payload)); } catch { /* storage unavailable */ }
    await submitLead("career-assessment", { ...payload.lead, stage: payload.stage, topAreas: matches.map((m) => m.key).join(","), answers: JSON.stringify(answers) });
    nav("/career/report", { state: payload });
  };

  const progress = useMemo(() => Math.round(((onLead ? total : i) / total) * 100), [i, onLead, total]);

  return (
    <section id="assessment" className="section scroll-mt-24" aria-labelledby="assess-h">
      <div className="wrap">
        <div className="rounded-3xl bg-brand-sky/60 p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <h2 id="assess-h" className="t-h2 font-extrabold text-brand-navy tracking-tight">Discover Career Directions Worth Exploring</h2>
              <p className="mt-2 text-brand-ink max-w-xl">Your interests, preferences and ambitions can provide useful clues about the kinds of work you may enjoy. Our short Career Discovery assessment helps you reflect on these factors and explore possible career areas, related courses and next steps.</p>
              <p className="mt-2 text-sm text-brand-muted max-w-xl"><b className="text-brand-navy">Before you begin:</b> choose the answers that describe you best, not what you think you should choose. There are no right or wrong answers. Your results help you explore possibilities; they do not define your future.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-brand-ink"><Clock className="w-8 h-8 text-brand-blue" /><span>Takes only<br /><b>5-10 minutes</b></span></div>
          </div>

          {/* Stepper */}
          <ol className="mt-6 flex items-center gap-2" aria-label="Assessment steps">
            {STEPS.map((s, n) => (
              <li key={s} className={`flex items-center gap-2 ${n < STEPS.length - 1 ? "flex-1" : ""}`} aria-current={n === step ? "step" : undefined}>
                <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-xs font-bold ${n < step ? "bg-brand-green text-white" : n === step ? "bg-brand-blue text-white" : "bg-slate-200 text-brand-muted"}`}>
                  {n < step ? <Check className="w-4 h-4" /> : n + 1}
                </span>
                <span className={`text-sm whitespace-nowrap sr-only sm:not-sr-only ${n === step ? "font-bold text-brand-navy" : "text-brand-muted"}`}>{s}</span>
                {n < STEPS.length - 1 && <span className="flex-1 min-w-2 h-px bg-slate-300" aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <p className="sm:hidden mt-2 text-sm font-bold text-brand-navy" aria-hidden="true">Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>

          <div className="mt-5 rounded-2xl bg-white shadow-sm p-4 sm:p-7">
            {!onLead ? (
              <>
                <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy">{i + 1}. {q.title}</h3>
                <p className="text-sm text-brand-muted mt-1">{q.hint}</p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" role={q.max === 1 ? "radiogroup" : "group"} aria-label={q.title}>
                  {q.options.map((o) => {
                    const on = picked.includes(o.id);
                    return (
                      <button key={o.id} type="button" role={q.max === 1 ? "radio" : undefined} aria-checked={q.max === 1 ? on : undefined} aria-pressed={q.max === 1 ? undefined : on}
                        onClick={() => toggle(o.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-colors ${on ? "border-brand-blue bg-brand-sky" : "border-slate-200 hover:border-brand-blue/50"}`}>
                        <span className="w-9 h-9 rounded-lg bg-slate-50 grid place-items-center text-lg shrink-0" aria-hidden="true">{o.emoji}</span>
                        <span className="flex-1 font-medium text-brand-ink">{o.label}</span>
                        {on && <span className="w-5 h-5 rounded-full bg-brand-blue text-white grid place-items-center shrink-0"><Check className="w-3.5 h-3.5" /></span>}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <button type="button" onClick={() => setI(i - 1)} disabled={i === 0} className="inline-flex items-center gap-1 rounded-lg px-4 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-sky disabled:opacity-30"><ArrowLeft className="w-4 h-4" />Back</button>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="Progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-brand-blue transition-all" style={{ width: `${progress}%` }} /></div>
                  <span className="text-xs text-brand-muted whitespace-nowrap">{i + 1} of {total}</span>
                  <button type="button" disabled={!picked.length} onClick={() => setI(i + 1)} className="inline-flex items-center gap-2 rounded-lg bg-brand-blue text-white px-5 py-3 text-sm font-semibold hover:bg-brand-blue-dark disabled:opacity-40">
                    {i === total - 1 ? "Almost done" : "Next"}<ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={finish} noValidate className="max-w-xl">
                <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy">Your report is ready. Where should we send it?</h3>
                <p className="text-sm text-brand-muted mt-1">You'll see it right away. We'll also keep a copy to help our counsellors guide you.</p>
                <div className="mt-5 grid gap-4">
                  <div><label htmlFor="ca-name" className="block text-sm font-semibold mb-1">Full name</label><input id="ca-name" className={field} value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} autoComplete="name" />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
                  <div><label htmlFor="ca-wa" className="block text-sm font-semibold mb-1">WhatsApp number</label><input id="ca-wa" className={field} inputMode="tel" placeholder="+91 98765 43210" value={lead.whatsapp} onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })} autoComplete="tel" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
                  <div><label htmlFor="ca-email" className="block text-sm font-semibold mb-1">Email</label><input id="ca-email" type="email" className={field} value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <button type="button" onClick={() => setI(total - 1)} className="inline-flex items-center gap-1 rounded-lg px-4 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-sky"><ArrowLeft className="w-4 h-4" />Back</button>
                  <button type="submit" disabled={busy} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy text-white px-6 py-3 text-sm font-semibold hover:bg-brand-ink disabled:opacity-60">{busy ? "Preparing report..." : "Get My Free Report"}<ArrowRight className="w-4 h-4" /></button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Assessment;
