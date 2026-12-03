import { Link } from "react-router-dom";
import Btn from "../common/Button";
import { BLOCK_IMAGES, DESTINATIONS, PARENT_GUIDE } from "../../data/homeContent";

const Eyebrow = ({ children }) => (
  <span className="inline-block rounded-full bg-white/80 ring-1 ring-black/5 px-3 py-1 text-xs font-bold tracking-wider text-brand-navy">{children}</span>
);

export const CareerBlock = () => (
  <section className="section" aria-labelledby="career-h">
    <div className="wrap grid md:grid-cols-2 items-center gap-8 lg:gap-14">
      <img src={BLOCK_IMAGES.career} alt="" width="900" height="600" loading="lazy" className="w-full aspect-[3/2] object-cover rounded-3xl shadow-lg" />
      <div>
        <span className="inline-block rounded-full bg-brand-sky px-3 py-1 text-xs font-bold tracking-wider text-brand-navy">CAREER DISCOVERY</span>
        <h2 id="career-h" className="mt-4 t-h1 font-extrabold text-brand-navy tracking-tight">Good Marks Don’t Tell the Whole Story.</h2>
        <p className="mt-4 text-brand-ink/85 max-w-xl">A student can score well in science and still enjoy design, business or working with people. Explore your interests before choosing what to study.</p>
        <div className="mt-6"><Btn to="/career" variant="navy" size="lg" arrow>Explore Career Discovery</Btn></div>
      </div>
    </div>
  </section>
);

export const ParentsBlock = () => (
  <section className="pb-10 sm:pb-14" aria-labelledby="parents-h">
    <div className="wrap">
      <div className="grid md:grid-cols-[1fr_1.1fr] items-center gap-6 lg:gap-12 rounded-3xl bg-brand-peach p-5 sm:p-8 lg:p-10">
        <img src={BLOCK_IMAGES.parents} alt="" width="900" height="600" loading="lazy" className="w-full aspect-[3/2] object-cover rounded-2xl shadow-md" />
        <div>
          <Eyebrow>FOR PARENTS</Eyebrow>
          <h2 id="parents-h" className="mt-4 t-h1 font-extrabold text-brand-navy tracking-tight">Your Child’s Future Deserves More Than Guesswork.</h2>
          <p className="mt-4 text-brand-ink/85 max-w-xl">Should you prioritise the course, university, country or budget? Start with questions that help your family compare options without adding pressure.</p>
          <div className="mt-6">
            <Btn to={PARENT_GUIDE.to} variant="cta" size="lg" arrow>{PARENT_GUIDE.live ? PARENT_GUIDE.label : PARENT_GUIDE.fallbackLabel}</Btn>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const StudyAbroadBlock = () => (
  <section className="pb-10 sm:pb-14" aria-labelledby="abroad-h">
    <div className="wrap">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-bold tracking-wider text-brand-navy">STUDY ABROAD</span>
        <h2 id="abroad-h" className="mt-4 t-h1 font-extrabold text-brand-navy tracking-tight">A Good Study Plan Starts Before You Choose a University.</h2>
        <p className="mt-3 text-brand-muted">Look beyond tuition fees. Compare entry requirements, living costs and the courses that fit your goals.</p>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {DESTINATIONS.map((d) => (
          <li key={d.name}>
            <Link to={d.to} className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
              <img src={d.img} alt="" width="400" height="200" loading="lazy" className="w-full h-24 sm:h-28 object-cover" />
              <span className="block px-3 py-3 text-center text-sm font-bold text-brand-navy group-hover:text-brand-orange-text">{d.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-7 text-center"><Btn to="/study-abroad" variant="navy" size="lg" arrow>Explore Study Options</Btn></div>
    </div>
  </section>
);

export const FounderBlock = () => (
  <section className="py-10 sm:py-14 bg-brand-pale" aria-labelledby="why-h">
    <div className="wrap max-w-3xl text-center">
      <p className="text-xs font-bold tracking-widest text-brand-orange-text">WHY WE BUILT IMMIGRACE</p>
      <h2 id="why-h" className="mt-3 t-h1 font-extrabold text-brand-navy tracking-tight">Education Decisions Deserve Time, Clarity and Honest Conversations.</h2>
      <p className="mt-4 text-brand-ink/85">Immigrace is built around a simple belief: students and parents should understand their options before committing to an important education decision. We want families to feel comfortable asking questions, comparing possibilities and choosing a path that makes sense for them.</p>
      <Link to="/about" className="mt-5 inline-block text-sm font-bold text-brand-orange-text hover:underline">Learn About Immigrace →</Link>
    </div>
  </section>
);
