import { Users, ShieldCheck, Globe2, Heart } from "lucide-react";
import { TRUST } from "../../data/homeData";

const ICONS = { Users, ShieldCheck, Globe2, Heart };
const COLORS = ["text-brand-blue", "text-brand-blue", "text-brand-blue", "text-rose-500"];

const TrustStrip = () => (
  <section className="bg-brand-sky/60 my-6" aria-labelledby="trust-h">
    <div className="wrap py-8 grid lg:grid-cols-[1fr_1fr] gap-8 items-center">
      <figure className="rounded-2xl overflow-hidden shadow-md border-4 border-white">
        <img src="/images/home/why-choose-immigrace.jpg" alt="Two students with books, with famous landmarks from study destinations behind them" width="1536" height="1024" loading="lazy" className="w-full h-auto" />
      </figure>
      <div>
        <h2 id="trust-h" className="t-h2 font-extrabold text-brand-navy tracking-tight">Why choose Immigrace</h2>
        <div className="mt-6 grid sm:grid-cols-2 gap-x-5 gap-y-6">
          {TRUST.map((t, i) => {
            const Icon = ICONS[t.icon];
            return (
              <div key={t.title} className="flex gap-3 items-start">
                <Icon className={`w-8 h-8 shrink-0 ${COLORS[i]}`} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-brand-navy">{t.title}</h3>
                  <p className="text-xs text-brand-muted mt-0.5">{t.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
export default TrustStrip;
