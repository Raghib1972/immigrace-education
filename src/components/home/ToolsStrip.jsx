import { Link } from "react-router-dom";
import { ArrowRight, Calculator, ClipboardList, Compass } from "lucide-react";

// A tile is only a link when the resource is live (launch gate in the handoff).
const TOOLS = [
  { icon: Compass, title: "Career Exploration", text: "Start understanding your interests and possible directions.", action: "Explore", to: "/career-discovery", live: true, tint: "bg-[#FFF1E8] text-brand-orange" },
  { icon: ClipboardList, title: "Parent Decision Checklist", text: "Questions to discuss before choosing a course.", action: "Read Checklist", to: "/for-parents", live: false, tint: "bg-violet-50 text-violet-600" },
  { icon: Calculator, title: "Study Cost Planner", text: "Consider tuition and living costs together.", action: "Plan Costs", to: "/study-abroad#compare", live: true, tint: "bg-brand-sky text-brand-blue" },
];

const ToolsStrip = () => (
  <section className="py-8 bg-brand-sky/50" aria-labelledby="tools-h">
    <div className="wrap">
      <div className="text-center max-w-2xl mx-auto">
        <h2 id="tools-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Useful Tools for Your Next Big Decision</h2>
        <p className="mt-2 text-brand-ink">Explore your options with practical resources you can use at your own pace.</p>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {TOOLS.map(({ icon: Icon, title, text, action, to, live, tint }) => {
          const body = (<>
            <span className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 ${tint}`}><Icon className="w-5 h-5" aria-hidden="true" /></span>
            <span className="flex-1">
              <span className="block font-extrabold text-brand-navy">{title}</span>
              <span className="block text-sm text-brand-muted mt-0.5">{text}</span>
              <span className={`mt-2 inline-flex items-center gap-1 text-sm font-bold ${live ? "text-brand-blue" : "text-brand-muted"}`}>{live ? <>{action}<ArrowRight className="w-4 h-4" /></> : "Coming soon"}</span>
            </span>
          </>);
          const cls = "flex gap-3 items-start rounded-2xl bg-white border border-slate-100 shadow-sm p-4";
          return live ? <Link key={title} to={to} className={`${cls} hover:shadow-md transition-shadow`}>{body}</Link> : <div key={title} className={`${cls} opacity-80`}>{body}</div>;
        })}
      </div>
    </div>
  </section>
);
export default ToolsStrip;
