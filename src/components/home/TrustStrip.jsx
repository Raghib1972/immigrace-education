import { Users, ShieldCheck, Globe2, Heart } from "lucide-react";
import { TRUST } from "../../data/homeData";

const ICONS = { Users, ShieldCheck, Globe2, Heart };
const COLORS = ["text-brand-blue", "text-brand-blue", "text-brand-blue", "text-rose-500"];

const TrustStrip = () => (
  <section className="bg-brand-sky/60 my-6">
    <div className="wrap py-7 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6">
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
  </section>
);
export default TrustStrip;
