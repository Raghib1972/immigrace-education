import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, Download, Globe2, GraduationCap } from "lucide-react";
import Seo from "../components/common/Seo";
import Btn from "../components/common/Button";
import { AREAS } from "../data/careerData";
import { RadarChart, Meter } from "../components/viz/Charts";
import { pickCareers, areaScores } from "../utils/careerScoring";
import { ICONS } from "../components/career/CareerSections";
import { waLink } from "../utils/constants";

const STAGE_STEPS = {
  school: ["Explore these careers through school projects, clubs and online short courses.", "Choose your Class 11 stream with these careers in mind.", "Book a free session to plan your subject choices."],
  senior: ["Shortlist 2 or 3 degrees from the course list below.", "Check entry requirements and entrance exams for each.", "Book a free session to compare India and abroad options."],
  ug: ["Pick a specialisation or Master's direction from the course list.", "Check English test and eligibility needs for your target countries.", "Book a free session to build a realistic 12-month plan."],
  grad: ["Decide whether to upskill, switch fields or pursue a Master's.", "Check eligibility and test requirements for your target countries.", "Book a free session to map a realistic plan."],
};
const MATCH_STYLE = { "Strong match": "bg-emerald-100 text-emerald-700", "Good match": "bg-blue-100 text-brand-blue", "Worth exploring": "bg-amber-100 text-amber-700" };

const CareerReport = () => {
  const { state } = useLocation();
  let data = state;
  if (!data) { try { data = JSON.parse(sessionStorage.getItem("immigrace-career-report")); } catch { data = null; } }
  if (!data?.matches) return <Navigate to="/career#assessment" replace />;

  const { lead, matches, stage } = data;
  const careers = pickCareers(matches);
  const courses = [...new Set(careers.flatMap((c) => c.courses))];
  const steps = STAGE_STEPS[stage] || STAGE_STEPS.senior;
  const first = lead.name.split(" ")[0];
  const SHORT = { tech: "Tech", health: "Health", business: "Business", eng: "Engineering", creative: "Creative", social: "Social" };
  const all = data.answers ? areaScores(data.answers) : [];
  const COLORS = { tech: "bg-brand-blue", health: "bg-brand-green", business: "bg-violet-500", eng: "bg-amber-500", creative: "bg-pink-500", social: "bg-teal-500" };

  return (
    <>
      <Seo title="Your Career Report" noindex />
      <section className="hero-wash">
        <div className="wrap py-10 sm:py-14">
          <p className="text-sm font-semibold text-brand-blue">Your personalised career report</p>
          <h1 className="mt-2 t-h1 font-extrabold text-brand-navy tracking-tight">{first}, here's your career profile</h1>
          <p className="mt-3 max-w-2xl text-brand-ink">Based on your answers, these career areas fit you best. Use this as a starting point, not a final verdict. A counsellor can help you refine it.</p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {matches.map((m) => {
              const a = AREAS[m.key]; const Icon = ICONS[a.icon];
              return (
                <article key={m.key} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center justify-between"><span className={`w-11 h-11 rounded-full bg-gradient-to-br ${a.tint} grid place-items-center`}><Icon className="w-5 h-5 text-white" /></span><span className={`text-xs font-bold rounded-full px-2.5 py-1 ${MATCH_STYLE[m.label]}`}>{m.label}</span></div>
                  <h2 className="mt-4 font-extrabold text-brand-navy">#{m.rank} {a.name}</h2>
                  <p className="mt-1 text-sm text-brand-muted">{a.summary}</p>
                  <Link to={`/career/areas/${a.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline">Explore this area<ArrowRight className="w-4 h-4" /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {all.length > 0 && (
        <section className="section !pb-0">
          <div className="wrap grid md:grid-cols-[0.9fr_1.1fr] gap-6 items-center rounded-3xl bg-white border border-slate-100 shadow-sm p-5 sm:p-8">
            <div className="max-w-sm w-full mx-auto"><RadarChart size={300} data={all.map((a) => ({ label: SHORT[a.key], value: Math.max(a.ratio, 0.08) }))} /></div>
            <div>
              <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Your profile at a glance</h2>
              <p className="mt-1 text-sm text-brand-muted">How strongly your answers point to each career area.</p>
              <div className="mt-5 space-y-3">{[...all].sort((a, b) => b.ratio - a.ratio).map((a) => <Meter key={a.key} label={AREAS[a.key].name} right={`${Math.round(a.ratio * 100)}%`} value={a.ratio} color={COLORS[a.key]} />)}</div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">5 career paths to explore</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {careers.map((c) => (
              <article key={c.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-extrabold text-brand-navy">{c.title}</h3><span className="text-xs rounded-full bg-brand-sky text-brand-blue font-semibold px-2.5 py-1 whitespace-nowrap">Demand: {c.demand}</span></div>
                <p className="text-xs text-brand-muted mt-0.5">{AREAS[c.areaKey].name}</p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div><dt className="font-semibold text-brand-ink">What to study</dt><dd className="text-brand-muted">{c.education}</dd></div>
                  <div><dt className="font-semibold text-brand-ink">Global outlook</dt><dd className="text-brand-muted">{c.global}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="wrap grid lg:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-brand-lilac/70 p-6">
            <GraduationCap className="w-7 h-7 text-violet-600" />
            <h2 className="mt-3 text-xl font-extrabold text-brand-navy">Courses to look at</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{courses.map((c) => <li key={c} className="rounded-full bg-white px-3 py-1 text-sm text-brand-ink">{c}</li>)}</ul>
          </div>
          <div className="rounded-2xl bg-brand-sky/80 p-6">
            <Globe2 className="w-7 h-7 text-brand-blue" />
            <h2 className="mt-3 text-xl font-extrabold text-brand-navy">Study destinations</h2>
            <p className="mt-2 text-sm text-brand-ink">Explore our detailed guides for six popular study destinations.</p>
            <div className="mt-3 flex flex-wrap gap-2"><Btn to="/study-abroad/australia" size="sm" variant="outline">Australia</Btn><Btn to="/study-abroad/new-zealand" size="sm" variant="outline">New Zealand</Btn><Btn to="/study-abroad/canada" size="sm" variant="outline">Canada</Btn><Btn to="/study-abroad/united-states" size="sm" variant="outline">USA</Btn><Btn to="/study-abroad/united-kingdom" size="sm" variant="outline">UK</Btn><Btn to="/study-abroad/germany" size="sm" variant="outline">Germany</Btn></div>
          </div>
          <div className="rounded-2xl bg-brand-mint p-6">
            <h2 className="text-xl font-extrabold text-brand-navy">Your next steps</h2>
            <ol className="mt-3 space-y-2 text-sm text-brand-ink list-decimal pl-5">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="bg-brand-peach/70 no-print">
        <div className="wrap py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div><h2 className="t-h2 font-extrabold text-brand-navy">Want help turning this into a plan?</h2><p className="mt-1 text-brand-ink">Book a free 1:1 session and we'll go through your report together.</p></div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Btn to="/career/counselling" variant="navy" size="lg" arrow>Book Free Counselling</Btn>
            <Btn href={waLink(`Hi Immigrace, I'm ${lead.name}. I just completed the career assessment.`)} variant="whatsapp" size="lg">WhatsApp us</Btn>
            <button onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue/50 bg-white text-brand-blue px-5 py-4 font-semibold hover:bg-brand-sky"><Download className="w-4 h-4" />Save as PDF</button>
          </div>
        </div>
      </section>
    </>
  );
};
export default CareerReport;
