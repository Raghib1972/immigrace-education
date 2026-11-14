import { User, BookOpen, BarChart3, Plane, ArrowRight } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { JOURNEY } from "../../data/homeData";

const ICONS = { User, BookOpen, BarChart3, Plane };

const Journey = () => (
  <section className="pb-4" aria-labelledby="journey-h">
    <div className="wrap">
      <SectionHeader title="Your Journey with Immigrace" subtitle="From self-discovery to global opportunities. We're with you at every step." />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
        {JOURNEY.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.title} className="relative flex lg:flex-col lg:items-start gap-4">
              <span className={`shrink-0 w-14 h-14 rounded-full grid place-items-center ${s.tint}`}><Icon className="w-6 h-6" /></span>
              <div>
                <h3 className="font-extrabold text-brand-navy flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white text-xs grid place-items-center">{i + 1}</span>{s.title}
                </h3>
                <p className="mt-1 text-sm text-brand-muted max-w-[16rem]">{s.text}</p>
              </div>
              {i < JOURNEY.length - 1 && <ArrowRight className="hidden lg:block absolute right-2 top-5 w-5 h-5 text-brand-muted/50" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);
export default Journey;
