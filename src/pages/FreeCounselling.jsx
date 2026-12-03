import { useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Compass, FileCheck2, GraduationCap, HeartHandshake, Landmark, Layers, Map, Scale, Search, Wallet } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import { submitLead } from "../utils/submitLead";
import heroImg from "../assets/career/Career Counselling.jpg";

const HELP = ["Study abroad and university selection", "Career and course guidance", "Admissions and applications", "Scholarships and financing", "IELTS, PTE or language preparation", "I'm not sure where to begin"];
const DEST = ["Not decided yet", "Australia", "New Zealand", "USA", "Canada", "United Kingdom", "Germany", "Multiple destinations"];
const QUAL = ["Bachelor's", "Master's", "PhD / Research", "Diploma / Certificate", "Not sure yet"];
const INTAKE = ["Not decided yet", "Within 6 months", "Within 6-12 months", "More than a year away"];
const LANG = ["IELTS Academic", "IELTS General", "PTE Academic", "PTE Core", "Spoken English", "German", "Not sure"];
const CAREER = ["Exploring career options", "Choosing a course", "Considering a career change"];
const METHODS = ["WhatsApp", "Phone", "Email"];
const INTENTS = { parent: { help: HELP[0], cat: "parent_family" }, career: { help: HELP[1] }, ielts: { help: HELP[4] }, pte: { help: HELP[4] }, spoken: { help: HELP[4] }, "spoken-schedule": { help: HELP[4] }, scholarships: { help: HELP[3] }, loans: { help: HELP[3] }, admissions: { help: HELP[2] } };

const CONCERNS = [
  [Layers, "Too Many Choices", "You have several countries, courses and universities in mind, but aren't sure which option fits you."],
  [Compass, "Unsure About Your Career", "You want to choose a qualification that aligns with your interests, strengths and future goals."],
  [Wallet, "Worried About Affordability", "You need to understand tuition, living expenses, scholarships and realistic funding options."],
  [Scale, "Confused About Eligibility", "You're unsure whether your grades, English proficiency or academic background meet admission requirements."],
  [Map, "Don't Know Where to Begin", "You have a study-abroad goal but need clarity on intakes, deadlines, documents and applications."],
  [HeartHandshake, "Different Opinions at Home", "You and your family want to make a decision everyone understands and feels comfortable discussing."],
];
const GAINS = [
  ["Your Academic & Career Direction", "Discuss your qualifications, interests, previous experience and future goals to identify suitable study directions."],
  ["Countries & Universities Worth Exploring", "Understand which destinations and institutions may suit your academic profile, preferences and budget."],
  ["Admission Readiness", "Identify academic, language or documentation requirements that may need attention before you apply."],
  ["Your Financial Picture", "Discuss estimated education costs, possible scholarship avenues and financial planning considerations."],
  ["Your Next Steps", "Leave with a clearer understanding of what to research, prepare or decide next."],
];
const WHO = [["School Students & Parents", "Explore undergraduate courses, career directions, destinations and early preparation.", "school"], ["University Graduates", "Explore postgraduate qualifications, university selection and career-aligned specialisations.", "graduate"], ["Working Professionals", "Discuss further study, career transitions, professional qualifications and programme fit.", "professional"], ["Parents & Families", "Understand education choices, costs, application processes and practical considerations.", "parent_family"]];
const STEPS = [["Tell Us About Yourself", "Share your education background, study interests, preferred destination and what you need help deciding."], ["We Review Your Information", "Our team reviews your submitted profile and identifies relevant questions or areas to discuss."], ["Have a Personalised Discussion", "Speak with a counsellor about your goals, available options, important requirements and concerns."], ["Understand Your Next Steps", "Identify useful resources, preparation tasks and possible next actions."]];
const TOOLS = [[Compass, "Career Discovery", "Discuss your interests and suggested career directions.", "/career-discovery"], [Search, "Course Finder", "Review the courses and qualifications you've shortlisted.", "/education"], [Map, "Which Country Quiz", "Explore how suggested destinations align with your goals.", "/study-abroad/country-quiz"]];
const PRINCIPLES = [[GraduationCap, "Your Goals Come First", "We begin by understanding what you want to achieve."], [Scale, "Practical Comparisons", "We help you consider suitability, costs and requirements."], [BookOpen, "Education-Led Guidance", "We explain options so you can make informed decisions."], [FileCheck2, "Clearer Next Steps", "We help identify what needs attention before you move forward."]];
const FAQS = [
  { q: "Is the initial profile review free?", a: "Yes. The initial profile review is offered without a counselling fee. If any additional paid services are relevant, their scope and charges should be explained separately before you decide." },
  { q: "Do I need to know which country I want to study in?", a: "No. You can begin by discussing your academic background, goals and preferences." },
  { q: "Can my parents join the counselling session?", a: "Yes. Parents are welcome to participate in discussions about education options and planning." },
  { q: "Can I get guidance if my grades are not very high?", a: "Yes. A profile review can help you explore possible pathways, although admission requirements vary by institution and programme." },
  { q: "Will Immigrace guarantee admission or a student visa?", a: "No. Universities make admissions decisions, and immigration authorities decide visa applications." },
  { q: "What should I prepare before the session?", a: "It helps to know your latest qualification, approximate academic scores, areas of interest, preferred intake and budget. You don't need to have everything finalised." },
  { q: "Can I receive guidance about scholarships and education loans?", a: "Yes. We can discuss general funding options and relevant resources. Scholarship decisions and loan approvals remain with the respective providers." },
  { q: "How will I be contacted?", a: "Our team will use your selected contact method to respond to your enquiry. Promotional messages require separate consent where applicable." },
];

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const Select = ({ id, label, opts, value, onChange }) => (
  <div><label htmlFor={id} className="block text-sm font-semibold mb-1">{label}</label>
    <select id={id} value={value} onChange={onChange} className={field}><option value="">Select</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
);

const FreeCounselling = () => {
  const [params] = useSearchParams();
  const intent = INTENTS[params.get("intent")];
  const formRef = useRef(null);
  const [step, setStep] = useState(1);
  const [v, setV] = useState({ help: intent?.help || "", dest: DEST.includes(params.get("dest")) ? params.get("dest") : "", qual: "", intake: "", lang: "", career: "", cat: intent?.cat || "", name: "", method: "WhatsApp", whatsapp: "", phone: "", email: "", question: (params.get("note") || "").slice(0, 300), optin: false, website: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle");
  const utm = useMemo(() => Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith("utm_"))), [params]);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const pickWho = (cat) => { setV((p) => ({ ...p, cat })); formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const goForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const showDest = ["Study abroad and university selection", "Admissions and applications", "Scholarships and financing", "I'm not sure where to begin"].includes(v.help);
  const showLang = v.help === HELP[4];
  const showCareer = v.help === HELP[1];

  const next = (e) => { e.preventDefault(); if (!v.help) { setErr({ help: "Please choose what you would like help with." }); return; } setErr({}); setStep(2); };
  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return;
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your full name.";
    if (v.method === "WhatsApp" && !/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter your WhatsApp number with country code, for example +91 98765 43210.";
    if (v.method === "Phone" && !/^\+?[0-9\s-]{10,15}$/.test(v.phone.trim())) er.phone = "Enter a valid phone number.";
    if (v.method === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) er.email = "Enter a valid email address.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    const res = await submitLead("counselling", { name: v.name.trim(), help: v.help, destination: v.dest, qualification: v.qual, intake: v.intake, language: v.lang, career: v.career, visitorCategory: v.cat, contactMethod: v.method, whatsapp: v.whatsapp.trim(), phone: v.phone.trim(), email: v.email.trim(), question: v.question.trim().slice(0, 500), marketingOptIn: v.optin, intent: params.get("intent") || "", source: (params.get("source") || "").slice(0, 40), ...utm });
    setState(res.ok ? "done" : "error");
  };

  return (
    <>
      <Seo title="Free Personalised Profile Review" description="Share your plans and get a free initial profile review. Understand your study, career and funding options before you choose. No obligation to enrol." />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
        <div className="wrap pt-5 pb-10 sm:pb-14">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Free Counselling" }]} />
          <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">YOUR FUTURE. YOUR PATH.</p>
              <h1 className="mt-2 text-3xl sm:text-[2.5rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Everyone Has Advice About Your Future. But What Actually Makes Sense for You?</h1>
              <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">Your friends have suggestions. Your family has expectations. The internet has endless options. But choosing the right course, university or country starts with understanding your own goals.</p>
              <p className="mt-2 text-brand-ink max-w-xl">At Immigrace, we help you explore your possibilities, understand your options and make decisions with greater clarity.</p>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <button onClick={goForm} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors">Get My Free Personalised Profile Review<ArrowRight className="w-4 h-4" /></button>
                <a href="#how" className="text-sm font-bold text-brand-blue hover:underline">See How Our Counselling Works</a>
              </div>
              <p className="mt-3 text-sm text-brand-muted">No obligation to enrol. Just a conversation about your next step.</p>
            </div>
            <img src={heroImg} alt="A counsellor talking with a group of students about their options" width="1536" height="1024" className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
          </div>
        </div>
      </section>

      <section className="py-10" aria-labelledby="c-h"><div className="wrap">
        <h2 id="c-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Does Any of This Sound Familiar?</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{CONCERNS.map(([Icon, t, d]) => (
          <div key={t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><span className="w-11 h-11 rounded-xl bg-brand-sky text-brand-blue grid place-items-center"><Icon className="w-5 h-5" /></span><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></div>))}</div>
        <p className="mt-5 text-brand-ink max-w-3xl">You don't need to have all the answers before speaking to a counsellor. Sometimes, the most useful first step is understanding which questions you should be asking.</p>
      </div></section>

      <section className="py-10 bg-brand-sky/40" aria-labelledby="g-h"><div className="wrap">
        <h2 id="g-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl">Not Just a List of Universities. A Clearer Understanding of Your Options.</h2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{GAINS.map(([t, d], i) => <li key={t} className="rounded-2xl bg-white shadow-sm p-5"><span className="w-8 h-8 rounded-full bg-brand-orange text-white font-extrabold grid place-items-center">{i + 1}</span><h3 className="mt-3 font-extrabold text-brand-navy text-[15px] leading-snug">{t}</h3><p className="mt-1.5 text-sm text-brand-muted">{d}</p></li>)}</ol>
        <p className="mt-4 text-sm text-brand-muted max-w-3xl">Your consultation is an initial guidance session. Specific university eligibility, scholarship awards, admissions decisions and visa outcomes are determined by the relevant institutions or authorities.</p>
      </div></section>

      <section className="py-10" aria-labelledby="w-h"><div className="wrap">
        <h2 id="w-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Different Starting Points. One Goal: Better Decisions.</h2>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">{WHO.map(([t, d, cat]) => (
          <button key={t} onClick={() => pickWho(cat)} className="text-left rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md p-5 transition-shadow"><h3 className="font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">Start my profile review<ArrowRight className="w-4 h-4" /></span></button>))}</div>
      </div></section>

      <section id="how" className="py-10 bg-brand-sky/40 scroll-mt-24" aria-labelledby="h-h"><div className="wrap">
        <h2 id="h-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">A Simple Conversation. A More Informed Next Step.</h2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{STEPS.map(([t, d], i) => <li key={t} className="rounded-2xl bg-white shadow-sm p-5"><span className="text-3xl font-extrabold text-brand-orange/80">0{i + 1}</span><h3 className="mt-2 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></li>)}</ol>
        <p className="mt-4 text-sm text-brand-muted">No pressure to make an immediate decision. Our aim is to help you understand your options before you choose.</p>
      </div></section>

      <section id="profile-form" ref={formRef} className="py-10 scroll-mt-24" aria-labelledby="f-h"><div className="wrap grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        <div>
          <h2 id="f-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Let's Understand Your Plans</h2>
          <p className="mt-2 text-brand-ink">Tell us a little about what you're looking for. Your answers will help us make the conversation more relevant.</p>
          {state === "done" ? (
            <div className="mt-5 rounded-2xl bg-white border border-slate-100 shadow-sm p-7" role="status"><CheckCircle2 className="w-10 h-10 text-brand-green" />
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy">Thank you. Your profile review request has been received.</h3>
              <p className="mt-2 text-brand-muted">Our team will contact you using your preferred method to discuss the next step. Your appointment is not confirmed until we agree on a time.</p></div>
          ) : (
            <form onSubmit={step === 1 ? next : submit} noValidate className="mt-5 rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7 space-y-4">
              <p className="text-xs font-bold tracking-wider text-brand-muted">STEP {step} OF 2</p>
              {step === 1 ? (<>
                <div><Select id="c-help" label="What would you like help with?" opts={HELP} value={v.help} onChange={set("help")} />{err.help && <p className="text-xs text-red-600 mt-1">{err.help}</p>}</div>
                {showDest && <Select id="c-dest" label="Which destination interests you?" opts={DEST} value={v.dest} onChange={set("dest")} />}
                {(showDest || showCareer) && <Select id="c-qual" label="What level are you considering?" opts={QUAL} value={v.qual} onChange={set("qual")} />}
                {showDest && <Select id="c-intake" label="When would you like to start?" opts={INTAKE} value={v.intake} onChange={set("intake")} />}
                {showLang && <Select id="c-lang" label="Which language pathway?" opts={LANG} value={v.lang} onChange={set("lang")} />}
                {showCareer && <Select id="c-career" label="Where are you in your career journey?" opts={CAREER} value={v.career} onChange={set("career")} />}
                <button type="submit" className="w-full rounded-xl bg-brand-navy text-white font-bold py-3.5 hover:bg-brand-ink transition-colors">Continue to Contact Details</button>
              </>) : (<>
                <div><label htmlFor="c-name" className="block text-sm font-semibold mb-1">Full name</label><input id="c-name" className={field} value={v.name} onChange={set("name")} autoComplete="name" maxLength={80} />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
                <fieldset><legend className="block text-sm font-semibold mb-1">Preferred contact method</legend><div className="flex gap-2 flex-wrap">{METHODS.map((m) => <label key={m} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold ${v.method === m ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-navy border-slate-300"}`}><input type="radio" name="method" className="sr-only" checked={v.method === m} onChange={() => setV({ ...v, method: m })} />{m}</label>)}</div></fieldset>
                {v.method === "WhatsApp" && <div><label htmlFor="c-wa" className="block text-sm font-semibold mb-1">WhatsApp number (with country code)</label><input id="c-wa" className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>}
                {v.method === "Phone" && <div><label htmlFor="c-ph" className="block text-sm font-semibold mb-1">Phone number</label><input id="c-ph" className={field} value={v.phone} onChange={set("phone")} inputMode="tel" />{err.phone && <p className="text-xs text-red-600 mt-1">{err.phone}</p>}</div>}
                {v.method === "Email" && <div><label htmlFor="c-em" className="block text-sm font-semibold mb-1">Email address</label><input id="c-em" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>}
                <div><label htmlFor="c-q" className="block text-sm font-semibold mb-1">Your biggest question (optional)</label><textarea id="c-q" rows={3} maxLength={500} className={field} value={v.question} onChange={set("question")} /></div>
                <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
                <label className="flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.optin} onChange={set("optin")} className="mt-1" />I'd like to receive updates from Immigrace (optional, separate from replying to my request).</label>
                <p className="text-xs text-brand-muted">We use your details to respond to this request. See our <Link to="/privacy" className="font-semibold text-brand-blue underline">privacy policy</Link>.</p>
                {state === "error" && <p className="text-sm text-red-600" role="alert">We couldn't send your request. Please check your connection and try again.</p>}
                <div className="flex gap-3"><button type="button" onClick={() => setStep(1)} className="rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-5 py-3">Back</button>
                  <button type="submit" disabled={state === "sending"} className="flex-1 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold py-3.5 disabled:opacity-60 transition-colors">{state === "sending" ? "Sending..." : "Request My Free Profile Review"}</button></div>
              </>)}
            </form>
          )}
        </div>
        <aside className="rounded-2xl bg-brand-sky/70 p-6"><h3 className="text-lg font-extrabold text-brand-navy">What happens next</h3>
          <ol className="mt-3 space-y-3 text-sm text-brand-ink list-decimal pl-5"><li>We receive your request and review your profile.</li><li>Our team contacts you using your preferred method.</li><li>We agree a time for your consultation together.</li></ol>
          <p className="mt-4 text-xs text-brand-muted">Your appointment is not confirmed until we agree on a time. No obligation to enrol.</p></aside>
      </div></section>

      <section className="py-10 bg-brand-sky/40" aria-labelledby="t-h"><div className="wrap">
        <h2 id="t-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Your Research Doesn't Have to Start Over.</h2>
        <div className="mt-6 grid sm:grid-cols-3 gap-4">{TOOLS.map(([Icon, t, d, to]) => <Link key={t} to={to} className="flex gap-3 rounded-2xl bg-white shadow-sm hover:shadow-md p-4 transition-shadow"><span className="w-10 h-10 rounded-xl bg-brand-sky text-brand-blue grid place-items-center shrink-0"><Icon className="w-5 h-5" /></span><span><span className="block font-extrabold text-brand-navy">{t}</span><span className="block text-sm text-brand-muted mt-0.5">{d}</span></span></Link>)}</div>
      </div></section>

      <section className="py-10" aria-labelledby="y-h"><div className="wrap">
        <h2 id="y-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl">Guidance Should Help You Think Clearly, Not Rush You Into a Decision.</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{PRINCIPLES.map(([Icon, t, d]) => <div key={t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><Icon className="w-7 h-7 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></div>)}</div>
      </div></section>

      <section className="py-6" aria-labelledby="p-h"><div className="wrap grid lg:grid-cols-[1fr_1fr] gap-5 items-stretch">
        <img src="/images/testimonials/testimonials-bg.jpg" alt="Students and families exploring education options" width="1536" height="1024" loading="lazy" className="w-full h-56 lg:h-full object-cover rounded-3xl shadow-md" />
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3] border border-orange-100 p-6 sm:p-8 flex flex-col justify-center">
          <h2 id="p-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">It's Their Future. But It's a Decision the Whole Family Cares About.</h2>
          <p className="mt-3 text-brand-ink leading-relaxed">As a parent, you want your child to pursue meaningful opportunities while making responsible choices about education, safety, finances and future prospects. Our counselling discussions can help families explore these considerations together and plan the next steps with greater clarity.</p>
          <button onClick={() => pickWho("parent_family")} className="mt-5 self-start inline-flex items-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25 transition-colors">Request a Parent & Student Consultation<ArrowRight className="w-4 h-4" /></button>
        </div></div></section>

      <section className="py-10" aria-labelledby="faq-h"><div className="wrap max-w-3xl"><h2 id="faq-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mb-5">Frequently asked questions</h2><Accordion items={FAQS} /></div></section>

      <section className="bg-brand-navy text-white py-12"><div className="wrap grid lg:grid-cols-[1.3fr_auto] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.18em] text-orange-300">DECIDE BEFORE YOU CHOOSE</p><h2 className="mt-1 text-3xl font-extrabold tracking-tight">You Don't Have to Figure Out Your Future All at Once.</h2><p className="mt-3 text-white/85 max-w-2xl">Sometimes, one thoughtful conversation can help you see your choices more clearly. Share your plans with us, and let's explore what your next step could look like.</p></div>
        <button onClick={goForm} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg transition-colors">Start My Free Profile Review<ArrowRight className="w-4 h-4" /></button></div></section>
      <StickyCta to="/free-study-abroad-counselling#profile-form" label="Get My Free Profile Review" />
    </>
  );
};
export default FreeCounselling;
