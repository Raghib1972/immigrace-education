import { Link } from "react-router-dom";
import { Compass, FileText, Plane, Target, ArrowRight } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { PATHWAYS } from "../../data/homeData";
import careerImg from "../../assets/services/career.jpg";
import courseImg from "../../assets/hero/Career-Counseling.jpg";
import abroadImg from "../../assets/services/study-abroad.jpg";
import prepareImg from "../../assets/services/test-preparation.jpg";

const IMG = { discover: careerImg, course: courseImg, abroad: abroadImg, prepare: prepareImg };

const ICONS = { Compass, FileText, Plane, Target };
const TINT = { sky: "bg-brand-sky", peach: "bg-brand-peach", mint: "bg-brand-mint", lilac: "bg-brand-lilac" };
const ICON_BG = { sky: "bg-blue-100", peach: "bg-orange-100", mint: "bg-emerald-100", lilac: "bg-violet-100" };

const Pathways = () => (
  <section className="section" aria-labelledby="pathways-h">
    <div className="wrap">
      <SectionHeader title="Four Pathways. One Platform." subtitle="Tell us where you are in your journey and we'll guide you from there." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {PATHWAYS.map((p) => {
          const Icon = ICONS[p.icon];
          return (
            <article key={p.id} className={`flex flex-col rounded-2xl p-5 sm:p-6 ${TINT[p.tint]}`}>
              <img src={IMG[p.id]} alt="" loading="lazy" className="w-full h-32 object-cover rounded-xl mb-4" />
              <div className="flex items-center justify-between">
                <span className={`w-12 h-12 rounded-full grid place-items-center ${ICON_BG[p.tint]} ${p.accent}`}><Icon className="w-6 h-6" /></span>
                <span className={`text-lg font-bold ${p.accent}`}>{p.n}</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-brand-navy leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-brand-muted flex-1">{p.text}</p>
              <Link to={p.to} className={`mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-white border ${p.border} ${p.accent} px-4 py-2.5 text-sm font-semibold hover:shadow-md transition-shadow`}>
                {p.cta}<ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
export default Pathways;
