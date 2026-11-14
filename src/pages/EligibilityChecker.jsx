import { useState } from "react";
import { AlertTriangle, CheckCircle2, CircleDashed } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import BookingForm from "../components/common/BookingForm";
import Btn from "../components/common/Button";
import { Link } from "react-router-dom";
import { Gauge } from "../components/viz/Charts";

// Approximate INR per unit; update occasionally. Used only to compare against the user's budget.
const FX = { australia: 68, "new-zealand": 55 };
// Rough all-in yearly cost in local currency (mid-range tuition + visa living-cost benchmark).
const COST = { australia: { UG: 28000 + 29710, PG: 32000 + 29710 }, "new-zealand": { UG: 28000 + 20000, PG: 32000 + 20000 } };

const SELECTS = [
  { id: "level", label: "Which level do you want to study?", opts: [["UG", "Bachelor's"], ["PG", "Master's"]] },
  { id: "score", label: "Your latest academic score", opts: [["80", "75% or above"], ["68", "65 to 74%"], ["58", "55 to 64%"], ["50", "Below 55%"]] },
  { id: "backlogs", label: "Backlogs / failed subjects", opts: [["0", "None"], ["few", "1 to 5"], ["many", "6 or more"]] },
  { id: "gap", label: "Gap since last study", opts: [["0", "No gap or under 1 year"], ["2", "1 to 2 years"], ["3", "More than 2 years"]] },
  { id: "english", label: "English test status", opts: [["65", "IELTS 6.5+ (or equivalent)"], ["60", "IELTS 6.0 to 6.4"], ["low", "Below 6.0"], ["none", "Not taken yet"]] },
  { id: "budget", label: "Total yearly budget (tuition + living)", opts: [["12", "Under ₹15 lakh"], ["20", "₹15 to 25 lakh"], ["30", "₹25 to 35 lakh"], ["40", "₹35 lakh or more"]] },
];

function evaluate(a, slug) {
  let pts = 0; const good = [], fix = [];
  const s = +a.score;
  if (s >= 68) { pts += 2; good.push("Your academic score is competitive for most courses."); }
  else if (s >= 58) { pts += 1; good.push("Your score is acceptable for many courses."); fix.push("Target mid-ranked universities and apply early."); }
  else fix.push("A score below 55% limits options. Foundation or diploma pathways may help.");
  if (a.backlogs === "0") { pts += 1; good.push("No backlogs."); }
  else if (a.backlogs === "many") { pts -= 1; fix.push("6+ backlogs are a concern. Clear them if you can and prepare a clear explanation."); }
  else fix.push("Be ready to explain your backlogs.");
  if (a.gap === "3") { pts -= 1; fix.push("A gap over 2 years needs a convincing, documented explanation (work, health, upskilling)."); }
  else if (a.gap === "0") pts += 1;
  if (a.english === "65") { pts += 2; good.push("Your English level meets most course requirements."); }
  else if (a.english === "60") { pts += 1; fix.push("Some courses need 6.5. A retake could widen your options."); }
  else fix.push("You'll need an English test score before applying. Start preparing now.");
  const need = (COST[slug][a.level] * FX[slug]) / 100000; // in lakh
  const have = +a.budget;
  if (have >= need * 0.95) { pts += 2; good.push("Your budget fits a typical mid-range course."); }
  else if (have >= need * 0.7) { pts += 1; fix.push("Budget is tight. Look at lower-fee or regional providers and show funds clearly."); }
  else { pts -= 1; fix.push(`Your budget looks low for ${slug === "australia" ? "Australia" : "New Zealand"} at about ₹${Math.round(need)} lakh per year. Consider education loans or other countries.`); }
  const verdict = pts >= 7 ? "Strong" : pts >= 3 ? "Possible" : "Needs work";
  return { pts, verdict, good, fix, need: Math.round(need) };
}

const VERDICT = {
  Strong: { cls: "bg-emerald-100 text-emerald-700", Icon: CheckCircle2 },
  Possible: { cls: "bg-blue-100 text-brand-blue", Icon: CircleDashed },
  "Needs work": { cls: "bg-amber-100 text-amber-700", Icon: AlertTriangle },
};
const sel = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const EligibilityChecker = () => {
  const [a, setA] = useState({});
  const [res, setRes] = useState(null);
  const ready = SELECTS.every((s) => a[s.id]);

  const run = (e) => { e.preventDefault(); setRes({ australia: evaluate(a, "australia"), "new-zealand": evaluate(a, "new-zealand") }); setTimeout(() => document.getElementById("elig-result")?.scrollIntoView({ behavior: "smooth" }), 50); };
  const names = { australia: "Australia", "new-zealand": "New Zealand" };
  const summary = res ? `Eligibility check: Australia ${res.australia.verdict}, New Zealand ${res["new-zealand"].verdict}. Level ${a.level}, score ${a.score}%.` : "";

  return (
    <>
      <Seo title="Eligibility Checker" description="Check how realistic your profile is for studying in Australia and New Zealand." />
      <section className="hero-wash">
        <div className="wrap pt-5 pb-10">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: "Eligibility Checker" }]} />
          <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Eligibility Checker</h1>
          <p className="mt-3 max-w-2xl t-lead text-brand-ink">Answer 6 quick questions for an honest first look at your profile for Australia and New Zealand.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
          <form onSubmit={run} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-6 space-y-4">
            {SELECTS.map((s) => (
              <div key={s.id}>
                <label htmlFor={`el-${s.id}`} className="block text-sm font-semibold mb-1">{s.label}</label>
                <select id={`el-${s.id}`} className={sel} value={a[s.id] || ""} onChange={(e) => setA({ ...a, [s.id]: e.target.value })}>
                  <option value="" disabled>Select</option>
                  {s.opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            ))}
            <button type="submit" disabled={!ready} className="w-full rounded-lg bg-brand-navy text-white font-semibold py-3 hover:bg-brand-ink disabled:opacity-40">Check My Eligibility</button>
          </form>

          <div id="elig-result" className="scroll-mt-24" aria-live="polite">
            {!res ? (
              <div className="rounded-2xl bg-brand-sky/60 p-6 text-brand-ink"><h2 className="font-extrabold text-brand-navy text-lg">What you'll see</h2><p className="mt-2 text-sm">A rating for each country, what's working in your favour, and what to improve. It's a guide, not a visa decision.</p></div>
            ) : (
              <div className="space-y-5">
                {Object.entries(res).map(([slug, r]) => {
                  const { cls, Icon } = VERDICT[r.verdict];
                  return (
                    <article key={slug} className="rounded-2xl border border-slate-200 bg-white p-5">
                      <div className="flex items-center justify-between gap-3"><div><h2 className="text-xl font-extrabold text-brand-navy">{names[slug]}</h2><span className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${cls}`}><Icon className="w-4 h-4" />{r.verdict}</span></div><Gauge size={150} value={Math.min(1, Math.max(0.06, (r.pts + 1) / 9))} label={`${Math.round(Math.min(1, Math.max(0.06, (r.pts + 1) / 9)) * 100)}`} sub="profile strength" color={r.verdict === "Strong" ? "#10A37F" : r.verdict === "Possible" ? "#2347D0" : "#F59E0B"} /></div>
                      {r.good.length > 0 && <><h3 className="mt-4 text-sm font-bold text-emerald-700">In your favour</h3><ul className="mt-1 text-sm text-brand-ink list-disc pl-5 space-y-1">{r.good.map((g) => <li key={g}>{g}</li>)}</ul></>}
                      {r.fix.length > 0 && <><h3 className="mt-4 text-sm font-bold text-amber-700">To improve</h3><ul className="mt-1 text-sm text-brand-ink list-disc pl-5 space-y-1">{r.fix.map((g) => <li key={g}>{g}</li>)}</ul></>}
                      <Link to={`/study-abroad/${slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-blue hover:underline">Read the {names[slug]} guide</Link>
                    </article>
                  );
                })}
                <p className="text-xs text-brand-muted">This tool gives a general indication using typical requirements. It cannot predict a visa or admission decision. Budget comparison uses approximate exchange rates.</p>
                <BookingForm type="eligibility" source="eligibility-checker" title="Get a free profile review" button="Request Review" defaultMessage={summary} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
export default EligibilityChecker;
