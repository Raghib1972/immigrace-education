import { useMemo, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink, UserCheck } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import { submitLead } from "../utils/submitLead";

const PORTAL = "https://elearning.immigrace.co.in";

// Allow-listed values only (query params are untrusted).
const PROGRAMMES = {
  ielts: { label: "IELTS", types: { academic: "Academic", general: "General Training", "not-sure": "Not sure" },
    includes: "One sectional practice test for each of four skills, one full mock, learning guides, five-day portal access and eligible live classes." },
  pte: { label: "PTE", types: { academic: "Academic", core: "Core", "not-sure": "Not sure" },
    includes: "One sectional practice test for each of four skills, one full mock, learning guides, five-day portal access and eligible live classes." },
  spoken: { label: "Spoken English", types: { a1: "Level A1", a2: "Level A2", "not-sure": "Not sure" },
    includes: "An English assessment, learning videos and vocabulary quizzes, listening and reading practice, live classes and speaking practice with expert feedback, with five-day portal access." },
};

const FAQS = [
  { q: "Is the five-day trial free?", a: "Yes. There is no course fee for the trial. Account approval is required before access." },
  { q: "Can I register directly?", a: "Yes. Visit our learning portal, select Register / Sign Up and submit your details." },
  { q: "Can Immigrace register for me?", a: "Yes. Submit the assisted-registration form and our team will set up your account and email the instructions." },
  { q: "Will I get access immediately?", a: "Not necessarily. Registrations are reviewed or accounts are created by our team before access is provided." },
  { q: "When do my five days begin?", a: "We aim to begin trial access when your account is activated. The final timing is subject to our learning portal's configuration." },
  { q: "Can I try IELTS, PTE or Spoken English?", a: "Yes. Select the programme you want to explore. Available activities and live sessions vary by programme." },
  { q: "Do I need to pay to continue?", a: "The trial does not require a course purchase. If you choose to continue afterward, you can select a suitable paid programme." },
];

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const FreeTrial = () => {
  const [params] = useSearchParams();
  const startCourse = PROGRAMMES[params.get("course")] ? params.get("course") : "ielts";
  const startType = PROGRAMMES[startCourse].types[params.get("type")] ? params.get("type") : "not-sure";
  const [course, setCourse] = useState(startCourse);
  const [type, setType] = useState(startType);
  const [v, setV] = useState({ name: "", email: "", whatsapp: "", optin: false, ack: false, website: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const formRef = useRef(null);
  const prog = PROGRAMMES[course];
  const utm = useMemo(() => Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith("utm_"))), [params]);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const pick = (c) => { setCourse(c); setType("not-sure"); };

  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return; // honeypot
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) er.email = "Enter a valid email address.";
    if (v.whatsapp.trim() && !/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Use 10 to 15 digits, for example +91 98765 43210.";
    if (!v.ack) er.ack = "Please confirm you have read the privacy notice.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    const res = await submitLead("trial", { name: v.name.trim(), email: v.email.trim(), whatsapp: v.whatsapp.trim(), course: prog.label, type: prog.types[type], marketingOptIn: v.optin, source: params.get("source") || "free-trial-page", ...utm });
    setState(res.ok ? "done" : "error");
  };

  return (
    <>
      <Seo title="5-Day Free Trial" description="Try the Immigrace learning portal and eligible live classes for five days before you choose an IELTS, PTE or Spoken English programme. Registration is subject to approval." />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
        <div className="wrap pt-5 pb-10 sm:pb-14">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Test Preparation", to: "/test-preparation" }, { label: "Free Trial" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">EXPERIENCE IMMIGRACE FOR 5 DAYS</p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-navy leading-tight">Don't Just Take Our Word for It. Experience Immigrace Yourself.</h1>
            <p className="mt-4 text-lg text-brand-ink">Explore our online learning environment, practise with relevant learning activities and attend eligible live classes before choosing your programme.</p>
            <p className="mt-3 text-sm font-semibold text-brand-muted">5-day trial access • Online learning • Registration subject to approval</p>
            <a href="#register" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-md shadow-orange-500/25 transition-colors">Start My Free Trial<ArrowRight className="w-4 h-4" /></a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="prog-h">
        <div className="wrap">
          <h2 id="prog-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Choose your programme</h2>
          <div className="mt-5 grid sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Programme">
            {Object.entries(PROGRAMMES).map(([k, p]) => (
              <button key={k} role="radio" aria-checked={course === k} onClick={() => pick(k)}
                      className={`rounded-2xl border-2 p-4 text-left font-extrabold transition-colors ${course === k ? "border-brand-orange bg-[#FFF4EC] text-brand-navy" : "border-slate-200 bg-white text-brand-navy hover:border-brand-blue/40"}`}>
                {p.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Type or level">
            {Object.entries(prog.types).map(([k, label]) => (
              <button key={k} role="radio" aria-checked={type === k} onClick={() => setType(k)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${type === k ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-navy border-slate-300 hover:bg-brand-sky"}`}>{label}</button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-brand-sky/70 p-5 max-w-3xl">
            <h3 className="font-extrabold text-brand-navy">Your five-day experience: {prog.label}</h3>
            <p className="mt-1.5 text-sm text-brand-ink leading-relaxed">{prog.includes}</p>
            <p className="mt-2 text-xs text-brand-muted">Available activities and live sessions vary by programme and schedule. Live class slots are not guaranteed.</p>
          </div>
        </div>
      </section>

      <section id="register" className="pb-12 scroll-mt-24" aria-labelledby="reg-h">
        <div className="wrap">
          <h2 id="reg-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Two ways to register</h2>
          <div className="mt-5 grid md:grid-cols-2 gap-5">
            <article className="rounded-2xl bg-white border-2 border-brand-orange/50 shadow-md p-6 flex flex-col">
              <span className="self-start rounded-full bg-[#FFF4EC] text-brand-orange text-xs font-bold px-3 py-1">Fastest to start</span>
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy">Create Your Account on Our Learning Portal</h3>
              <p className="mt-2 text-sm text-brand-muted flex-1">Prefer to register yourself? Open the Immigrace learning portal, choose Register / Sign Up and submit your details. Our team will review your account and share the next steps once it is approved.</p>
              <a href={PORTAL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 transition-colors">Register on Learning Portal<ExternalLink className="w-4 h-4" /></a>
              <p className="mt-3 text-xs text-brand-muted">Registration does not mean immediate access. Account approval is required.</p>
            </article>
            <article className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col">
              <UserCheck className="w-8 h-8 text-brand-blue" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy">Need Help? We'll Set Up Your Account</h3>
              <p className="mt-2 text-sm text-brand-muted flex-1">Share your details and the programme you want to try. Our team will create your learning account and email your access instructions after setup.</p>
              <button onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-6 py-3 hover:bg-brand-sky transition-colors">Request Assisted Registration</button>
              <p className="mt-3 text-xs text-brand-muted">Please do not share an existing password with us.</p>
            </article>
          </div>

          <div ref={formRef} className="mt-8 max-w-2xl scroll-mt-24">
            {state === "done" ? (
              <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-7 text-center" role="status">
                <CheckCircle2 className="w-11 h-11 text-brand-green mx-auto" />
                <h3 className="mt-3 text-2xl font-extrabold text-brand-navy">We've Received Your Free Trial Request</h3>
                <p className="mt-2 text-brand-muted">Thank you! Our team will review your details, create your learning account and send access instructions to your email. Please check your inbox, including spam or promotions folders.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7 space-y-4">
                <h3 className="text-xl font-extrabold text-brand-navy">Assisted registration: {prog.label}{type !== "not-sure" ? ` (${prog.types[type]})` : ""}</h3>
                <div>
                  <label htmlFor="t-name" className="block text-sm font-semibold mb-1">Full name</label>
                  <input id="t-name" className={field} value={v.name} onChange={set("name")} autoComplete="name" maxLength={80} aria-invalid={!!err.name} />
                  {err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}
                </div>
                <div>
                  <label htmlFor="t-email" className="block text-sm font-semibold mb-1">Email address (we send your account instructions here)</label>
                  <input id="t-email" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" maxLength={120} aria-invalid={!!err.email} />
                  {err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}
                </div>
                <div>
                  <label htmlFor="t-wa" className="block text-sm font-semibold mb-1">WhatsApp number (optional)</label>
                  <input id="t-wa" className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" aria-invalid={!!err.whatsapp} />
                  {err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}
                </div>
                <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
                <label className="flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.optin} onChange={set("optin")} className="mt-1" />I'd like to receive course updates and offers from Immigrace (optional).</label>
                <div>
                  <label className="flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.ack} onChange={set("ack")} className="mt-1" aria-invalid={!!err.ack} />I have read the <Link to="/privacy" className="font-semibold text-brand-blue underline">privacy notice</Link>.</label>
                  {err.ack && <p className="text-xs text-red-600 mt-1">{err.ack}</p>}
                </div>
                {state === "error" && <p className="text-sm text-red-600" role="alert">We couldn't send your request. Please check your connection and try again.</p>}
                <button type="submit" disabled={state === "sending"} className="w-full rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold py-3.5 disabled:opacity-60 transition-colors">{state === "sending" ? "Sending..." : "Request My Free Trial Account"}</button>
                <p className="text-xs text-brand-muted">We never ask for your password. No fixed activation time is promised; our team contacts you after review.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="pb-14" aria-labelledby="faq-h">
        <div className="wrap max-w-3xl">
          <h2 id="faq-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mb-5">Free trial FAQs</h2>
          <Accordion items={FAQS} />
        </div>
      </section>
    </>
  );
};
export default FreeTrial;
