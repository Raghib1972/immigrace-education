import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import Seo from "../common/Seo";
import Breadcrumbs from "../common/Breadcrumbs";
import Accordion from "../common/Accordion";
import StickyCta from "../common/StickyCta";
import BandCalculator from "./BandCalculator";

const Cta = ({ cta, variant = "orange", className = "" }) => {
  if (!cta) return null;
  const cls = {
    orange: "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25",
    outline: "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky",
    light: "bg-white text-brand-navy hover:bg-orange-50",
  }[variant];
  const base = `inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${cls} ${className}`;
  return cta.to.startsWith("#")
    ? <a href={cta.to} className={base}>{cta.label}<ArrowRight className="w-4 h-4" /></a>
    : <Link to={cta.to} className={base}>{cta.label}<ArrowRight className="w-4 h-4" /></Link>;
};

const Head = ({ eyebrow, h2, intro, id }) => (
  <div className="max-w-3xl mb-6">
    {eyebrow && <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">{eyebrow}</p>}
    <h2 id={id} className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">{h2}</h2>
    {intro && <p className="mt-3 text-brand-ink leading-relaxed">{intro}</p>}
  </div>
);

const Note = ({ children }) => <p className="mt-4 text-sm text-brand-muted max-w-3xl">{children}</p>;
const Source = ({ s }) => s && <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">{s.label}<ExternalLink className="w-3.5 h-3.5" /></a>;

const Block = ({ b, slug, trialCourse }) => {
  const [tab, setTab] = useState("academic");
  const [shown, setShown] = useState(false);
  const hid = `${b.id}-h`;
  switch (b.type) {
    case "columns":
      return (<><Head h2={b.h2} intro={b.intro} id={hid} />
        <div className="grid md:grid-cols-2 gap-4">{b.cols.map((c) => (
          <div key={c.title} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6"><h3 className="text-lg font-extrabold text-brand-navy">{c.title}</h3>
            <ul className="mt-3 space-y-2">{c.points.map((p) => <li key={p} className="flex gap-2.5 text-sm text-brand-ink"><Check className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />{p}</li>)}</ul></div>))}</div>
        {b.note && <Note>{b.note}</Note>}<div className="mt-5"><Cta cta={b.cta} variant="outline" /></div></>);
    case "table":
    case "compare-table":
      return (<><Head h2={b.h2} intro={b.intro} id={hid} />
        <div role="region" aria-label={b.h2} tabIndex={0} className="overflow-x-auto rounded-2xl bg-white border border-slate-100 shadow-sm">
          <table className="w-full text-sm min-w-[560px]"><thead><tr className="bg-brand-navy text-white text-left">{b.headers.map((h) => <th key={h} className="p-3.5 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r[0]} className="border-t border-slate-100 align-top">{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="p-3.5 text-left font-bold text-brand-navy">{c}</th> : <td key={i} className="p-3.5 text-brand-muted">{c}</td>)}</tr>)}</tbody></table></div>
        {b.note && <Note>{b.note}</Note>}<div className="mt-5"><Cta cta={b.cta} /></div></>);
    case "bands":
      return (<><Head h2={b.h2} intro={b.intro} id={hid} /><div className="max-w-3xl"><BandCalculator /></div><Note>{b.note}</Note><div className="mt-5"><Cta cta={b.cta} variant="outline" /></div></>);
    case "cards":
      return (<><Head h2={b.h2} intro={b.intro} id={hid} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{b.items.map((c) => (
          <div key={c.title} className={`rounded-2xl p-5 border ${b.tone === "mint" ? "bg-brand-mint/60 border-emerald-100" : "bg-white border-slate-100 shadow-sm"}`}><h3 className="font-extrabold text-brand-navy leading-snug">{c.title}</h3><p className="mt-1.5 text-sm text-brand-muted leading-relaxed">{c.text}</p></div>))}</div>
        {b.method && <p className="mt-5 inline-block rounded-full bg-brand-sky px-5 py-2 text-sm font-bold text-brand-navy">{b.method}</p>}<Source s={b.source} /></>);
    case "packages":
      return (<><Head h2={b.h2} id={hid} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{b.items.map((p) => (
          <article key={p.name} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col"><h3 className="font-extrabold text-brand-navy">{p.name}</h3>
            <p className="mt-2 text-2xl font-extrabold text-brand-orange">{p.price}<span className="ml-2 text-xs font-semibold text-brand-muted">indicative</span></p>
            <p className="text-sm text-brand-muted mt-1">Access: {p.access}</p><p className="text-sm text-brand-ink mt-1 flex-1">{p.note}</p>
            <Link to={`/free-study-abroad-counselling?intent=${b.intent}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Ask About This Course<ArrowRight className="w-4 h-4" /></Link></article>))}</div>
        <Note>{b.note}</Note></>);
    case "trial":
      return (<div className="rounded-3xl bg-gradient-to-br from-[#E4ECFF] to-[#F3F6FF] border border-white shadow-md p-6 sm:p-9 grid lg:grid-cols-[1.1fr_0.9fr] gap-7 items-center">
        <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">{b.eyebrow}</p><h2 id={hid} className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">{b.h2}</h2>
          <p className="mt-3 text-brand-ink leading-relaxed">{b.body}</p><div className="mt-5"><Cta cta={b.cta} /></div><p className="mt-3 text-xs text-brand-muted">{b.micro}</p></div>
        <dl className="rounded-2xl bg-white shadow-sm divide-y divide-slate-100">{b.table.map(([k, v]) => <div key={k} className="px-4 py-3 grid grid-cols-[0.9fr_1.4fr] gap-3 text-sm"><dt className="font-bold text-brand-navy">{k}</dt><dd className="text-brand-muted">{v}</dd></div>)}</dl></div>);
    case "text":
      return (<><Head h2={b.h2} id={hid} /><div className="max-w-3xl space-y-3 text-brand-ink leading-relaxed">{b.paras.map((p) => <p key={p}>{p}</p>)}</div>{b.note && <Note>{b.note}</Note>}<div className="mt-5"><Cta cta={b.cta} variant="outline" /></div></>);
    case "qtypes":
      return (<><Head h2={b.h2} id={hid} />
        <div className="flex gap-2 mb-4" role="tablist" aria-label="PTE version">{[["academic", "PTE Academic"], ["core", "PTE Core"]].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2 text-sm font-bold border ${tab === k ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-navy border-slate-300"}`}>{l}</button>)}</div>
        {tab === "academic" ? (
          <div className="grid md:grid-cols-3 gap-4">{b.academic.map((g) => <div key={g.title} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><h3 className="font-extrabold text-brand-navy">{g.title}</h3><p className="mt-1.5 text-sm text-brand-muted">{g.text}</p>
            <ul className="mt-3 space-y-1.5">{g.tasks.map((t) => <li key={t} className="text-sm text-brand-ink flex gap-2"><span className="text-brand-orange">•</span>{t}</li>)}</ul></div>)}</div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6 max-w-2xl"><p className="text-brand-ink">{b.coreNote}</p><Source s={b.coreLink} /></div>)}
        <div className="mt-5"><Cta cta={b.cta} variant="outline" /></div></>);
    case "cta-band":
      return (<div className="rounded-3xl bg-brand-sky/70 p-6 sm:p-9 grid lg:grid-cols-[1.4fr_auto] gap-6 items-center"><div><h2 id={hid} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">{b.h2}</h2><p className="mt-3 text-brand-ink leading-relaxed max-w-3xl">{b.text}</p></div><Cta cta={b.cta} /></div>);
    case "demo":
      return (<><Head h2={b.h2} id={hid} />
        <div className="grid lg:grid-cols-2 gap-6"><ul className="space-y-3">{b.points.map((p) => <li key={p} className="flex gap-2.5 text-brand-ink"><Check className="w-5 h-5 text-brand-green mt-0.5 shrink-0" />{p}</li>)}</ul>
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><p className="text-xs font-bold tracking-wider text-brand-muted">TRY IT: A COMMON SENTENCE</p><p className="mt-2 text-lg font-bold text-brand-navy">"{b.before}"</p>
            <button onClick={() => setShown(!shown)} aria-expanded={shown} className="mt-3 rounded-lg border-2 border-brand-navy px-4 py-2 text-sm font-bold text-brand-navy hover:bg-brand-sky">{shown ? "Hide the improved version" : "Show a clearer version"}</button>
            {shown && <div className="mt-3 rounded-xl bg-brand-mint/70 p-4"><p className="font-bold text-brand-navy">"{b.after}"</p><p className="mt-1.5 text-sm text-brand-ink">{b.explain}</p></div>}</div></div></>);
    case "faq":
      return (<><Head h2={b.h2} id={hid} /><div className="max-w-3xl"><Accordion items={b.items} /></div></>);
    default: return null;
  }
};

const CoursePage = ({ data }) => (
  <>
    <Seo title={data.seo.title} description={data.seo.description} />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
      <div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Test Preparation", to: "/test-preparation" }, { label: data.crumbs }]} />
        <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-orange">{data.hero.eyebrow}</p>
            <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">{data.hero.h1}</h1>
            <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">{data.hero.body}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3"><Cta cta={data.hero.cta} /><Cta cta={data.hero.cta2} variant="outline" /></div>
            <p className="mt-3 text-sm text-brand-muted">{data.hero.micro}</p>
          </div>
          <img src={data.hero.img} alt="" width="900" height="600" className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
        </div>
      </div>
    </section>
    {data.blocks.map((b, i) => (
      <section key={b.id} id={b.id} className={`scroll-mt-24 py-9 sm:py-11 ${i % 2 ? "bg-brand-sky/40" : ""}`} aria-labelledby={`${b.id}-h`}>
        <div className="wrap"><Block b={b} slug={data.slug} trialCourse={data.trialCourse} /></div>
      </section>
    ))}
    <section className="bg-brand-navy text-white py-12" aria-labelledby="final-h">
      <div className="wrap grid lg:grid-cols-[1.3fr_auto] gap-8 items-center">
        <div><h2 id="final-h" className="text-3xl font-extrabold tracking-tight">{data.final.h2}</h2><p className="mt-3 text-white/85 max-w-2xl">{data.final.body}</p></div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3"><Cta cta={data.final.cta} /><Cta cta={data.final.cta2} variant="light" /></div>
      </div>
    </section>
    <StickyCta to={data.hero.cta.to} label="Start Free Trial" />
  </>
);
export default CoursePage;
