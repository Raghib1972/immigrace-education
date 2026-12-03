import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { AREA_LIST } from "../../data/careerData";
import { submitLead } from "../../utils/submitLead";
import { ICONS } from "./CareerSections";

// Course names from the client document's source list, merged with the courses already in careerData.
const SEED = {
  tech: ["Computer Science", "Software Engineering", "Data Science", "Cybersecurity", "Information Technology", "Artificial Intelligence", "Information Systems"],
  health: ["Medicine", "Nursing", "Public Health", "Biotechnology"],
  business: ["Business Analytics", "Marketing", "Finance", "International Business"],
  eng: ["Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Renewable Energy"],
  creative: ["Graphic Design", "Animation", "Media & Communication", "Interior Design"],
  social: ["Teaching", "Psychology", "Social Work", "International Development"],
};
// Worked example from the client document. Other courses use the generic template below until the team reviews more detail.
const DETAIL = {
  "Computer Science": {
    overview: "Computer Science explores how computers, software and digital systems work. Students commonly study programming, algorithms, databases, networks, software development and mathematics.",
    enjoy: "Students who like logic, problem-solving and building things with technology.",
    subjects: "Programming, algorithms, databases, networks, software development, mathematics.",
    skills: "Logical thinking, problem-solving, teamwork on technical projects.",
    duration: "Often 3 to 4 years at Bachelor's level, but it varies by programme and country.",
    entry: "Entry requirements may include mathematics, academic grades and English proficiency.",
    careers: "Software development, systems analysis, quality assurance and data-related roles, depending on skills and specialisation.",
    compare: "Compare curricula, accreditation, practical projects, tuition and entry requirements before shortlisting.",
  },
};
const DEGREES = [["UG", "Bachelor's"], ["PG", "Master's"]];
const BACKGROUNDS = ["Not specified", "Class 12 PCM", "Class 12 PCB", "Class 12 Commerce", "Class 12 Humanities", "Bachelor's completed or pursuing", "Other"];
const DESTS = ["Open to suggestions", "Australia", "New Zealand", "Canada", "USA", "UK", "Germany"];
const BUDGETS = ["Not decided", "Below ₹15 lakh", "₹15 to 25 lakh", "₹25 to 40 lakh", "Above ₹40 lakh"];
const sel = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const Sel = ({ id, label, value, onChange, opts }) => (<div><label htmlFor={id} className="block text-sm font-semibold text-brand-navy mb-1">{label}</label><select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={sel}>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>);

const CourseFinderTool = ({ fieldKey, setFieldKey }) => {
  const [params] = useSearchParams();
  const [degree, setDegree] = useState("UG");
  const [bg, setBg] = useState(BACKGROUNDS[0]); const [dest, setDest] = useState(DESTS.includes(params.get("dest")) ? params.get("dest") : DESTS[0]); const [budget, setBudget] = useState(BUDGETS[0]);
  const [open, setOpen] = useState(null);
  const area = AREA_LIST.find((a) => a.key === fieldKey) || AREA_LIST[0];
  const courses = useMemo(() => {
    const seen = new Map();
    [...(SEED[area.key] || []), ...area.careers.flatMap((c) => c.courses)].forEach((c) => { const k = c.toLowerCase(); if (!seen.has(k)) seen.set(k, c); });
    return [...seen.values()];
  }, [area]);
  const pick = (k) => { setFieldKey(k); setOpen(null); };      // switching field resets the selected course
  const pickDeg = (d) => { setDegree(d); setOpen(null); };
  const degLabel = DEGREES.find(([v]) => v === degree)[1];
  const detail = (name) => DETAIL[name] || {
    overview: `${name} is one of the courses commonly considered within ${area.name}. This is general guidance; detailed course notes are being reviewed by our team.`,
    enjoy: `Students interested in ${area.name.toLowerCase()}: ${area.summary}`,
    subjects: "Core subjects differ by university. Check the curriculum on the programme page.",
    skills: area.skills.join(", ") + ".",
    duration: degree === "UG" ? "Usually 3 to 4 years at Bachelor's level; varies by programme and country." : "Usually 1 to 2 years at Master's level; varies by programme and country.",
    entry: degree === "UG" ? "Usually Class 12 with relevant subjects, grades and English proficiency, as each institution requires." : "Usually a relevant Bachelor's degree, grades and English proficiency, as each institution requires.",
    careers: area.careers.filter((c) => c.courses.some((x) => x.toLowerCase() === name.toLowerCase())).map((c) => c.title).join(", ") || area.careers.slice(0, 3).map((c) => c.title).join(", "),
    compare: "Compare curricula, accreditation, practical projects, tuition and entry requirements before shortlisting.",
  };
  const isRegulated = area.key === "health";

  // ----- shortlist form -----
  const [v, setV] = useState({ name: "", whatsapp: "", email: "", message: "", optin: false, website: "" });
  const [err, setErr] = useState({}); const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const submit = async (e) => {
    e.preventDefault(); if (v.website) return;
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your full name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number with country code.";
    if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) er.email = "Enter a valid email address.";
    setErr(er); if (Object.keys(er).length) return;
    setState("sending");
    const utm = Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith("utm_")));
    const res = await submitLead("course-shortlist", { name: v.name.trim(), whatsapp: v.whatsapp.trim(), email: v.email.trim(), field: area.name, degree: degLabel, course: open || "", background: bg, destination: dest, budget, message: v.message.trim().slice(0, 500), marketingOptIn: v.optin, source: "career-course-finder", ...utm });
    setState(res.ok ? "done" : "error");
  };

  return (
    <div>
      <div role="tablist" aria-label="Career field" className="flex flex-wrap gap-2">
        {AREA_LIST.map((a) => { const Icon = ICONS[a.icon]; return <button key={a.key} role="tab" aria-selected={fieldKey === a.key} onClick={() => pick(a.key)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${fieldKey === a.key ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-navy border-slate-300 hover:bg-brand-sky"}`}>{Icon && <Icon className="w-4 h-4" />}{a.name}</button>; })}
      </div>
      <div className="mt-4 inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Degree level">
        {DEGREES.map(([v2, l]) => <button key={v2} aria-pressed={degree === v2} onClick={() => pickDeg(v2)} className={`rounded-md px-5 py-2.5 text-sm font-semibold ${degree === v2 ? "bg-white shadow text-brand-navy" : "text-brand-muted"}`}>{l}</button>)}
      </div>
      <div className="mt-5 grid sm:grid-cols-3 gap-4 max-w-4xl">
        <Sel id="f-bg" label="Academic background (optional)" value={bg} onChange={setBg} opts={BACKGROUNDS} />
        <Sel id="f-dest" label="Preferred destination (optional)" value={dest} onChange={setDest} opts={DESTS} />
        <Sel id="f-bud" label="Annual budget, tuition + living, INR (optional)" value={budget} onChange={setBudget} opts={BUDGETS} />
      </div>
      <p className="mt-2 text-xs text-brand-muted max-w-3xl">These choices help us personalise your shortlist. They do not match you to universities and do not show eligibility, prices or available seats.</p>

      <div className="mt-6 grid lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h3 className="text-xl font-extrabold text-brand-navy">{degLabel} courses to consider in {area.name}</h3>
          <p className="text-sm text-brand-muted mt-1">{area.summary}</p>
          <ul className="mt-4 space-y-2">{courses.map((c) => { const d = detail(c); const isOpen = open === c; return (
            <li key={c} className="rounded-xl border border-slate-200">
              <button onClick={() => setOpen(isOpen ? null : c)} aria-expanded={isOpen} className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left font-bold text-brand-navy">{c}<ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} /></button>
              {isOpen && <div className="px-4 pb-4 text-sm text-brand-ink space-y-2">
                <p>{d.overview}</p>
                {[["Who may enjoy it", d.enjoy], ["Typical subjects", d.subjects], ["Transferable skills", d.skills], ["Common duration", d.duration], ["Entry considerations", d.entry], ["Possible career directions", d.careers]].map(([k, t]) => <p key={k}><b className="text-brand-navy">{k}: </b>{t}</p>)}
                {isRegulated && <p><b className="text-brand-navy">Professional registration: </b>Requirements to practise differ by country. Check the relevant regulator.</p>}
                <p>{d.compare}</p>
                <a href="#shortlist" className="inline-flex items-center gap-1 font-bold text-brand-blue hover:underline">Find Programmes in {c}<ArrowRight className="w-4 h-4" /></a>
                <p className="text-xs text-brand-muted">General guidance, not a university offer or an eligibility decision.</p>
              </div>}
            </li>); })}</ul>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5"><h3 className="font-extrabold text-brand-navy">Careers these can lead to</h3>
            <ul className="mt-2 divide-y divide-slate-100">{area.careers.map((c) => <li key={c.title} className="py-2.5"><p className="font-bold text-brand-navy text-sm">{c.title}</p><p className="text-xs text-brand-muted">{c.education}</p></li>)}</ul>
            <Link to={`/career/areas/${area.slug}`} className="mt-1 inline-block text-sm font-semibold text-brand-blue hover:underline">Full {area.name} overview</Link></div>
        </div>
      </div>

      {/* Shortlist form */}
      <div id="shortlist" className="mt-8 rounded-3xl bg-brand-sky/70 p-5 sm:p-8 scroll-mt-24">
        <h3 className="text-2xl font-extrabold tracking-tight text-brand-navy">Found a Course You Like? Let's Find the Right Programme.</h3>
        <p className="mt-2 text-brand-ink max-w-2xl">Tell us about your academic background, preferred destination and budget. An Immigrace counsellor can help you explore relevant programmes and their entry requirements.</p>
        {state === "done" ? (
          <div className="mt-5 rounded-2xl bg-white p-6 text-center" role="status"><CheckCircle2 className="w-10 h-10 text-brand-green mx-auto" /><p className="mt-2 font-bold text-brand-navy">Thank you for your interest in Immigrace Education! We've received your course-shortlist request. Our team will review your preferences and contact you about the next steps.</p></div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5 grid md:grid-cols-2 gap-4 max-w-3xl">
            <p className="md:col-span-2 text-sm text-brand-ink">Your request: <b>{open || area.name}</b>, {degLabel}{dest !== DESTS[0] ? `, ${dest}` : ""}{budget !== BUDGETS[0] ? `, ${budget}` : ""}. Change the choices above to edit it.</p>
            <div><label htmlFor="s-n" className="block text-sm font-semibold mb-1">Full name</label><input id="s-n" className={field} value={v.name} onChange={set("name")} autoComplete="name" maxLength={80} />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
            <div><label htmlFor="s-w" className="block text-sm font-semibold mb-1">WhatsApp number</label><input id="s-w" className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
            <div><label htmlFor="s-e" className="block text-sm font-semibold mb-1">Email (optional)</label><input id="s-e" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
            <div><label htmlFor="s-m" className="block text-sm font-semibold mb-1">Message (optional)</label><input id="s-m" className={field} value={v.message} onChange={set("message")} maxLength={500} /></div>
            <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
            <label className="md:col-span-2 flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.optin} onChange={set("optin")} className="mt-1" />I'd like to receive course updates and offers from Immigrace (optional).</label>
            <p className="md:col-span-2 text-xs text-brand-muted">By submitting, you agree that we may contact you about this request. Read our <Link to="/privacy" className="underline font-semibold">privacy notice</Link>.</p>
            {state === "error" && <p className="md:col-span-2 text-sm text-red-600" role="alert">We couldn't submit your request. Please try again or contact our team.</p>}
            <div className="md:col-span-2"><button type="submit" disabled={state === "sending"} className="rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-3.5 disabled:opacity-60">{state === "sending" ? "Sending..." : "Request My Free Course Shortlist"}</button></div>
          </form>
        )}
      </div>
    </div>
  );
};
export default CourseFinderTool;
