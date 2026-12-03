import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import Seo from "../common/Seo";
import Breadcrumbs from "../common/Breadcrumbs";
import Accordion from "../common/Accordion";
import StickyCta from "../common/StickyCta";
import { COUNTRY_LIST } from "../../data/countries";
import { COUNTRY_IMG } from "./CountryCard";
import { submitLead } from "../../utils/submitLead";
import { track } from "../../utils/analytics";

const go = (e, id) => { const el = document.querySelector(id); if (!el) return; e.preventDefault(); el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); history.replaceState(null, "", id); };
const cls = (v) => `inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : v === "w" ? "bg-white text-brand-navy hover:bg-brand-sky" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"}`;
const Cta = ({ to, ev, v = "p", children }) => to.startsWith("#")
  ? <a href={to} onClick={(e) => { go(e, to); ev && track(ev); }} className={cls(v)}>{children}<ArrowRight className="w-4 h-4" /></a>
  : <Link to={to} onClick={() => ev && track(ev)} className={cls(v)}>{children}<ArrowRight className="w-4 h-4" /></Link>;
const Sec = ({ id, bg = "", label, children }) => <section id={id} className={`${bg} py-10 sm:py-14 scroll-mt-24`} aria-labelledby={label}><div className="wrap">{children}</div></section>;
const H2 = ({ id, children }) => <h2 id={id} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">{children}</h2>;
const P = ({ children }) => <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">{children}</p>;
const TINTS = ["bg-[#FFF1E8]", "bg-[#E8F0FF]", "bg-[#E6F7EE]", "bg-[#EEEAFF]"];
const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const num = (s) => { const n = parseFloat(String(s).replace(/,/g, "")); return Number.isFinite(n) && n >= 0 ? n : 0; };
const fmt = (cur, n) => `${cur} ${Math.round(n).toLocaleString("en-US")}`;

// ---------- Budget estimator (AUD etc.; no INR conversion, no pre-filled "facts") ----------
const COLORS = ["bg-brand-navy", "bg-brand-blue", "bg-brand-orange", "bg-emerald-500", "bg-violet-500", "bg-amber-500"];
const Estimator = ({ g, onReview }) => {
  const c = g.costs; const monthly = c.mode === "monthly"; const custom = typeof c.calc === "function";
  const [v, setV] = useState(monthly ? { months: "12" } : (c.defaults || {}));
  // monthly mode: first year = tuition + (monthly accommodation + monthly other) x months + one-off. sum mode: add the listed fields.
  const months = num(v.months) || 12;
  const first = monthly ? num(v.tuition) + (num(v.accommodation) + num(v.other)) * months + num(v.oneoff) : (c.firstYear || []).reduce((s, k) => s + num(v[k]), 0);
  const ongoing = monthly ? num(v.tuition) + (num(v.accommodation) + num(v.other)) * 12 : (c.ongoing || []).reduce((s, k) => s + num(v[k]), 0);
  const cc = custom ? c.calc((k) => num(v[k])) : null; // custom: { first, ongoing, parts: [[label, amount]] }
  const any = (cc ? cc.first : first) > 0;
  const parts = cc ? cc.parts : monthly ? [["Tuition", num(v.tuition)], ["Accommodation", num(v.accommodation) * months], ["Other living costs", num(v.other) * months], ["One-off expenses", num(v.oneoff)]] : c.fields.map(([k, l]) => [l.split("(")[0].trim(), num(v[k])]);
  return (
    <div className="mt-6 rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7 grid lg:grid-cols-2 gap-7">
      <div className="space-y-4">
        {c.fields.map(([k, label, hint, unit]) => (
          <div key={k}><label htmlFor={`est-${k}`} className="block text-sm font-semibold text-brand-navy">{label} ({unit || c.currency})</label>
            <input id={`est-${k}`} inputMode="numeric" className={`${field} mt-1`} value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value.replace(/[^\d,]/g, "") })} placeholder="Enter your figure" /><p className="mt-0.5 text-xs text-brand-muted">{hint}</p></div>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-sm font-semibold text-brand-navy">{monthly ? `Estimated total for ${months} months` : "Estimated first-year total"}</p>
        <p className="text-3xl font-extrabold text-brand-orange">{any ? fmt(c.currency, cc ? cc.first : first) : "Enter your figures"}</p>
        {!monthly && <><p className="mt-2 text-sm font-semibold text-brand-navy">Estimated ongoing annual total</p>
        <p className="text-xl font-extrabold text-brand-navy">{any ? fmt(c.currency, cc ? cc.ongoing : ongoing) : "-"}</p></>}
        {any && cc?.extra?.map(([l, t]) => <p key={l} className="mt-2 text-sm text-brand-ink"><b className="text-brand-navy">{l}: </b>{t}</p>)}
        {any && <><div className="mt-4 flex h-5 w-full overflow-hidden rounded-full bg-slate-100" role="img" aria-label="First-year cost breakdown">{parts.map(([l, n], i) => n > 0 && <div key={l} className={COLORS[i % 6]} style={{ width: `${(n / (cc ? cc.first : first)) * 100}%` }} />)}</div>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-brand-ink">{parts.map(([l, n], i) => n > 0 && <li key={l} className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${COLORS[i % 6]}`} />{l}: {fmt(c.currency, n)}</li>)}</ul></>}
        <p className="mt-4 rounded-xl bg-[#FFF4EC] border border-orange-200 px-3 py-2 text-xs text-brand-ink">{c.disclaimer}</p>
        <button onClick={() => onReview(any ? (custom ? `Budget estimate (${c.currency}): first year ${Math.round(cc.first)}, annual ${Math.round(cc.ongoing)}. ` + parts.filter(([, n]) => n > 0).map(([l, n]) => `${l} ${Math.round(n)}`).join(", ") + "." : monthly ? `Budget estimate (${c.currency}): ${months} months total ${Math.round(first)}. Tuition ${num(v.tuition)}, accommodation ${num(v.accommodation)}/month, other living ${num(v.other)}/month, one-off ${num(v.oneoff)}.` : `Budget estimate (${c.currency}): first year ${Math.round(first)}, ongoing ${Math.round(ongoing)}. Tuition ${num(v.tuition)}, living ${num(v.living)}.`) : "")} className={`mt-4 ${cls("p")}`}>{c.cta}<ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
};

// ---------- Enquiry form (no academic answers in URLs; the estimate is carried in state only) ----------
const LEVELS = ["Undecided", "Bachelor", "Master", "PhD", "Vocational"];
const Enquiry = ({ g, prefill, interest }) => {
  const [params] = useSearchParams();
  const [v, setV] = useState({ name: "", whatsapp: "", email: "", level: LEVELS[0], field: "", budget: "", intake: "", question: "", qual: "", city: "", optin: false, website: "" });
  const [err, setErr] = useState({}); const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const budget = v.budget || prefill || "";
  const submit = async (e) => {
    e.preventDefault(); if (v.website) return;
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your full name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number with country code.";
    if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) er.email = "Enter a valid email address.";
    if (g.form.qualRequired && !v.qual.trim()) er.qual = "Please tell us your latest qualification.";
    setErr(er); if (Object.keys(er).length) return;
    setState("sending");
    const utm = Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith("utm_")));
    const res = await submitLead("country-enquiry", { name: v.name.trim(), whatsapp: v.whatsapp.trim(), email: v.email.trim(), qualification: v.qual.trim(), city: v.city.trim(), country: g.name, level: v.level, field: v.field.trim(), budget: budget.slice(0, 300), intake: v.intake.trim(), question: v.question.trim().slice(0, 500), interest: interest || "", marketingOptIn: v.optin, source: `study-abroad/${g.slug}`, ...utm });
    if (res.ok) track(`${g.slug.slice(0, 2)}_consultation_submit`);
    setState(res.ok ? "done" : "error");
  };
  if (state === "done") return <div className="rounded-2xl bg-white p-7 text-center max-w-2xl" role="status"><CheckCircle2 className="w-11 h-11 text-brand-green mx-auto" /><p className="mt-3 font-bold text-brand-navy">{g.form.success}</p></div>;
  const eid = (s) => `ge-${s}`;
  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7 grid md:grid-cols-2 gap-4">
      <h3 className="md:col-span-2 text-lg font-extrabold text-brand-navy">{g.form.title}</h3>
      {interest && <p className="md:col-span-2 text-sm text-brand-ink">Your interest: <b>{interest === "scholarship" ? "Scholarship options" : interest}</b>.</p>}
      <div><label htmlFor={eid("n")} className="block text-sm font-semibold mb-1">Full name</label><input id={eid("n")} className={field} value={v.name} onChange={set("name")} autoComplete="name" maxLength={80} />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
      <div><label htmlFor={eid("w")} className="block text-sm font-semibold mb-1">WhatsApp number</label><input id={eid("w")} className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
      <div><label htmlFor={eid("e")} className="block text-sm font-semibold mb-1">Email (optional)</label><input id={eid("e")} type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
      {g.form.qualRequired && <div><label htmlFor={eid("qq")} className="block text-sm font-semibold mb-1">Latest qualification</label><input id={eid("qq")} className={field} value={v.qual} onChange={set("qual")} maxLength={80} placeholder="e.g. Class 12 or B.Tech" />{err.qual && <p className="text-xs text-red-600 mt-1">{err.qual}</p>}</div>}
      <div><label htmlFor={eid("l")} className="block text-sm font-semibold mb-1">Study level (optional)</label><select id={eid("l")} className={field} value={v.level} onChange={set("level")}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></div>
      <div><label htmlFor={eid("f")} className="block text-sm font-semibold mb-1">Field of interest (optional)</label><input id={eid("f")} className={field} value={v.field} onChange={set("field")} maxLength={80} /></div>
      <div><label htmlFor={eid("i")} className="block text-sm font-semibold mb-1">Preferred intake (optional)</label><input id={eid("i")} className={field} value={v.intake} onChange={set("intake")} maxLength={40} placeholder="e.g. July 2027" /></div>
      {g.form.city && <div><label htmlFor={eid("ci")} className="block text-sm font-semibold mb-1">Preferred city (optional)</label><input id={eid("ci")} className={field} value={v.city} onChange={set("city")} maxLength={60} /></div>}
      <div className="md:col-span-2"><label htmlFor={eid("b")} className="block text-sm font-semibold mb-1">Budget (optional)</label><input id={eid("b")} className={field} value={budget} onChange={set("budget")} maxLength={300} /></div>
      <div className="md:col-span-2"><label htmlFor={eid("q")} className="block text-sm font-semibold mb-1">Your question (optional)</label><textarea id={eid("q")} rows={3} className={field} value={v.question} onChange={set("question")} maxLength={500} /></div>
      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
      <label className="md:col-span-2 flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.optin} onChange={set("optin")} className="mt-1" />I'd like to receive study abroad updates and offers from Immigrace (optional).</label>
      <p className="md:col-span-2 text-xs text-brand-muted">We use your details to respond to this enquiry. Read our <Link to="/privacy" className="underline font-semibold">privacy notice</Link>.</p>
      {state === "error" && <p className="md:col-span-2 text-sm text-red-600" role="alert">We couldn't send your enquiry. Please try again or contact our team.</p>}
      <div className="md:col-span-2"><button type="submit" disabled={state === "sending"} className="rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-3.5 disabled:opacity-60">{state === "sending" ? "Sending..." : (g.form.submit || g.form.title)}</button></div>
    </form>
  );
};

// ---------- Extra sections (cards, steps, table, links, CTA) used by guides with more topics ----------
const Extra = ({ b, i, onCta }) => (
  <Sec id={b.id} bg={b.bg || (i % 2 ? "bg-brand-sky/40" : "")} label={`x-${b.id || i}`}>
    <H2 id={`x-${b.id || i}`}>{b.h2}</H2>
    {(b.body || []).map((t) => <P key={t}>{t}</P>)}
    {b.cards && <div className={`mt-6 grid gap-4 ${b.cols === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>{b.cards.map((x, n) => <div key={x.t} className={`rounded-2xl p-5 ${TINTS[n % 4]}`}><h3 className="font-extrabold text-brand-navy">{x.t}</h3><p className="mt-1.5 text-sm text-brand-ink">{x.d}</p>{x.pts && <ul className="mt-2 list-disc pl-5 text-sm text-brand-ink space-y-1">{x.pts.map((q) => <li key={q}>{q}</li>)}</ul>}</div>)}</div>}
    {b.table && <div className="mt-6 overflow-x-auto rounded-2xl bg-white border border-slate-100 shadow-sm" role="region" aria-label={b.h2} tabIndex={0}><table className="w-full text-sm min-w-[620px]"><thead><tr className="bg-brand-navy text-white text-left">{b.table.head.map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead><tbody>{b.table.rows.map((r) => <tr key={r[0]} className="border-t border-slate-100 align-top">{r.map((c2, n) => n === 0 ? <th key={n} scope="row" className="p-4 text-left font-bold text-brand-navy">{c2}</th> : <td key={n} className="p-4 text-brand-ink">{c2}</td>)}</tr>)}</tbody></table></div>}
    {b.steps && <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{b.steps.map((t, n) => <li key={t} className="flex gap-3 rounded-2xl bg-white border border-slate-100 p-4"><span className="w-8 h-8 shrink-0 rounded-full bg-brand-orange text-white font-extrabold text-sm grid place-items-center">{n + 1}</span><span className="text-sm text-brand-ink">{t}</span></li>)}</ol>}
    {b.list && <ul className="mt-5 grid md:grid-cols-2 gap-x-6 gap-y-1.5 max-w-4xl">{b.list.map((t) => <li key={t} className="flex gap-2 text-sm text-brand-ink"><span className="text-brand-orange font-bold">•</span>{t}</li>)}</ul>}
    {b.note && <p className="mt-4 rounded-xl bg-[#FFF4EC] border border-orange-200 px-4 py-3 text-sm text-brand-ink max-w-3xl">{b.note}</p>}
    {(b.links || b.cta) && <div className="mt-5 flex flex-wrap gap-3">{(b.links || []).map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-brand-blue/40 px-4 py-2 text-sm font-bold text-brand-blue hover:bg-white">{l.label}<ExternalLink className="w-4 h-4" /></a>)}{b.cta && (b.cta.to ? <Cta to={b.cta.to} v="o">{b.cta.label}</Cta> : <button onClick={() => onCta(b.cta.why)} className={cls("o")}>{b.cta.label}<ArrowRight className="w-4 h-4" /></button>)}</div>}
  </Sec>
);

// ---------- Page ----------
const CountryGuide = ({ g }) => {
  const [prefill, setPrefill] = useState(""); const [interest, setInterest] = useState("");
  const toForm = (note, why) => { setPrefill(note || ""); setInterest(why || ""); document.getElementById("counselling")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const others = useMemo(() => COUNTRY_LIST.filter((x) => x.slug !== g.slug), [g.slug]);
  const pre = g.ev || g.slug.slice(0, 2);
  const X = (key) => (g.extra?.[key] || []).map((b, i) => <Extra key={`${key}${i}`} b={b} i={i} onCta={(why) => { track(`${pre}_extra_cta`); toForm("", why); }} />);
  return (
    <>
      <Seo title={g.seoTitle} description={g.seoDesc} />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: g.name }]} />
        <div className="mt-7 grid lg:grid-cols-[1fr_1fr] gap-8 items-center">
          <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">{g.eyebrow}</p>
            <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">{g.h1}</h1>
            <P>{g.intro}</P>
            <div className="mt-6 flex flex-col sm:flex-row gap-3"><Cta to={g.primary.to} ev={g.primary.ev}>{g.primary.label}</Cta><Cta to={g.secondary.to} ev={g.secondary.ev} v="o">{g.secondary.label}</Cta></div>
            <p className="mt-3 text-sm text-brand-muted">{g.support}</p>
            {g.tertiary && <Link to={g.tertiary.to} className="mt-2 inline-block text-sm font-bold text-brand-blue hover:underline">{g.tertiary.label}</Link>}</div>
          <div className="relative"><img src={g.heroImg} alt={`A university campus in ${g.name}`} onError={(e) => { e.currentTarget.onerror = null; if (COUNTRY_IMG[g.slug]) e.currentTarget.src = COUNTRY_IMG[g.slug]; }} className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-3xl shadow-xl border-4 border-white" /><span className="absolute left-4 bottom-4 w-11 h-11 rounded-full bg-white shadow-lg grid place-items-center text-2xl" aria-hidden="true">{g.flag}</span></div>
        </div></div></section>

      <nav aria-label="On this page" className="sticky top-16 z-20 bg-white/95 backdrop-blur border-b border-slate-200"><ul className="wrap flex gap-1 overflow-x-auto py-2 text-sm font-semibold text-brand-navy">{[["Overview", "#overview"], ["Courses", "#courses"], ["Universities", "#universities"], ["Costs", "#costs"], ["Eligibility", "#eligibility"], ["FAQs", "#faqs"]].map(([l, h]) => <li key={h} className="shrink-0"><a href={h} onClick={(e) => go(e, h)} className="rounded-full px-3.5 py-1.5 hover:bg-brand-sky">{l}</a></li>)}</ul></nav>

      <Sec id="overview" label="gl"><H2 id="gl">{g.glance.h2 || `${g.name} at a Glance`}</H2><P>{g.glance.intro}</P>
        {g.glance.cities && <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{g.glance.cities.map(([c, d]) => <li key={c} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-4"><p className="font-bold text-brand-navy flex items-center gap-1.5"><MapPin className="w-4 h-4 text-brand-orange" />{c}</p><p className="mt-1 text-sm text-brand-ink">{d}</p></li>)}</ul>}
        {g.glance.rows && <dl className="mt-6 grid md:grid-cols-2 gap-4">{g.glance.rows.map(([t, d], i) => <div key={t} className={`rounded-2xl p-5 ${TINTS[i % 4]}`}><dt className="font-extrabold text-brand-navy">{t}</dt><dd className="mt-1 text-sm text-brand-ink">{d}</dd></div>)}</dl>}
        {g.verified && <p className="mt-3 text-xs text-brand-muted">Last verified: {g.verified}</p>}</Sec>

      <Sec bg="bg-brand-sky/40" label="why"><H2 id="why">{g.why.h2}</H2><P>{g.why.intro}</P>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{g.why.items.map((x) => <div key={x.t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><h3 className="font-extrabold text-brand-navy">{x.t}</h3><p className="mt-1 text-sm text-brand-ink">{x.d}</p></div>)}</div></Sec>

      {X("afterWhy")}

      <Sec id="courses" label="fld"><H2 id="fld">{g.fields.h2}</H2><P>{g.fields.intro}</P>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{g.fields.items.map((f, i) => <Link key={f.name} to={`/career?field=${f.area}&dest=${encodeURIComponent(g.dest || g.name)}#course-finder`} onClick={() => track(`${pre}_course_field_click`)} className={`rounded-2xl p-5 hover:shadow-md transition-shadow ${TINTS[i % 4]}`}><h3 className="font-extrabold text-brand-navy">{f.name}</h3><p className="mt-1 text-sm text-brand-ink">{f.examples}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">{f.cta}<ArrowRight className="w-4 h-4" /></span></Link>)}</div>
        <p className="mt-5 text-brand-ink">{g.fields.cross.text} <Link to={g.fields.cross.to} className="font-bold text-brand-blue underline">{g.fields.cross.label}</Link>.</p></Sec>

      <Sec id="universities" bg="bg-brand-sky/40" label="uni"><H2 id="uni">{g.universities.h2}</H2><P>{g.universities.intro}</P>
        {g.universities.groups.map((gr) => (
          <div key={gr.title} className="mt-6"><h3 className="text-lg font-extrabold text-brand-navy">{gr.title}</h3>
            <ul className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{gr.items.map((u) => <li key={u.name} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-4"><p className="font-bold text-brand-navy text-sm">{u.name}</p><p className="mt-0.5 text-xs text-brand-muted flex items-center gap-1"><MapPin className="w-3 h-3" />{u.city}</p>{u.url ? <a href={u.url} target="_blank" rel="noopener noreferrer" onClick={() => track(`${pre}_university_card_open`)} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:underline">{g.universities.cardCta || "Official website"}<ExternalLink className="w-3 h-3" /></a> : <p className="mt-2 text-xs text-amber-700">{u.note}</p>}</li>)}</ul></div>))}
        <h3 className="mt-8 text-lg font-extrabold text-brand-navy">How to compare universities</h3>
        <ul className="mt-2 grid md:grid-cols-2 gap-x-6 gap-y-1.5 max-w-4xl">{g.universities.compare.map((c) => <li key={c} className="flex gap-2 text-sm text-brand-ink"><span className="text-brand-orange font-bold">•</span>{c}</li>)}</ul>
        <p className="mt-3 text-xs text-brand-muted max-w-3xl">{g.universities.note}</p></Sec>

      {X("afterUniversities")}

      {g.beyond && <Sec label="bey"><H2 id="bey">{g.beyond.h2}</H2><P>{g.beyond.body}</P><div className="mt-5"><button onClick={() => toForm("", "qualification pathways")} className={cls("o")}>{g.beyond.cta}<ArrowRight className="w-4 h-4" /></button></div></Sec>}

      <Sec id="costs" bg={g.beyond ? "bg-brand-sky/40" : ""} label="cost"><H2 id="cost">{g.costs.h2}</H2><P>{g.costs.intro}</P><Estimator g={g} onReview={(note) => { track(`${pre}_budget_cta`); toForm(note, "budget"); }} /></Sec>

      <Sec bg="bg-brand-sky/40" label="sch"><H2 id="sch">{g.scholarships.h2}</H2>{g.scholarships.body.map((t) => <P key={t}>{t}</P>)}
        {g.scholarships.links && <ul className="mt-4 flex flex-wrap gap-3">{g.scholarships.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-brand-blue/40 px-4 py-2 text-sm font-bold text-brand-blue hover:bg-white">{l.label}<ExternalLink className="w-4 h-4" /></a></li>)}</ul>}
        <div className="mt-5"><button onClick={() => { track(`${pre}_scholarship_cta`); toForm("", g.scholarships.intent); }} className={cls("p")}>{g.scholarships.cta}<ArrowRight className="w-4 h-4" /></button></div></Sec>

      <Sec label="req"><H2 id="req">{g.requirements.h2}</H2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">{g.requirements.blocks.map((b, i) => <div key={b.t} className={`rounded-2xl p-5 ${TINTS[i % 4]}`}><h3 className="font-extrabold text-brand-navy">{b.t}</h3><p className="mt-1.5 text-sm text-brand-ink">{b.d}</p></div>)}</div>
        <div className="mt-5 flex flex-wrap gap-3">{g.requirements.ctas.map((c) => <Cta key={c.label} to={c.to} ev={c.ev} v="o">{c.label}</Cta>)}</div></Sec>

      {X("afterRequirements")}

      <Sec id="eligibility" bg="bg-brand-sky/40" label="elg"><div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7 grid md:grid-cols-[1.4fr_auto] gap-5 items-center"><div><H2 id="elg">{g.eligibility.h2}</H2><P>{g.eligibility.body}</P></div><Cta to={g.eligibility.to} ev={`${pre}_checker_start`}>{g.eligibility.cta}</Cta></div></Sec>

      <Sec label="visa"><H2 id="visa">{g.visa.h2}</H2>{g.visa.body.map((t) => <P key={t}>{t}</P>)}
        <ul className="mt-4 flex flex-wrap gap-3">{g.visa.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-brand-blue/40 px-4 py-2 text-sm font-bold text-brand-blue hover:bg-brand-sky">{l.label}<ExternalLink className="w-4 h-4" /></a></li>)}</ul></Sec>

      {X("afterVisa")}

      <Sec bg="bg-brand-sky/40" label="path"><H2 id="path">{g.path.h2}</H2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{g.path.steps.map((s, i) => <li key={s} className="flex gap-3 rounded-2xl bg-white border border-slate-100 p-4"><span className="w-8 h-8 shrink-0 rounded-full bg-brand-orange text-white font-extrabold text-sm grid place-items-center">{i + 1}</span><span className="text-sm text-brand-ink">{s}</span></li>)}</ol></Sec>

      <Sec label="loc"><H2 id="loc">{g.locations.h2}</H2><P>{g.locations.body}</P>
        <ul className="mt-5 flex flex-wrap gap-2">{g.locations.cities.map((c) => <li key={c.name || c} className="rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm"><span className="inline-flex items-center gap-1.5 font-semibold text-brand-navy"><MapPin className="w-4 h-4 text-brand-orange" />{c.name || c}</span>{c.note && <span className="block mt-1 text-brand-ink">{c.note}</span>}</li>)}</ul>
        <p className="mt-3 text-xs text-brand-muted max-w-3xl">{g.locations.note}</p>
        <div className="mt-5"><button onClick={() => toForm("", "study locations")} className={cls("o")}>{g.locations.cta}<ArrowRight className="w-4 h-4" /></button></div></Sec>

      {g.after && (      <Sec bg="bg-brand-sky/40" label="aft"><H2 id="aft">{g.after.h2}</H2>{g.after.body.map((t) => <P key={t}>{t}</P>)}
          <div className="mt-4 flex flex-wrap gap-3">{g.after.link && <a href={g.after.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-brand-blue/40 px-4 py-2 text-sm font-bold text-brand-blue hover:bg-white">{g.after.link.label}<ExternalLink className="w-4 h-4" /></a>}{g.after.cta && <button onClick={() => toForm("", "education pathway")} className={cls("o")}>{g.after.cta}<ArrowRight className="w-4 h-4" /></button>}</div></Sec>)}

      {g.compare && <Sec label="cmp"><H2 id="cmp">{g.compare.h2}</H2>
        <div className="mt-6 overflow-x-auto rounded-2xl bg-white border border-slate-100 shadow-sm" role="region" aria-label="Country comparison" tabIndex={0}><table className="w-full text-sm min-w-[560px]"><thead><tr className="bg-brand-navy text-white text-left"><th className="p-4">Decision factor</th><th className="p-4">{g.compare.a}</th><th className="p-4">{g.compare.b}</th></tr></thead><tbody>{g.compare.rows.map(([f, a, b]) => <tr key={f} className="border-t border-slate-100 align-top"><th scope="row" className="p-4 text-left font-bold text-brand-navy">{f}</th><td className="p-4 text-brand-ink">{a}</td><td className="p-4 text-brand-ink">{b}</td></tr>)}</tbody></table></div>
        <div className="mt-5 flex flex-wrap gap-3">{g.compare.ctas.map((x) => <Cta key={x.label} to={x.to} ev={x.ev} v="o">{x.label}</Cta>)}</div></Sec>}

      {g.parents && <Sec bg="bg-brand-sky/40" label="par"><div className="rounded-3xl bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3] border border-orange-100 p-6 sm:p-9"><h2 id="par" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">{g.parents.h2}</h2><P>{g.parents.body}</P><div className="mt-5"><Cta to="/free-study-abroad-counselling?intent=parent&source=study-abroad">Plan as a Family</Cta></div></div></Sec>}

      <Sec id="faqs" label="faq"><H2 id="faq">{g.name} study FAQs</H2><div className="mt-5 max-w-3xl"><Accordion items={g.faqs} /></div></Sec>

      <Sec id="counselling" bg="bg-brand-sky/40" label="cn"><div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start"><div><H2 id="cn">{g.form.h2}</H2><P>{g.form.body}</P>
        <p className="mt-5 text-sm font-bold text-brand-navy">Compare other destinations</p>
        <p className="mt-1 text-sm">{others.map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link to={`/study-abroad/${x.slug}`} onClick={() => track(`${pre}_compare_country`)} className="font-semibold text-brand-blue">{x.name}</Link></span>)}</p></div>
        <Enquiry g={g} prefill={prefill} interest={interest} /></div></Sec>
      <StickyCta to={`/study-abroad/${g.slug}#counselling`} label={`Free ${g.name} Consultation`} />
    </>
  );
};
export default CountryGuide;
