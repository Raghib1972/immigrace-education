import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Briefcase, CheckCircle2, Cog, GraduationCap, Globe2, Laptop, ListChecks, Palette, Stethoscope, Target } from "lucide-react";
import { AREA_LIST, WHAT_YOU_GET } from "../../data/careerData";
import Btn from "../common/Button";
import SectionHeader from "../common/SectionHeader";

export const ICONS = { Laptop, Stethoscope, Briefcase, Cog, Palette, GraduationCap, Target, Globe2, ListChecks, BarChart3 };

export const WhatYouGet = () => (
  <section className="pb-6" aria-labelledby="get-h">
    <div className="wrap">
      <h2 id="get-h" className="t-h2 font-extrabold text-brand-navy tracking-tight mb-5">What You'll Get</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {WHAT_YOU_GET.map((w) => {
          const Icon = ICONS[w.icon];
          return (
            <div key={w.title} className={`rounded-2xl p-4 ${w.tint}`}>
              <Icon className="w-7 h-7 text-brand-blue" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-extrabold text-brand-navy leading-snug">{w.title}</h3>
              <p className="text-xs text-brand-muted mt-1">{w.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export const AreasGrid = () => (
  <section className="section" aria-labelledby="areas-h">
    <div className="wrap">
      <SectionHeader align="left" title="Explore Career Areas" subtitle="Discover different career streams and see what they involve, required skills, courses and global opportunities." className="!mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {AREA_LIST.map((a) => {
          const Icon = ICONS[a.icon];
          return (
            <article key={a.key} className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className={`h-24 bg-gradient-to-br ${a.tint} grid place-items-center`}><Icon className="w-10 h-10 text-white" strokeWidth={1.5} aria-hidden="true" /></div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-extrabold text-brand-navy">{a.name}</h3>
                <ul className="mt-2 text-xs text-brand-muted space-y-0.5 flex-1">{a.sub.map((s) => <li key={s}>{s}</li>)}</ul>
                <Link to={`/career/areas/${a.slug}`} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue/40 text-brand-blue px-3 py-2 text-sm font-semibold hover:bg-brand-sky">Explore Careers<ArrowRight className="w-4 h-4" /></Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export const ReportPromo = () => (
  <section className="bg-brand-lilac/60">
    <div className="wrap py-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Get a Detailed Career Report</h2>
        <ul className="mt-4 space-y-2 text-sm text-brand-ink">
          {["Your personality and interest profile", "Top career matches with detailed insights", "Recommended courses and universities", "Best study destinations for each career path", "Action plan to achieve your goals"].map((t) => (
            <li key={t} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0" />{t}</li>
          ))}
        </ul>
      </div>
      <div className="md:border-l md:border-slate-200 md:pl-8">
        <h2 className="t-lead-lg font-extrabold text-brand-navy">Need Personalised Guidance?</h2>
        <p className="mt-2 text-brand-ink">Book a free 1:1 session with our expert career counsellors to discuss your results and next steps.</p>
        <Btn to="/career/counselling" variant="navy" size="lg" arrow className="mt-5">Book a Free Consultation</Btn>
      </div>
    </div>
  </section>
);
