import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import Assessment from "../components/career/Assessment";
import { WhatYouGet, AreasGrid, ReportPromo } from "../components/career/CareerSections";
import { RadarChart } from "../components/viz/Charts";
import { BarChart3, Globe2, Headphones, Target, Users } from "lucide-react";

const FEATURES = [
  { icon: BarChart3, title: "Structured assessment", text: "Built around interests, strengths, personality and goals" },
  { icon: Target, title: "Personalised career matches", text: "Based on your interests, strengths and goals" },
  { icon: Globe2, title: "Global education pathways", text: "Courses, countries and universities" },
  { icon: Users, title: "Expert guidance", text: "Talk to our career counsellors" },
];

const Career = () => (
  <>
    <Seo title="Career Discovery" description="Take a free 5-minute career assessment and get personalised career matches, courses and study destinations." />
    <section className="hero-wash">
      <div className="wrap pt-5 pb-10 sm:pb-12">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Career Discovery" }]} />
        <div className="mt-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        <div className="max-w-2xl">
          <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Career Discovery</h1>
          <p className="mt-3 t-lead-lg text-brand-ink leading-snug">Understand yourself. Explore possibilities. Choose the right global career path.</p>
          <p className="mt-4 text-brand-muted">Discover careers that match your interests, strengths, personality and goals, and get personalised recommendations for courses, countries and universities.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Btn href="#assessment" variant="primary" size="lg" arrow onClick={(e) => { e.preventDefault(); document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" }); }}>Start Free Career Assessment</Btn>
            <Btn to="/career/counselling" variant="outline" size="lg"><Headphones className="w-4 h-4" />Talk to a Career Expert</Btn>
          </div>
        </div>
        <div className="max-w-sm w-full mx-auto" data-no-reveal>
        <img src="/images/about/cta-career-guidance.jpg" alt="A person standing at a fork, choosing between two paths" width="960" height="560" className="w-full h-40 md:h-36 object-cover rounded-3xl shadow-lg border-4 border-white" />
        <div className="hidden md:block mt-4 rounded-3xl bg-white/80 backdrop-blur border border-white shadow-xl p-4">
          <p className="text-xs font-semibold text-brand-blue text-center">Sample career profile</p>
          <RadarChart size={300} data={[{ label: "Tech", value: 0.95 }, { label: "Health", value: 0.45 }, { label: "Business", value: 0.7 }, { label: "Engineering", value: 0.8 }, { label: "Creative", value: 0.35 }, { label: "Social", value: 0.5 }]} />
          <p className="text-[11px] text-brand-muted text-center">Your report shows your own profile like this.</p>
        </div>
        </div>
        </div>
        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3"><Icon className="w-8 h-8 text-brand-blue shrink-0" strokeWidth={1.75} aria-hidden="true" /><div><p className="text-sm font-bold text-brand-navy">{title}</p><p className="text-xs text-brand-muted">{text}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
    <Assessment />
    <WhatYouGet />
    <AreasGrid />
    <ReportPromo />
  </>
);
export default Career;
