import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Compass, Route } from "lucide-react";

const ITEMS = [
  { icon: Compass, text: "Discover your interests" },
  { icon: BarChart3, text: "Identify your strengths" },
  { icon: Route, text: "Explore career options" },
];

const CareerSection = () => (
  <section className="py-10 sm:py-12" aria-labelledby="career-h">
    <div className="wrap grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-center">
      <img src="/images/about/cta-career-guidance.jpg" alt="A person standing at a fork, choosing between career paths" width="960" height="560" loading="lazy" className="w-full h-auto rounded-3xl shadow-xl border-4 border-white" />
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">CAREER DISCOVERY</p>
        <h2 id="career-h" className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy leading-tight">Good Marks Don't Tell the Whole Story.</h2>
        <p className="mt-3 text-brand-ink leading-relaxed">A student can score well in science and still enjoy design, business or working with people. Explore your interests before choosing what to study.</p>
        <ul className="mt-5 grid sm:grid-cols-3 gap-3">
          {ITEMS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5 rounded-xl bg-brand-sky/70 px-3 py-2.5 text-sm font-semibold text-brand-navy"><Icon className="w-5 h-5 text-brand-blue shrink-0" aria-hidden="true" />{text}</li>
          ))}
        </ul>
        <Link to="/career-discovery" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors">Explore Career Discovery<ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
export default CareerSection;
