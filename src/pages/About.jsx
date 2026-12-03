import { Link } from "react-router-dom";
import { ArrowRight, Compass, GraduationCap, HeartHandshake, Layers, Lightbulb, MessagesSquare, Scale, ShieldCheck, Target, Users, Wallet, FileCheck, BookOpen, Globe2, Route, Telescope } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import heroImg from "../assets/career/Career Counselling.jpg";
import talkImg from "../assets/career/Why Career Counselling Matters.jpg";

// Publication gates from the client's approval checklist. Flip to true only after sign-off.
const FOUNDER_QUOTE_APPROVED = false;
const CREDENTIALS_VERIFIED = false;

const PROFILE = "/free-study-abroad-counselling?source=about";
const Cta = ({ to, children, v = "p", className = "" }) => {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"} ${className}`;
  return to.startsWith("#") ? <a href={to} className={cls}>{children}<ArrowRight className="w-4 h-4" /></a> : <Link to={to} className={cls}>{children}<ArrowRight className="w-4 h-4" /></Link>;
};
const Sec = ({ id, bg = "", label, children }) => <section id={id} className={`${bg} py-10 sm:py-14 scroll-mt-24`} aria-labelledby={label}><div className="wrap">{children}</div></section>;
const H = ({ eyebrow, h, id, light, children }) => (
  <div className="max-w-3xl">{eyebrow && <p className={`text-xs font-bold tracking-[0.18em] ${light ? "text-orange-300" : "text-brand-orange"}`}>{eyebrow}</p>}
    <h2 id={id} className={`mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight ${light ? "text-white" : "text-brand-navy"}`}>{h}</h2>{children}</div>
);
const P = ({ children, light }) => <p className={`mt-3 leading-relaxed ${light ? "text-white/85" : "text-brand-ink"}`}>{children}</p>;

const CONCERNS = [[Layers, "Too Many Pathways", "Which course or career direction makes sense?"], [MessagesSquare, "Conflicting Advice", "Whose opinion should students and parents trust?"], [Wallet, "Financial Uncertainty", "What can the family realistically afford?"], [Scale, "Unanswered Questions", "What should be understood before committing?"]];
const TIMELINE = ["English education and test preparation", "Education and student guidance", "Immigrace Education", "Our continuing vision: personalised, accessible, useful guidance"];
const APPROACH = [[Users, "We listen before recommending", "Your academic background, interests, aspirations, concerns and circumstances should shape the conversation."], [Scale, "We encourage informed comparisons", "A university ranking, destination trend or popular course should not be the only reason for choosing a pathway."], [Route, "We connect discovery with preparation", "Choosing a direction is only the beginning. Language skills, admission requirements, finances and preparation also matter."], [ShieldCheck, "We value realistic expectations", "We distinguish possibilities from guarantees and encourage students to verify important requirements before committing."], [Lightbulb, "We believe learning is personal", "Different learners need different explanations, support and preparation approaches."]];
const SERVICES = [[Compass, "Discover Your Direction", "Explore interests, strengths and career possibilities through Career Discovery.", "/career-discovery"], [BookOpen, "Find Your Course", "Use Course Finder to research qualifications and education pathways.", "/education"], [Globe2, "Explore Study Destinations", "Compare Australia, New Zealand, USA, Canada, UK and Germany.", "/study-abroad"], [GraduationCap, "Prepare Your Skills", "Explore IELTS, PTE, Spoken English and other relevant language preparation.", "/test-preparation"], [Wallet, "Plan Your Finances", "Understand scholarships, education loans and study-abroad costs.", "/scholarships"], [FileCheck, "Prepare Your Application", "Understand admission requirements, documents and application steps.", "/admissions/application-guidance"]];
const VALUES = [["Integrity", "Communicating responsibly and avoiding misleading promises."], ["Clarity", "Making complex education choices easier to understand."], ["Individuality", "Recognising that each learner has different needs and aspirations."], ["Continuous Learning", "Remaining curious, adaptable and open to improvement."], ["Respect", "Treating students and families as partners in the decision-making process."], ["Empowerment", "Helping people become more confident in making their own choices."]];
const ACTION = [[Users, "Student Awareness Workshops", "Helping students explore education and career questions through discussions and guidance activities."], [MessagesSquare, "Online Language Learning", "Providing structured language preparation and practice through live teaching and digital learning resources."], [Compass, "Career Exploration", "Supporting conversations about interests, possible career directions and educational pathways."], [HeartHandshake, "Individual Guidance", "Discussing study options, admission preparation and international education planning."]];
const FAQ = [
  { q: "Is Immigrace only a study-abroad consultancy?", a: "No. Immigrace combines education and career guidance, study-abroad exploration, language preparation and application-related learning resources." },
  { q: "Do I need to know my preferred country or course before contacting you?", a: "No. You can begin by exploring your interests, qualifications, goals and circumstances." },
  { q: "Does Immigrace offer online learning?", a: "Yes. Immigrace English Academy offers online English-language preparation and learning resources through its teaching programmes and digital platform." },
  { q: "Can parents participate in counselling discussions?", a: "Yes. We welcome constructive family involvement in important education decisions." },
  { q: "Does Immigrace guarantee admission, scholarships or visas?", a: "No. Admission decisions, scholarship awards and visa outcomes are determined by the relevant institutions and authorities." },
  { q: "How do I begin?", a: "You can explore our free guidance tools or request an initial personalised profile review." },
];

const About = () => (
  <>
    <Seo title="About Immigrace Education: Our Story, Philosophy & Founder" description="Discover Immigrace Education's story, founder and education-first approach to career guidance, study abroad, English preparation and informed education decisions." />

    {/* 02 Hero */}
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
      <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">ABOUT IMMIGRACE EDUCATION</p>
          <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Your Future Is Too Important to Be Someone Else's Decision.</h1>
          <P>Every student has a different story. Different strengths, different aspirations and different circumstances. So why should everyone follow the same path?</P>
          <P>At Immigrace Education, we believe meaningful guidance begins with understanding the individual, not simply recommending a course, university or destination.</P>
          <P>We're building a place where students and families can explore possibilities, understand their choices and move forward with greater clarity and confidence.</P>
          <p className="mt-4 text-sm font-bold text-brand-navy">Your Future. Your Path. Decide Before You Choose.</p>
          <div className="mt-6"><Cta to="#philosophy">Discover Our Approach</Cta></div></div>
        <img src={heroImg} alt="A counsellor talking with students about their education options" className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
      </div></div></section>

    {/* 03 Problem */}
    <Sec label="prob"><H h="So Many Options. So Much Advice. But Where Is the Clarity?" id="prob" />
      <div className="max-w-3xl"><P>Today, students have access to more education opportunities than ever before. Thousands of courses, universities, emerging careers and international destinations are just a few clicks away. Yet having more information doesn't always make a decision easier.</P>
        <P>A student may choose a course because friends are choosing it. A family may prefer a country because someone they know has settled there. A university may appear attractive because of its ranking, even when its programme, cost or learning environment isn't the right fit.</P>
        <P>These decisions can influence years of study, substantial family investment and future career opportunities. We believe students deserve more than a recommendation. They deserve to understand the reasoning behind it.</P></div>
      <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{CONCERNS.map(([Icon, t, d], i) => <div key={t} className={`rounded-2xl p-5 ${["bg-[#FFF1E8]", "bg-[#E8F0FF]", "bg-[#E6F7EE]", "bg-[#EEEAFF]"][i]}`}><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-ink">{d}</p></div>)}</div></Sec>

    {/* 04 Story */}
    <Sec bg="bg-brand-sky/40" label="story"><H h="Immigrace Began With a Belief: Learning Should Open Doors, Not Just Help People Pass Exams." id="story" />
      <div className="max-w-3xl"><P>Immigrace's journey began with English-language education and test preparation. Through Immigrace English Academy, our focus has included helping learners prepare for international English proficiency tests and develop stronger communication skills.</P>
        <P>But our view of education has always extended beyond examination scores. A language test can help someone meet an admission requirement. Genuine language proficiency can help them participate in a classroom, express their ideas, build relationships and navigate professional opportunities.</P>
        <P>As our work in education, training and student guidance evolved, so did our understanding of what students needed. Many learners weren't simply looking for IELTS or PTE preparation. They were trying to answer bigger questions: What should I study? Which career should I pursue? Is studying abroad the right decision? Which university fits my goals? How can my family plan for the cost?</P>
        <P>Immigrace Education represents that broader vision. We aim to connect career exploration, course discovery, international education guidance, language preparation and application planning into a more thoughtful, connected learning journey.</P></div>
      <ol className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{TIMELINE.map((t, i) => <li key={t} className="rounded-xl bg-white border border-slate-100 p-4"><span className="w-7 h-7 rounded-full bg-brand-orange text-white text-sm font-extrabold grid place-items-center">{i + 1}</span><p className="mt-2 text-sm font-bold text-brand-navy">{t}</p></li>)}</ol></Sec>

    {/* 05 Philosophy */}
    <section id="philosophy" className="bg-brand-navy text-white py-14 sm:py-16 scroll-mt-24 relative overflow-hidden" aria-labelledby="phil">
      <Compass className="absolute -right-10 -top-10 w-64 h-64 text-white/5" aria-hidden="true" />
      <div className="relative wrap"><H light eyebrow="THE IMMIGRACE PHILOSOPHY" h="Decide Before You Choose." id="phil" />
        <div className="max-w-3xl"><P light>We believe the quality of an education decision depends on how well someone understands their choices.</P>
          <P light>Before choosing a career, explore your interests and abilities. Before choosing a university, understand the programme and its requirements. Before choosing a country, consider the costs, opportunities and practical realities.</P>
          <P light>And before making a commitment, ask questions, even the uncomfortable ones.</P>
          <p className="mt-5 text-xl font-bold text-orange-300">Because the right guidance doesn't make decisions for you. It helps you make better decisions for yourself.</p></div></div></section>

    {/* 06 Founder */}
    <Sec label="founder"><div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-8 items-start">
      <div className="rounded-3xl bg-gradient-to-br from-brand-navy to-[#1B3C86] text-white p-7 text-center lg:sticky lg:top-28">
        <div className="mx-auto w-28 h-28 rounded-full bg-white/10 border-2 border-white/30 grid place-items-center text-4xl font-extrabold" aria-hidden="true">MPK</div>
        <h3 className="mt-4 text-xl font-extrabold">Mohammad Parvez Khan</h3>
        <p className="text-sm text-white/80">Founder, Immigrace Education</p>
        <p className="mt-1 text-xs text-white/70">Education Coach • Trainer • Student Guidance Professional</p>
        <div className="mt-5 text-left text-sm text-white/85 space-y-2 border-t border-white/15 pt-4">
          {CREDENTIALS_VERIFIED
            ? <><p>Bachelor's degree in English; Diploma in Software Engineering; ITIL 4; PRINCE2; Six Sigma Green Belt.</p><p className="text-xs text-white/60">These are professional credentials, not accredited counselling qualifications.</p></>
            : <p>Experience across operations, training, business development and technology-enabled education.</p>}
        </div></div>
      <div><H eyebrow="THE PERSON BEHIND THE PHILOSOPHY" h="Meet Mohammad Parvez Khan" id="founder" /><p className="mt-1 font-semibold text-brand-blue">A Journey Through Learning, Training and Helping People Grow</p>
        <P>My professional journey has taken me through operations, training, business development, technology-enabled services and education. Across these experiences, one aspect of my work has remained especially meaningful: helping people learn, develop confidence and become more capable.</P>
        <P>I've spent years exploring personal development, coaching and the ways people learn and grow. That interest has influenced how I think about education.</P>
        <P>I don't believe every learner should be taught in the same way, or that every student should be encouraged to follow the same career or academic pathway. People bring different experiences, abilities, challenges and aspirations. Effective guidance should begin by recognising those differences.</P>
        <P>When I started Immigrace English Academy, I wanted language education to be about more than techniques for passing an examination. I wanted learners to develop practical skills that would remain valuable beyond the test.</P>
        <P>Over time, that thinking grew into a wider vision for Immigrace Education. I wanted to create a platform where students could explore their strengths, understand career possibilities, compare education pathways and receive guidance before making important decisions.</P>
        <P>For me, education isn't simply about reaching a destination. It's about becoming better prepared for the opportunities and responsibilities that come with it.</P>
        {FOUNDER_QUOTE_APPROVED && <blockquote className="mt-6 border-l-4 border-brand-orange pl-4 text-lg font-semibold text-brand-navy">"I don't want students to choose a path simply because someone recommended it. I want them to understand why they're choosing it, what it could mean for their future, and whether it genuinely aligns with who they are and what they want to become."</blockquote>}
      </div></div></Sec>

    {/* 07 Mission & vision */}
    <Sec bg="bg-brand-sky/40" label="mv"><h2 id="mv" className="sr-only">Mission and vision</h2>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><Target className="w-9 h-9 text-brand-orange" /><h3 className="mt-3 text-xl font-extrabold text-brand-navy">Our Mission</h3><P>To help students and learners make informed education and career decisions through personalised guidance, accessible learning resources, practical preparation and honest conversations.</P></div>
        <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><Telescope className="w-9 h-9 text-brand-blue" /><h3 className="mt-3 text-xl font-extrabold text-brand-navy">Our Vision</h3><P>To build a trusted education and career-guidance platform where individuals can discover their potential, explore meaningful opportunities and confidently shape their own futures.</P></div>
      </div></Sec>

    {/* 08 Approach */}
    <Sec label="approach"><div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start"><div>
      <H h="We Start With the Student. Not the Destination." id="approach"><P>The most useful question isn't always "Which university should I apply to?" Sometimes it's "What do I really want to achieve, and which pathway could help me get there?"</P></H>
      <ul className="mt-6 space-y-3">{APPROACH.map(([Icon, t, d]) => <li key={t} className="flex gap-3 rounded-2xl bg-white border border-slate-100 shadow-sm p-4"><Icon className="w-7 h-7 text-brand-blue shrink-0" /><div><b className="text-brand-navy">{t}</b><p className="text-sm text-brand-ink mt-0.5">{d}</p></div></li>)}</ul></div>
      <img src={talkImg} alt="A counsellor listening to a student" loading="lazy" className="w-full h-72 lg:h-[28rem] object-cover rounded-3xl shadow-md" /></div></Sec>

    {/* 09 Services */}
    <Sec bg="bg-brand-sky/40" label="path"><H h="From Exploring Possibilities to Taking the Next Step." id="path"><P>Education decisions rarely happen in isolation. Your career interests influence your course choices. Your course choices affect your university options. Your destination and budget influence your preparation and application plans. Immigrace brings these decisions into one connected journey.</P></H>
      <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SERVICES.map(([Icon, t, d, to]) => <Link key={t} to={to} className="group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md p-5 transition-shadow"><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-ink">{d}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">Explore<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
      <div className="mt-7"><Cta to="/study-abroad">Explore Your Education Pathway</Cta></div></Sec>

    {/* 10 Commitment */}
    <Sec label="commit"><div className="grid lg:grid-cols-2 gap-8 items-center"><div>
      <H h="Education Decisions Deserve Time, Clarity and Honest Conversations." id="commit"><P>We recognise that education decisions often involve more than the student alone. Parents and families may be investing significant savings, making sacrifices or supporting plans that will shape the next several years. We want those conversations to be informed and constructive.</P></H>
      <p className="mt-4 font-bold text-brand-navy">Our commitment is to help students and families:</p>
      <ul className="mt-2 space-y-1.5 text-brand-ink list-disc pl-5">{["understand available options and limitations", "ask meaningful questions about academic fit, affordability and preparation", "consider different pathways rather than relying only on popular choices", "recognise where further research or specialist advice is needed", "make decisions without unnecessary pressure"].map((x) => <li key={x}>{x}</li>)}</ul>
      <P>Your aspirations matter. Your family's circumstances matter. And understanding both should be part of the conversation.</P></div>
      <img src="/images/testimonials/testimonials-bg.jpg" alt="Students and families discussing education options" loading="lazy" className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-md" /></div></Sec>

    {/* 11 Beyond exams */}
    <Sec bg="bg-brand-sky/40" label="skills"><H h="A Test Score Can Open a Door. Real Skills Help You Walk Through It." id="skills" />
      <div className="max-w-3xl"><P>Our English-language education philosophy is based on a simple distinction: examination preparation and language development are related, but they aren't identical.</P>
        <P>A student may need a particular IELTS or PTE score for admission. But communicating confidently in an international classroom, participating in discussions, expressing ideas and working with others requires practical language ability.</P>
        <P>That's why we value understanding, practice, feedback and individual progress, not simply memorising examination shortcuts. This philosophy also shapes our wider education guidance: preparation should help people become more capable, not merely complete an application requirement.</P></div>
      <div className="mt-6 flex flex-wrap gap-3"><Cta to="/test-preparation">Explore Immigrace English Academy</Cta><Cta to="/test-preparation/ielts" v="o">IELTS</Cta><Cta to="/test-preparation/pte" v="o">PTE</Cta><Cta to="/test-preparation/spoken-english" v="o">Spoken English</Cta></div></Sec>

    {/* 12 Values */}
    <Sec label="values"><H h="Our Values" id="values" /><div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{VALUES.map(([t, d], i) => <div key={t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><span className="text-xs font-extrabold text-brand-orange">0{i + 1}</span><h3 className="mt-1 text-lg font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-ink">{d}</p></div>)}</div></Sec>

    {/* 13 Work in action */}
    <Sec bg="bg-brand-sky/40" label="action"><H h="Real Conversations. Real Learning. Meaningful Guidance." id="action"><P>Our approach is reflected in the educational activities and learning experiences we develop, from English coaching and online resources to student workshops and career-guidance discussions.</P></H>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">{ACTION.map(([Icon, t, d]) => <div key={t} className="flex gap-4 rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><Icon className="w-8 h-8 text-brand-blue shrink-0" /><div><h3 className="font-extrabold text-brand-navy">{t}</h3><p className="text-sm text-brand-ink mt-1">{d}</p></div></div>)}</div></Sec>

    {/* 14 FAQ */}
    <Sec label="faq"><H h="Frequently asked questions" id="faq" /><div className="mt-5 max-w-3xl"><Accordion items={FAQ} /></div></Sec>

    {/* 15 Final CTA */}
    <section className="bg-brand-navy text-white" aria-labelledby="fin"><div className="wrap py-14 grid md:grid-cols-[1.3fr_auto] gap-6 items-center">
      <div><p className="text-xs font-bold tracking-[0.18em] text-orange-300">YOUR FUTURE. YOUR PATH.</p><h2 id="fin" className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">Your Next Chapter Begins With Understanding Your Choices.</h2><P light>Whether you're exploring careers, considering international education or preparing for your next academic step, Immigrace is here to help you ask better questions and discover meaningful possibilities.</P><p className="mt-2 text-sm text-white/70">Explore first. Ask questions. Decide with confidence.</p></div>
      <Link to={PROFILE} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg">Get My Free Personalised Profile Review<ArrowRight className="w-4 h-4" /></Link></div></section>
    <StickyCta to={PROFILE} label="Get My Free Profile Review" />
  </>
);
export default About;
