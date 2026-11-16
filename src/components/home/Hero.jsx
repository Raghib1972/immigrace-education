import { useEffect, useState } from "react";
import { Lightbulb, GraduationCap, Globe2, Plane, BarChart3 } from "lucide-react";
import Btn from "../common/Button";
import studyAbroadImg from "../../assets/hero/StudyAbroad.jpg";
import globalImg from "../../assets/hero/Global.jpg";
import testPrepImg from "../../assets/hero/testprepation.jpg";
import careerImg from "../../assets/hero/Career-Counseling.jpg";

// Drop a student photo (transparent PNG/WebP) at src/assets/hero/student.* and it appears automatically.
const found = import.meta.glob("../../assets/hero/student.{png,webp,jpg}", { eager: true, import: "default" });
const studentImg = Object.values(found)[0];

// Hero photo slides (used when no transparent student photo is dropped in src/assets/hero/).
const SLIDES = [
  { src: studyAbroadImg, label: "Study abroad" },
  { src: globalImg, label: "World-class universities" },
  { src: careerImg, label: "Career guidance" },
  { src: testPrepImg, label: "Test preparation" },
];

const HeroSlides = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="absolute inset-x-3 sm:inset-x-14 inset-y-4 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl bg-brand-sky">
      {SLIDES.map((s, n) => (
        <img key={s.label} src={s.src} alt="" loading={n === 0 ? "eager" : "lazy"}
             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/70 to-transparent pt-10 pb-3 px-4 flex items-center justify-between">
        <span className="text-xs sm:text-sm font-semibold text-white">{SLIDES[i].label}</span>
        <span className="flex gap-1.5">{SLIDES.map((s, n) => <span key={s.label} className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />)}</span>
      </div>
    </div>
  );
};

const Note = ({ children, className = "", rotate = 0 }) => (
  <span style={{ "--r": `${rotate}deg`, transform: `rotate(${rotate}deg)` }}
        className={`bob absolute font-hand t-lead-lg text-brand-navy leading-tight rounded-lg bg-white/85 px-2 py-0.5 shadow-sm ${className}`}>
    {children}
  </span>
);

const Hero = () => (
  <section className="hero-wash">
    <div className="wrap grid lg:grid-cols-[1.05fr_1fr] items-center gap-8 pt-10 pb-12 sm:pt-14 lg:pb-16">
      <div>
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-brand-navy/80">CLARITY TODAY. A BRIGHTER TOMORROW.</p>
        <h1 className="mt-3 t-display font-extrabold text-brand-navy tracking-tight leading-[1.05]">
          <span className="shine-text">Not sure</span> what comes next?
        </h1>
        <p className="mt-4 t-lead-lg text-brand-ink max-w-xl leading-snug">
          We help you discover the career, education and global opportunities that fit you.
        </p>
        <p className="mt-4 font-hand t-lead-lg text-brand-muted">
          Start with clarity. Build your path. Go wherever it takes you.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <Btn to="/career" variant="navy" size="lg" arrow>Discover My Path</Btn>
          <Btn to="/education" variant="outline" size="lg" arrow>I Know What I Want</Btn>
        </div>
      </div>

      {/* Visual */}
      <div className="relative h-[300px] sm:h-[380px] lg:h-[420px]" aria-hidden="true">
        {studentImg ? (
          <img src={studentImg} alt="" className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full object-contain" />
        ) : (
          <HeroSlides />
        )}
        <Note className="top-2 left-0" rotate={-6}>What are<br />my strengths?</Note>
        <Note className="top-0 right-0 text-right" rotate={5}>Which country<br />is right for me?</Note>
        <Note className="top-[42%] -left-1 sm:left-0" rotate={-4}>What should<br />I study?</Note>
        <Note className="top-[30%] right-0 text-right" rotate={4}>What career<br />opportunities<br />can I explore?</Note>
        <div className="absolute bottom-1 left-0 sm:left-auto sm:right-2 max-w-[200px] rotate-3 bg-amber-100 shadow-md px-4 py-3 font-hand text-base sm:text-lg text-brand-navy leading-snug rounded-sm">
          Going abroad isn't always the answer. Finding the right path is.
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
