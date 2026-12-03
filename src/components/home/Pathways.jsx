import { Link } from "react-router-dom";
import { ArrowRight, Compass, GraduationCap, Library, Plane } from "lucide-react";

const CARDS = [
  { icon: Compass, title: "I'm Exploring Careers", text: "I'm not sure what to study yet.", action: "Take a Career Assessment", to: "/career-discovery", bg: "bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3]", ink: "text-brand-orange", ring: "hover:border-brand-orange/40" },
  { icon: Library, title: "I Have a Course in Mind", text: "I want to check my options.", action: "Explore Courses", to: "/education", bg: "bg-gradient-to-br from-[#E8F0FF] to-[#F4F8FF]", ink: "text-brand-blue", ring: "hover:border-brand-blue/40" },
  { icon: Plane, title: "I'm Considering Study Abroad", text: "I want to understand courses and costs.", action: "Explore Study Abroad", to: "/study-abroad", bg: "bg-gradient-to-br from-[#E6F7EE] to-[#F3FBF7]", ink: "text-emerald-600", ring: "hover:border-emerald-500/40" },
  { icon: GraduationCap, title: "I Need Test Preparation", text: "I need IELTS, PTE or better spoken English.", action: "Explore Test Preparation", to: "#test-preparation", bg: "bg-gradient-to-br from-[#EEEAFF] to-[#F7F5FF]", ink: "text-violet-700", ring: "hover:border-violet-500/40" },
];

const scrollTo = (e, id) => {
  const el = document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id);
};

const Pathways = () => (
  <section className="pt-8 sm:pt-10 pb-6" aria-labelledby="today-h">
    <div className="wrap">
      <div className="text-center max-w-2xl mx-auto">
        <h2 id="today-h" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy">Where Are You Today?</h2>
        <p className="mt-3 text-brand-ink">You don't need everything figured out. Choose the situation that sounds most like you.</p>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {CARDS.map(({ icon: Icon, title, text, action, to, bg, ink, ring }) => {
          const cls = `group flex flex-col rounded-2xl border border-white/60 p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all ${bg} ${ring}`;
          const inner = (<>
            <Icon className={`w-10 h-10 ${ink}`} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-extrabold leading-tight text-brand-navy">{title}</h3>
            <p className="mt-2 text-sm text-brand-ink flex-1">{text}</p>
            <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold ${ink}`}>{action}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </>);
          return to.startsWith("#")
            ? <a key={title} href={to} onClick={(e) => scrollTo(e, to)} className={cls}>{inner}</a>
            : <Link key={title} to={to} className={cls}>{inner}</Link>;
        })}
      </div>
    </div>
  </section>
);
export default Pathways;
