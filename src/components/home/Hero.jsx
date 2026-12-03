import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import studyImg from "../../assets/hero/StudyAbroad.jpg";
import testImg from "../../assets/hero/testprepation.jpg";
import careerImg from "../../assets/hero/Career-Counseling.jpg";
import familyImg from "../../assets/career/Career Counselling.jpg";

// Four slides. Career Discovery is the default (slide 1). Copy from Homepage V8.1.
const SLIDES = [
  { tab: "Career Discovery", eyebrow: "CAREER DISCOVERY", img: "/images/home/hero-career.jpg", pos: "object-[50%_30%]",
    title: ["Not Sure What to Study or Which Career to ", "Choose?"],
    body: "Decide your direction first. Then explore the course, the country and the next step with greater clarity.",
    cta: "Explore My Options", to: "/career-discovery", micro: "Free to start. No pressure to enrol.",
    second: { label: "Talk to a Counsellor", to: "/free-study-abroad-counselling" } },
  { tab: "For Parents", eyebrow: "FOR PARENTS", img: "/images/home/parents-family.jpg", pos: "object-center",
    title: ["Your Child Has Big Dreams. How Do You Know Which ", "Path Is Right?"],
    body: "Understand the options, costs and questions worth discussing before making an important education decision.",
    cta: "Read the Parent's Guide", to: "/free-study-abroad-counselling?intent=parent", micro: "Practical guidance for families." },
  { tab: "Study Abroad", eyebrow: "STUDY ABROAD", img: studyImg, pos: "object-[50%_25%]",
    title: ["Thinking About Studying Abroad? Compare the ", "Real Costs"," Before You Choose."],
    body: "Look beyond university brochures. Explore courses, eligibility, living expenses and what fits your goals.",
    cta: "Explore Study Options", to: "/study-abroad", micro: "Compare options before committing." },
  { tab: "Test Preparation", eyebrow: "TEST PREPARATION", img: testImg, pos: "object-center",
    title: ["Preparing Hard for IELTS or PTE, but Not Sure ", "What to Improve Next?"],
    body: "Build your preparation around realistic practice, feedback and guided online learning. Try the experience before enrolling.",
    cta: "Start Your 5-Day Free Trial", to: "/free-trial", micro: "Includes learning portal access and live classes." },
];

// Titles alternate plain / highlighted parts (odd index = orange with underline).
const Title = ({ parts }) => (
  <h1 className="text-[1.7rem] sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.15] tracking-tight text-brand-navy">
    {parts.map((p, i) => i % 2
      ? <span key={i} className="text-brand-orange underline decoration-brand-orange decoration-[3px] underline-offset-[6px]">{p}</span>
      : <span key={i}>{p}</span>)}
  </h1>
);

const Hero = () => {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + SLIDES.length) % SLIDES.length);
  const s = SLIDES[i];
  const onKey = (e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); };

  return (
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white pt-4 sm:pt-6 pb-5" aria-roledescription="carousel" aria-label="Immigrace highlights" onKeyDown={onKey}>
      <div className="wrap">
        <div className="relative rounded-[1.75rem] sm:rounded-[2.25rem] bg-white border border-white shadow-[0_20px_50px_-20px_rgba(35,71,208,.35)] overflow-hidden">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] min-h-[360px]">
            {/* Image (top on mobile, right on desktop) */}
            <div className="relative order-first lg:order-last h-52 sm:h-64 lg:h-auto">
              {SLIDES.map((sl, n) => (
                <img key={sl.tab} src={sl.img} alt="" loading={n === 0 ? "eager" : "lazy"} fetchpriority={n === 0 ? "high" : undefined}
                     className={`absolute inset-0 w-full h-full object-cover ${sl.pos} transition-opacity duration-500 ${n === i ? "opacity-100" : "opacity-0"}`} />
              ))}
              <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-white via-white/50 to-transparent w-1/3" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 h-16 lg:hidden bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
            </div>
            {/* Copy */}
            <div className="relative px-6 sm:px-12 lg:pl-14 lg:pr-4 pt-6 pb-12 lg:py-10 flex flex-col justify-center" aria-live="polite">
              <span className="self-start rounded-full bg-[#E4E9FB] text-brand-navy text-[11px] sm:text-xs font-bold tracking-wide px-3.5 py-1.5">{s.eyebrow}</span>
              <div className="mt-4"><Title parts={s.title} /></div>
              <p className="mt-4 max-w-lg text-[15px] sm:text-base text-brand-ink leading-relaxed">{s.body}</p>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link to={s.to} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors">{s.cta}<ArrowRight className="w-4 h-4" /></Link>
                {s.second && <Link to={s.second.to} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-navy/80 text-brand-navy font-bold px-5 py-3 hover:bg-brand-sky transition-colors"><MessageCircle className="w-4 h-4" />{s.second.label}</Link>}
              </div>
              <p className="mt-3 text-xs sm:text-sm text-brand-muted">{s.micro}</p>
            </div>
          </div>
          {/* Controls */}
          <button onClick={() => go(i - 1)} aria-label="Previous slide" className="absolute left-2 sm:left-3 top-[104px] sm:top-[128px] lg:top-1/2 lg:-translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg grid place-items-center text-brand-navy hover:bg-brand-sky z-10"><ChevronLeft className="w-5 h-5" /></button>
          <button onClick={() => go(i + 1)} aria-label="Next slide" className="absolute right-2 sm:right-3 top-[104px] sm:top-[128px] lg:top-1/2 lg:-translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg grid place-items-center text-brand-navy hover:bg-brand-sky z-10"><ChevronRight className="w-5 h-5" /></button>
          <div className="absolute bottom-3 left-1/2 lg:left-[55%] -translate-x-1/2 flex gap-2 z-10" role="tablist" aria-label="Choose slide">
            {SLIDES.map((sl, n) => (
              <button key={sl.tab} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}: ${sl.tab}`} onClick={() => setI(n)}
                      className={`w-3 h-3 rounded-full border-2 transition-colors ${n === i ? "bg-brand-orange border-brand-orange" : "bg-white border-slate-300"}`} />
            ))}
          </div>
        </div>
        {/* Pills */}
        <div className="mt-4 flex justify-center">
          <div className="max-w-full overflow-x-auto rounded-full bg-white border border-slate-100 shadow-md px-2 py-1.5 flex gap-1" role="group" aria-label="Jump to slide">
            {SLIDES.map((sl, n) => (
              <button key={sl.tab} onClick={() => setI(n)} aria-pressed={n === i}
                      className={`shrink-0 flex items-center gap-2 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold transition-colors ${n === i ? "bg-[#FFF4EC] text-brand-orange" : "text-brand-navy hover:bg-brand-sky"}`}>
                <span className={`w-6 h-6 rounded-full grid place-items-center text-xs text-white ${n === i ? "bg-brand-orange" : "bg-[#9AA8DA]"}`}>{n + 1}</span>
                <span className={n === i ? "underline decoration-2 underline-offset-4" : ""}>{sl.tab}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
