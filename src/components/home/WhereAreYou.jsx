import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, GraduationCap, Plane } from "lucide-react";
import { JOURNEY_CARDS } from "../../data/homeContent";
import { track } from "../../utils/analytics";

const ICONS = { Compass, BookOpen, Plane, GraduationCap };

const WhereAreYou = () => (
  <section className="section" aria-labelledby="where-h">
    <div className="wrap">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <h2 id="where-h" className="t-h1 font-extrabold text-brand-navy tracking-tight">Where Are You Today?</h2>
        <p className="mt-3 text-brand-muted">You don’t need everything figured out. Choose the situation that sounds most like you.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {JOURNEY_CARDS.map((c) => {
          const Icon = ICONS[c.icon];
          const cls = `group flex flex-col rounded-2xl p-5 sm:p-6 ${c.tint} ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-lg`;
          const inner = (
            <>
              <span className={`w-12 h-12 rounded-full grid place-items-center ${c.ring} ${c.fg}`}><Icon className="w-6 h-6" aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-extrabold text-brand-navy leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-brand-ink/80 flex-1">{c.text}</p>
              <ArrowRight className={`mt-5 w-5 h-5 ${c.fg} transition-transform group-hover:translate-x-1`} aria-hidden="true" />
            </>
          );
          const onClick = () => track("journey_card_click", { card: c.id });
          return c.to.startsWith("#")
            ? <a key={c.id} href={c.to} className={cls} onClick={onClick}>{inner}</a>
            : <Link key={c.id} to={c.to} className={cls} onClick={onClick}>{inner}</Link>;
        })}
      </div>
    </div>
  </section>
);
export default WhereAreYou;
