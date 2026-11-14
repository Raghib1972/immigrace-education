import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import BookingForm from "../components/common/BookingForm";
import { AREA_LIST } from "../data/careerData";
import { ICONS } from "../components/career/CareerSections";

const LEVELS = [["UG", "Bachelor's"], ["PG", "Master's"]];

const CourseFinder = () => {
  const [key, setKey] = useState(AREA_LIST[0].key);
  const [level, setLevel] = useState("UG");
  const area = AREA_LIST.find((a) => a.key === key);
  const courses = useMemo(() => [...new Set(area.careers.flatMap((c) => c.courses))], [area]);

  return (
    <>
      <Seo title="Find the Right Course" description="Know your career goal? See the degrees and courses that lead there and where you can study them." />
      <section className="hero-wash">
        <div className="wrap pt-5 pb-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Course Finder" }]} />
          <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Find the right course</h1>
          <p className="mt-3 max-w-2xl t-lead text-brand-ink">Know the career you want but not what to study? Pick a field and a level to see courses to consider.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div role="tablist" aria-label="Career field" className="flex flex-wrap gap-2">
            {AREA_LIST.map((a) => { const Icon = ICONS[a.icon]; return (
              <button key={a.key} role="tab" aria-selected={key === a.key} onClick={() => setKey(a.key)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${key === a.key ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-ink border-slate-200 hover:border-brand-blue/50"}`}><Icon className="w-4 h-4" />{a.name}</button>
            ); })}
          </div>
          <div className="mt-4 inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Study level">
            {LEVELS.map(([v, l]) => <button key={v} aria-pressed={level === v} onClick={() => setLevel(v)} className={`rounded-md px-4 py-2.5 text-sm font-semibold ${level === v ? "bg-white shadow text-brand-navy" : "text-brand-muted"}`}>{l}</button>)}
          </div>

          <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="text-xl font-extrabold text-brand-navy">{level === "UG" ? "Bachelor's" : "Master's"} courses to consider</h2>
                <p className="text-sm text-brand-muted mt-1">{area.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{courses.map((c) => <li key={c} className="rounded-full bg-brand-lilac px-3 py-1.5 text-sm font-semibold text-brand-navy">{c}</li>)}</ul>
                <p className="mt-4 text-sm text-brand-muted">{level === "UG" ? "Usually 3 to 4 years. Needs Class 12 with relevant subjects." : "Usually 1 to 2 years. Needs a relevant Bachelor's degree. Some courses accept related fields."}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="text-xl font-extrabold text-brand-navy">Careers these lead to</h2>
                <ul className="mt-3 divide-y divide-slate-100">{area.careers.map((c) => <li key={c.title} className="py-3"><p className="font-bold text-brand-navy">{c.title}</p><p className="text-sm text-brand-muted">{c.education}</p></li>)}</ul>
                <Link to={`/career/areas/${area.slug}`} className="mt-2 inline-block text-sm font-semibold text-brand-blue hover:underline">Full {area.name} overview</Link>
              </div>
            </div>
            <aside className="space-y-4">
              <div className="rounded-2xl bg-brand-sky/70 p-5"><h2 className="font-extrabold text-brand-navy">Where to study</h2><p className="text-sm text-brand-ink mt-1">See costs, universities and requirements.</p><div className="mt-3 flex flex-wrap gap-2"><Link to="/study-abroad/australia" className="rounded-lg bg-white border border-brand-blue/40 px-3 py-2 text-sm font-semibold text-brand-blue">🇦🇺 Australia</Link><Link to="/study-abroad/new-zealand" className="rounded-lg bg-white border border-brand-blue/40 px-3 py-2 text-sm font-semibold text-brand-blue">🇳🇿 New Zealand</Link></div></div>
              <BookingForm type="course-shortlist" source={`course-finder:${area.slug}:${level}`} title="Get a free course shortlist" button="Request Shortlist" defaultMessage={`I'd like a course shortlist for ${area.name} (${level === "UG" ? "Bachelor's" : "Master's"}).`} />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
export default CourseFinder;
