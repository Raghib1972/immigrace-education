import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ParentsSection = () => (
  <section className="py-6 sm:py-8" aria-labelledby="parents-h">
    <div className="wrap grid lg:grid-cols-[1.05fr_0.95fr] gap-5 items-stretch">
      <img src="/images/testimonials/testimonials-bg.jpg" alt="Students and families exploring education options" width="1536" height="1024" loading="lazy" className="w-full h-56 sm:h-64 lg:h-full object-cover rounded-3xl shadow-md" />
      <div className="rounded-3xl bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3] border border-orange-100 p-6 sm:p-8 flex flex-col justify-center">
        <span className="self-start rounded-full bg-[#FFE3D2] text-brand-orange text-xs font-bold tracking-wide px-3 py-1">FOR PARENTS</span>
        <h2 id="parents-h" className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">Your Child's Future Deserves More Than Guesswork.</h2>
        <p className="mt-3 text-brand-ink leading-relaxed">Should you prioritise the course, university, country or budget? Start with questions that help your family compare options without adding pressure.</p>
        <Link to="/free-study-abroad-counselling?intent=parent" className="mt-5 self-start inline-flex items-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors">Read the Parent's Guide<ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
export default ParentsSection;
