import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Compass, Globe2 } from "lucide-react";
import { TOOLS } from "../../data/homeContent";
import { track } from "../../utils/analytics";

const ICONS = { Compass, Globe2, ClipboardCheck };

const FreeTools = () => (
  <section className="py-10 sm:py-14 bg-brand-pale" aria-labelledby="tools-h">
    <div className="wrap">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 id="tools-h" className="t-h2 font-extrabold text-brand-navy tracking-tight">Useful Tools for Your Next Big Decision</h2>
        <p className="mt-2 text-brand-muted">Explore your options with practical resources you can use at your own pace.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {TOOLS.map((t) => {
          const Icon = ICONS[t.icon];
          return (
            <Link key={t.title} to={t.to} onClick={() => track("tool_tile_click", { tool: t.title })}
              className="group flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
              <span className="shrink-0 w-11 h-11 grid place-items-center rounded-xl bg-brand-sky text-brand-blue"><Icon className="w-5 h-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-extrabold text-brand-navy">{t.title}</span>
                <span className="block mt-1 text-sm text-brand-muted">{t.text}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-orange-text">{t.cta}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
export default FreeTools;
