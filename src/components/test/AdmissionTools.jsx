import { useMemo, useState } from "react";
import { Printer } from "lucide-react";

const sel = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const Field = ({ id, label, value, onChange, opts }) => (
  <div><label htmlFor={id} className="block text-sm font-semibold text-brand-navy mb-1">{label}</label>
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={sel}>{opts.map((o) => <option key={o} value={o}>{o}</option>)}</select></div>
);
const COUNTRIES = ["Not sure yet", "Australia", "New Zealand", "Canada", "USA", "UK", "Germany"];
const LEVELS = ["Bachelor's", "Master's", "Not sure"];
const PrintBtn = () => <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-navy px-4 py-2 text-sm font-bold text-brand-navy hover:bg-brand-sky print:hidden"><Printer className="w-4 h-4" />Print or save as PDF</button>;

// ---------- A. Application Readiness Checker (not an eligibility or admission prediction) ----------
export const ReadinessChecker = () => {
  const [a, setA] = useState({ country: "Not sure yet", level: "Master's", course: "No, still exploring", prereq: "Not checked yet", english: "Not decided", docs: "Not started", intake: "Not decided" });
  const set = (k) => (v) => setA({ ...a, [k]: v });
  const res = useMemo(() => {
    const todo = [];
    if (a.country === "Not sure yet") todo.push(["Shortlist a destination", "/study-abroad/country-quiz", "Use the Which Country Quiz or read the country guides."]);
    if (a.course !== "Yes, I have a course in mind") todo.push(["Clarify your course", "/career-discovery", "Explore Career Discovery and the Course Finder."]);
    if (a.prereq !== "Yes, I have checked") todo.push(["Check subject and grade prerequisites", null, "Open the official programme page for each course you shortlist."]);
    if (a.english === "Not decided") todo.push(["Find which English test is accepted", "/preparation/test-selector", "Confirm accepted tests and scores on the university page."]);
    if (a.english === "Planning to take it") todo.push(["Start English test preparation", "/test-preparation", "Prepare for the test your university accepts."]);
    if (a.docs !== "Most are ready") todo.push(["Prepare your documents", "#checklist", "Generate a document checklist below."]);
    if (a.intake === "Not decided") todo.push(["Choose an intended intake", "#timeline", "Build an estimated timeline below."]);
    const verify = a.prereq !== "Yes, I have checked";
    return { cat: todo.length === 0 ? "Ready to research" : todo.length <= 3 ? (verify ? "Needs verification" : "Needs preparation") : "Needs verification", todo };
  }, [a]);
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Field id="r-c" label="Preferred country" value={a.country} onChange={set("country")} opts={COUNTRIES} />
        <Field id="r-l" label="Study level" value={a.level} onChange={set("level")} opts={LEVELS} />
        <Field id="r-co" label="Do you have a course in mind?" value={a.course} onChange={set("course")} opts={["No, still exploring", "Yes, I have a course in mind"]} />
        <Field id="r-p" label="Prerequisites" value={a.prereq} onChange={set("prereq")} opts={["Not checked yet", "Yes, I have checked"]} />
        <Field id="r-e" label="English test status" value={a.english} onChange={set("english")} opts={["Not decided", "Planning to take it", "Already have a score", "Not sure if needed"]} />
        <Field id="r-d" label="Documents" value={a.docs} onChange={set("docs")} opts={["Not started", "Some are ready", "Most are ready"]} />
        <Field id="r-i" label="Intended intake" value={a.intake} onChange={set("intake")} opts={["Not decided", "Within 6 months", "6 to 12 months", "More than 12 months"]} />
      </div>
      <div className="mt-6 rounded-2xl bg-brand-sky/70 p-5" aria-live="polite">
        <p className="text-sm text-brand-muted">Your planning stage (not an admission or visa prediction)</p>
        <p className="text-2xl font-extrabold text-brand-navy">{res.cat}</p>
        {res.todo.length === 0 ? <p className="mt-2 text-sm text-brand-ink">You look ready to research specific programmes. Confirm each university's requirements on its official page.</p> : (
          <ul className="mt-3 space-y-2">{res.todo.map(([t, to, d]) => <li key={t} className="text-sm text-brand-ink"><b className="text-brand-navy">{t}.</b> {d} {to && <a href={to} className="font-semibold text-brand-blue underline">Open</a>}</li>)}</ul>
        )}
        <p className="mt-3 text-xs text-brand-muted">Answers stay on this page. We don't ask for contact details to see your result.</p>
      </div>
    </div>
  );
};

// ---------- C. Document Checklist Generator (rule-driven, tick, print; no uploads) ----------
const BASE = ["Academic transcripts / mark sheets", "Qualification certificates", "Identity document (passport)", "English-language evidence, if the programme asks for it", "CV or résumé"];
const BY_LEVEL = { "Bachelor's": ["School-leaving results (e.g. Class 12)"], "Master's": ["Bachelor's degree certificate and transcripts"], "Not sure": [] };
const BY_COUNTRY = {
  "Australia": ["Documents required by the university or provider, including course prerequisites"],
  "New Zealand": ["Provider-specific entry documents and dates (check each provider)"],
  "Canada": ["Programme-specific documents (institution decides). Study-permit documents are a separate stage"],
  "USA": ["Essays or statement of purpose, as the university requires", "Letters of recommendation (number and type vary)", "Standardised test scores only where the university asks for them"],
  "UK": ["Personal statement (UCAS for many undergraduate applications; postgraduate routes vary)", "References, where required"],
  "Germany": ["Qualification recognition evidence", "German or English language proof, as the programme requires", "APS certificate / uni-assist / Studienkolleg documents, where applicable"],
};
const OPTIONAL = ["Statement of purpose / personal statement", "Letters of recommendation", "Portfolio or work experience evidence, if the programme asks for it", "Funding documents, when requested"];
export const ChecklistTool = () => {
  const [c, setC] = useState("Not sure yet"); const [l, setL] = useState("Master's"); const [done, setDone] = useState({});
  const typical = [...BASE, ...(BY_LEVEL[l] || [])];
  const specific = BY_COUNTRY[c] || [];
  const all = [...typical, ...specific, ...OPTIONAL];
  const n = all.filter((x) => done[x]).length;
  const Row = ({ t }) => <li><label className="flex gap-2.5 text-sm text-brand-ink py-1"><input type="checkbox" checked={!!done[t]} onChange={() => setDone({ ...done, [t]: !done[t] })} className="mt-0.5" />{t}</label></li>;
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
      <div className="grid sm:grid-cols-2 gap-4 max-w-xl print:hidden"><Field id="c-c" label="Destination" value={c} onChange={setC} opts={COUNTRIES} /><Field id="c-l" label="Study level" value={l} onChange={setL} opts={LEVELS} /></div>
      <p className="mt-5 text-sm font-semibold text-brand-navy" aria-live="polite">Progress: {n} of {all.length} ticked</p>
      <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand-orange transition-all" style={{ width: `${(n / all.length) * 100}%` }} /></div>
      <div className="mt-5 grid md:grid-cols-3 gap-6">
        <div><h3 className="font-extrabold text-brand-navy">Typically required</h3><ul className="mt-2">{typical.map((t) => <Row key={t} t={t} />)}</ul></div>
        <div><h3 className="font-extrabold text-brand-navy">{c === "Not sure yet" ? "Destination-specific" : `${c}: often asked for`}</h3><ul className="mt-2">{specific.length ? specific.map((t) => <Row key={t} t={t} />) : <li className="text-sm text-brand-muted">Choose a destination to see route-specific items.</li>}</ul></div>
        <div><h3 className="font-extrabold text-brand-navy">University-specific</h3><ul className="mt-2">{OPTIONAL.map((t) => <Row key={t} t={t} />)}</ul></div>
      </div>
      <p className="mt-4 text-xs text-brand-muted max-w-2xl">Exact requirements must be confirmed with each institution. Do not upload or send us passports or transcripts through the website. Ticks are not saved after you leave this page.</p>
      <div className="mt-4"><PrintBtn /></div>
    </div>
  );
};

// ---------- B. Timeline Planner (generic offsets are illustrative; official deadlines are never invented) ----------
const OFFSETS = [[12, "Explore careers, courses and shortlist universities"], [10, "Verify entry criteria on each official programme page"], [9, "Book and prepare for the English test (if needed)"], [7, "Draft your statement and brief referees"], [5, "Collect transcripts and certificates"], [4, "Finalise applications and check each deadline"], [3, "Submit applications (confirm each official deadline)"], [2, "Track offers; review conditions and deposits"], [1, "Plan funding and the next steps for your visa or permit"]];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const TimelinePlanner = () => {
  const now = new Date();
  const [c, setC] = useState("Not sure yet"); const [l, setL] = useState("Master's"); const [m, setM] = useState("September"); const [y, setY] = useState(String(now.getFullYear() + 1));
  const intake = new Date(Number(y), MONTHS.indexOf(m), 1);
  const rows = OFFSETS.map(([mo, t]) => { const d = new Date(intake); d.setMonth(d.getMonth() - mo); return { d, t, past: d < new Date(now.getFullYear(), now.getMonth(), 1) }; });
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
        <Field id="t-c" label="Destination" value={c} onChange={setC} opts={COUNTRIES} />
        <Field id="t-l" label="Study level" value={l} onChange={setL} opts={LEVELS} />
        <Field id="t-m" label="Intake month" value={m} onChange={setM} opts={MONTHS} />
        <Field id="t-y" label="Intake year" value={y} onChange={setY} opts={[0, 1, 2, 3].map((i) => String(now.getFullYear() + i))} />
      </div>
      <p className="mt-4 rounded-xl bg-[#FFF4EC] border border-orange-200 px-4 py-2.5 text-sm text-brand-ink"><b>Estimated plan, not official deadlines.</b> University deadlines can differ a lot, even within one country. Always confirm the date on the official programme page.</p>
      <ol className="mt-5 space-y-3">{rows.map(({ d, t, past }) => (
        <li key={t} className={`flex gap-3 items-start rounded-xl border p-3 ${past ? "border-amber-200 bg-amber-50" : "border-slate-100"}`}>
          <span className="shrink-0 w-24 text-sm font-extrabold text-brand-navy">{MONTHS[d.getMonth()].slice(0, 3)} {d.getFullYear()}</span>
          <span className="text-sm text-brand-ink">{t}{past && <span className="ml-2 text-xs font-bold text-amber-700">Start date passed, begin as soon as you can</span>}</span>
          <span className="ml-auto text-[11px] font-bold rounded-full bg-brand-sky px-2 py-0.5 text-brand-blue shrink-0">Estimated</span>
        </li>))}</ol>
      <p className="mt-3 text-xs text-brand-muted">Plan for {l}{c !== "Not sure yet" ? `, ${c}` : ""}, {m} {y} intake. Admission, offers and visas are decisions made by universities and authorities.</p>
      <div className="mt-4"><PrintBtn /></div>
    </div>
  );
};
