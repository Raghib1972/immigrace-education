import { Lightbulb, GraduationCap, Globe2, Plane, BarChart3 } from "lucide-react";
import Btn from "../common/Button";

// Drop a student photo (transparent PNG/WebP) at src/assets/hero/student.* and it appears automatically.
const found = import.meta.glob("../../assets/hero/student.{png,webp,jpg}", { eager: true, import: "default" });
const studentImg = Object.values(found)[0];

const Note = ({ children, className = "", rotate = 0 }) => (
  <span style={{ "--r": `${rotate}deg`, transform: `rotate(${rotate}deg)` }}
        className={`bob absolute font-hand t-lead-lg text-brand-navy leading-tight ${className}`}>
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
          <div className="absolute inset-x-3 sm:inset-x-14 inset-y-4 rounded-[2rem] bg-gradient-to-br from-brand-sky via-white to-brand-lilac border border-white shadow-inner grid place-items-center overflow-hidden">
            <div className="absolute w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] rounded-full border border-dashed border-brand-blue/30" />
            <div className="absolute w-[150px] h-[150px] sm:w-[190px] sm:h-[190px] rounded-full border border-brand-blue/20" />
            <div className="orbit absolute w-[230px] h-[230px] sm:w-[300px] sm:h-[300px]">
              {[[GraduationCap, "top-0 left-1/2", "text-brand-navy"], [Plane, "top-1/2 right-0", "text-brand-orange"], [BarChart3, "bottom-0 left-1/2", "text-brand-green"], [Lightbulb, "top-1/2 left-0", "text-amber-500"]].map(([Icon, pos, col], i) => (
                <span key={i} className={`absolute ${pos} -translate-x-1/2 -translate-y-1/2`}>
                  <span className="orbit-rev block w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg grid place-items-center"><Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${col}`} /></span>
                </span>
              ))}
            </div>
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy shadow-xl grid place-items-center">
              <span className="pulse-ring absolute inset-0 rounded-full border-2 border-brand-blue/50" />
              <Globe2 className="w-11 h-11 sm:w-14 sm:h-14 text-white" strokeWidth={1.4} />
            </div>
          </div>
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
