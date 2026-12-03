import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COUNTRY_LIST } from "../../data/countries";
import { CountryHero } from "../study/CountryCard";

const ORDER = ["australia", "new-zealand", "canada", "united-kingdom", "united-states", "germany"];

const StudyDestinations = () => (
  <section className="py-10 sm:py-12" aria-labelledby="dest-h">
    <div className="wrap">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">STUDY ABROAD</p>
          <h2 id="dest-h" className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy leading-tight">A Good Study Plan Starts Before You Choose a University.</h2>
          <p className="mt-3 text-brand-ink">Look beyond tuition fees. Compare entry requirements, living costs and the courses that fit your goals.</p>
        </div>
        <Link to="/study-abroad" className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors self-start md:self-auto">Explore Study Options<ArrowRight className="w-4 h-4" /></Link>
      </div>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {ORDER.map((slug) => COUNTRY_LIST.find((c) => c.slug === slug)).filter(Boolean).map((c) => (
          <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg overflow-hidden flex flex-col transition-shadow">
            <div className="w-full h-24 sm:h-28"><CountryHero id={c.slug} /></div>
            <span className="p-3 text-center">
              <span className="block font-extrabold text-brand-navy">{c.name}</span>
              <span className="mt-2 inline-block rounded-full bg-[#E9E6FF] text-violet-700 text-xs font-bold px-3 py-1 group-hover:bg-violet-600 group-hover:text-white transition-colors">Read the guide</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
export default StudyDestinations;
