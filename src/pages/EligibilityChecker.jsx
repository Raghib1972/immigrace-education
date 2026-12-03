import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import BookingForm from "../components/common/BookingForm";

// Approximate INR per unit; update occasionally. Used only to compare against the user's budget.
const FX = { australia: 68, "new-zealand": 55 };
// Rough all-in yearly cost in local currency (mid-range tuition + visa living-cost benchmark).
const COST = { australia: { UG: 28000 + 29710, PG: 32000 + 29710 }, "new-zealand": { UG: 28000 + 20000, PG: 32000 + 20000 } };
const NAMES = { australia: "Australia", "new-zealand": "New Zealand" };

const SELECTS = [
  { id: "level", label: "Which level do you want to study?", opts: [["UG", "Bachelor's"], ["PG", "Master's"]] },
  { id: "score", label: "Your latest academic score (grading systems differ)", opts: [["80", "75% or above"], ["68", "65 to 74%"], ["58", "55 to 64%"], ["50", "Below 55%"]] },
  { id: "backlogs", label: "Backlogs / failed subjects", opts: [["0", "None"], ["few", "1 to 5"], ["many", "6 or more"]] },
  { id: "gap", label: "Gap since last study", opts: [["0", "No gap or under 1 year"], ["2", "1 to 2 years"], ["3", "More than 2 years"]] },
  { id: "english", label: "English test status (scores shown are IELTS; other tests differ)", opts: [["65", "IELTS 6.5 or higher (or equivalent)"], ["60", "IELTS 6.0 to 6.4"], ["low", "Below 6.0"], ["none", "Not taken yet"]] },
  { id: "budget", label: "Total yearly budget (tuition + living)", opts: [["12", "Under ₹15 lakh"], ["20", "₹15 to 25 lakh"], ["30", "₹25 to 35 lakh"], ["40", "₹35 lakh or more"]] },
];

// Academic, history and English rules are the same for both countries, so they are assessed once. Only budget differs by country.
function profile(a) {
  let pts = 0; const good = [], fix = [];
  const s = +a.score;
  if (s >= 68) { pts += 2; good.push("Your academic history provides a useful starting point."); }
  else if (s >= 58) { pts += 1; good.push("Your academic score gives you a starting point for many programmes."); fix.push("Entry requirements vary by course. Compare them for each programme you shortlist."); }
  else fix.push("A lower score may limit some options. Discuss foundation or diploma pathways with a counsellor.");
  if (a.backlogs === "0") { pts += 1; good.push("No backlogs reported."); }
  else if (a.backlogs === "many") { pts -= 1; fix.push("Several backlogs may need to be discussed. Check each institution's policy."); }
  else fix.push("Be ready to explain your backlogs.");
  if (a.gap === "3") { pts -= 1; fix.push("A longer study gap usually needs a clear, documented explanation."); }
  else if (a.gap === "0") pts += 1;
  if (a.english === "65") { pts += 2; good.push("English requirements depend on the programme and test type. Your reported score is a useful starting point."); }
  else if (a.english === "60") { pts += 1; fix.push("Some programmes ask for higher scores. Check the test type and score each programme requires."); }
  else fix.push("You will likely need an English test before applying. Confirm which test and score your shortlisted programmes accept.");
  return { pts, good, fix };
}
function budgetFor(a, slug) {
  const need = Math.round((COST[slug][a.level] * FX[slug]) / 100000), have = +a.budget;
  if (have >= need * 0.95) return { pts: 2, text: `Your budget can be compared with typical mid-range costs here (about ₹${need} lakh a year, approximate). Check current tuition and living costs for each shortlisted institution.` };
  if (have >= need * 0.7) return { pts: 1, text: `Your budget may be tight against about ₹${need} lakh a year (approximate). Compare lower-fee or regional options and how you would show funds.` };
  return { pts: -1, text: `Your budget looks low against about ₹${need} lakh a year (approximate). Compare real costs for specific programmes before deciding.` };
}
const status = (pts) => pts >= 7 ? "Worth investigating further" : pts >= 3 ? "Additional information needed" : "Potential constraints to review";
const sel = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const EligibilityChecker = () => {
  const [a, setA] = useState({});
  const [res, setRes] = useState(null);
  const ready = SELECTS.every((s) => a[s.id]);
  const run = (e) => {
    e.preventDefault();
    const p = profile(a); const countries = Object.fromEntries(Object.keys(NAMES).map((slug) => { const b = budgetFor(a, slug); return [slug, { ...b, status: status(p.pts + b.pts) }]; }));
    setRes({ p, countries }); setTimeout(() => document.getElementById("elig-result")?.scrollIntoView({ behavior: "smooth" }), 50);
  };
  const summary = res ? `Preliminary profile review: Australia "${res.countries.australia.status}", New Zealand "${res.countries["new-zealand"].status}". Level ${a.level}, score band ${a.score}%, English ${a.english}, budget band ${a.budget}.` : "";

  return (
    <>
      <Seo title="Explore Your Study Readiness for Australia & New Zealand" description="Answer six questions about your academic profile, English preparation and budget. A preliminary guide, not an admission or visa decision." />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
        <div className="wrap pt-5 pb-10">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: "Eligibility Checker" }]} />
          <h1 className="mt-8 text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">Explore Your Study Readiness for Australia &amp; New Zealand</h1>
          <p className="mt-3 max-w-2xl text-brand-ink leading-relaxed">Answer six questions about your academic profile, English preparation and budget. See what looks encouraging, what needs closer review and what to check before applying to a specific programme.</p>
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
            <button type="submit" disabled={!ready} className="w-full rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold py-3.5 disabled:opacity-40">See My Preliminary Profile Review</button>
            {!ready && <p className="text-xs text-brand-muted">Answer all six questions to continue.</p>}
          </form>

          <div id="elig-result" className="scroll-mt-24" aria-live="polite">
            {!res ? (
              <div className="rounded-2xl bg-brand-sky/60 p-6 text-brand-ink"><h2 className="font-extrabold text-brand-navy text-lg">What you'll see</h2><p className="mt-2 text-sm">A preliminary review: what looks encouraging, what needs closer review and what to check next for Australia and New Zealand. It is a guide, not an official eligibility classification.</p></div>
            ) : (
              <div className="space-y-5">
                <h2 className="text-2xl font-extrabold text-brand-navy">Your Preliminary Profile Review</h2>
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-extrabold text-brand-navy">Your academic and English profile</h3>
                  <p className="text-xs text-brand-muted">These points apply to both countries, so they are shown once.</p>
                  {res.p.good.length > 0 && <><h4 className="mt-3 text-sm font-bold text-emerald-700">What looks encouraging</h4><ul className="mt-1 text-sm text-brand-ink list-disc pl-5 space-y-1">{res.p.good.map((g) => <li key={g}>{g}</li>)}</ul></>}
                  {res.p.fix.length > 0 && <><h4 className="mt-3 text-sm font-bold text-amber-700">What needs closer review</h4><ul className="mt-1 text-sm text-brand-ink list-disc pl-5 space-y-1">{res.p.fix.map((g) => <li key={g}>{g}</li>)}</ul></>}
                </article>
                {Object.entries(res.countries).map(([slug, c]) => (
                  <article key={slug} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-extrabold text-brand-navy">{NAMES[slug]}</h3><span className="rounded-full bg-brand-sky text-brand-blue text-xs font-bold px-3 py-1">{c.status}</span></div>
                    <p className="mt-3 text-sm text-brand-ink"><b className="text-brand-navy">Budget: </b>{c.text}</p>
                    <Link to={`/study-abroad/${slug}`} className="mt-3 inline-block text-sm font-semibold text-brand-blue hover:underline">Read the {NAMES[slug]} Guide</Link>
                  </article>
                ))}
                <p className="text-xs text-brand-muted">These are guidance labels, not official eligibility classifications. Admission requirements depend on the programme and institution, and no admission or visa outcome can be inferred. Budget comparison uses approximate exchange rates and costs.</p>
                <BookingForm type="eligibility" source="eligibility-checker" title="Get a Free Profile Review" button="Request Free Profile Review" defaultMessage={summary} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
export default EligibilityChecker;
