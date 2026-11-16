import { Check, Eye, Heart, Target } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import SectionHeader from "../components/common/SectionHeader";
import { JOURNEY } from "../data/homeData";

const DIFF = ["Career-first counselling approach", "Ethical and transparent guidance", "No false promises or guarantees", "Student and parent trust focused", "Global education awareness"];
const VALUES = [
  { img: "/images/about/philosophy.jpg", icon: Eye, title: "Our philosophy", text: "Choosing a career or study destination is one of the most important decisions in a student's life. It should be made with clarity, awareness and honesty, not pressure or misinformation.", tint: "bg-brand-sky" },
  { img: "/images/about/mission.jpg", icon: Target, title: "Our mission", text: "To empower students with accurate career guidance, global education awareness and ethical counselling so they can make confident, informed decisions about their future.", tint: "bg-brand-lilac" },
  { img: "/images/study-abroad/why-study-abroad.jpg", icon: Heart, title: "Our promise", text: "We guide you, we don't push. Your goals come first, and we'll tell you when another path may suit you better.", tint: "bg-brand-peach" },
];

const About = () => (
  <>
    <Seo title="About Us" description="Immigrace is a guidance-first education consultancy offering ethical, transparent, student-centric career counselling and study abroad support." />
    <section className="hero-wash"><div className="wrap pt-5 pb-12">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
      <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-brand-navy/80">CLARITY TODAY. A BRIGHTER TOMORROW.</p>
          <h1 className="mt-2 t-h1 font-extrabold text-brand-navy tracking-tight">About Immigrace</h1>
          <p className="mt-4 text-xl text-brand-ink">A guidance-first education consultancy committed to ethical, transparent and student-centric career counselling.</p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white" data-no-reveal>
          <img src="/images/about/about-hero.jpg" alt="Books, a globe and travel items on a light desk" width="460" height="260" className="w-full h-auto" />
        </div>
      </div>
    </div></section>

    <section className="section"><div className="wrap grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Who we are</h2>
        <p className="mt-4 text-brand-ink leading-relaxed">Immigrace is an education and career guidance organisation that helps students and parents make informed decisions about careers, higher education and global study opportunities.</p>
        <p className="mt-4 text-brand-ink leading-relaxed">We don't believe in selling admissions. We begin by understanding a student's strengths, interests and long-term goals, and only then discuss career paths and countries.</p>
      </div>
      <div className="rounded-2xl bg-brand-mint/70 p-6 sm:p-8">
        <h3 className="text-xl font-extrabold text-brand-navy">What makes us different</h3>
        <ul className="mt-4 space-y-3">{DIFF.map((d) => <li key={d} className="flex gap-3 text-brand-ink"><Check className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />{d}</li>)}</ul>
      </div>
    </div></section>

    <section className="pb-12"><div className="wrap grid md:grid-cols-3 gap-5">
      {VALUES.map(({ img, icon: Icon, title, text, tint }) => <div key={title} className={`rounded-2xl overflow-hidden ${tint}`}><img src={img} alt="" loading="lazy" className="w-full h-28 object-cover" /><div className="p-6"><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 text-xl font-extrabold text-brand-navy">{title}</h3><p className="mt-2 text-sm text-brand-ink leading-relaxed">{text}</p></div></div>)}
    </div></section>

    <section className="bg-brand-sky/50"><div className="wrap section">
      <SectionHeader title="How we work with you" subtitle="From self-discovery to global opportunities, we're with you at every step." />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{JOURNEY.map((s, i) => <li key={s.title} className="rounded-2xl bg-white p-5 shadow-sm"><span className="w-8 h-8 rounded-full bg-brand-navy text-white text-sm font-bold grid place-items-center">{i + 1}</span><h3 className="mt-3 font-extrabold text-brand-navy">{s.title}</h3><p className="mt-1 text-sm text-brand-muted">{s.text}</p></li>)}</ol>
    </div></section>

    <section className="bg-brand-peach/70"><div className="wrap py-12 flex flex-col md:flex-row items-center justify-between gap-5">
      <img src="/images/about/cta-career-guidance.jpg" alt="A person standing at a fork with two paths" width="960" height="560" loading="lazy" className="w-full md:w-60 h-36 object-cover rounded-2xl shadow-md" />
      <div className="flex-1"><h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Need career guidance?</h2><p className="mt-2 text-brand-ink">Speak to our counsellors and take the first step toward a well-informed future.</p></div>
      <Btn to="/career/counselling" variant="navy" size="lg" arrow>Book a Free Consultation</Btn>
    </div></section>
  </>
);
export default About;
