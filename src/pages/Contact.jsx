import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import { SITE, waLink } from "../utils/constants";
import { submitLead } from "../utils/submitLead";

const ADDRESS = "J-4/57 A, Khirki Extension, Malviya Nagar, New Delhi 110017";
const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const Contact = () => {
  const [v, setV] = useState({ name: "", email: "", whatsapp: "", interest: "", message: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your name.";
    if (!/\S+@\S+\.\S+/.test(v.email)) er.email = "Enter a valid email address.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number.";
    if (v.message.trim().length < 5) er.message = "Please tell us a little about what you need.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    await submitLead("contact", v);
    setState("done");
  };

  return (
    <>
      <Seo title="Contact Us" description="Book a free consultation or send us a message. Call, WhatsApp, email or visit us in Malviya Nagar, New Delhi." />
      <section className="hero-wash relative overflow-hidden">
        <img src="/images/contact/contact-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="relative wrap pt-5 pb-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
        <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Let's talk about your goals</h1>
        <p className="mt-3 max-w-2xl t-lead text-brand-ink">Book a free 1:1 session, online or in person. For students and parents.</p>
      </div></section>

      <section className="section"><div className="wrap grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
        <div className="space-y-4">
          {[
            { Icon: Phone, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
            { Icon: MessageCircle, label: "WhatsApp", value: "Chat with a counsellor", href: waLink() },
            { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { Icon: MapPin, label: "Visit us", value: ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}` },
          ].map(({ Icon, label, value, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex gap-4 rounded-2xl bg-brand-sky/60 p-5 hover:shadow-md transition-shadow">
              <span className="w-11 h-11 rounded-full bg-white grid place-items-center shrink-0"><Icon className="w-5 h-5 text-brand-blue" /></span>
              <span><span className="block text-xs font-semibold text-brand-muted">{label}</span><span className="block font-bold text-brand-navy">{value}</span></span>
            </a>
          ))}
          <p className="text-sm text-brand-muted">Please book an appointment before visiting so a counsellor is available for you.</p>
        </div>

        {state === "done" ? (
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-8 text-center" role="status">
            <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" />
            <h2 className="mt-3 text-xl font-extrabold text-brand-navy">Thanks, {v.name.split(" ")[0]}!</h2>
            <p className="mt-2 text-brand-muted">We've received your message and will contact you on WhatsApp soon. Want a faster reply?</p>
            <Btn href={waLink(`Hi Immigrace, I'm ${v.name}. I just sent a message through your website.`)} variant="whatsapp" className="mt-5">Chat on WhatsApp now</Btn>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7 space-y-4">
            <h2 className="text-xl font-extrabold text-brand-navy">Send us a message</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label htmlFor="c-name" className="block text-sm font-semibold mb-1">Full name</label><input id="c-name" className={field} value={v.name} onChange={set("name")} autoComplete="name" />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
              <div><label htmlFor="c-wa" className="block text-sm font-semibold mb-1">WhatsApp number</label><input id="c-wa" className={field} inputMode="tel" value={v.whatsapp} onChange={set("whatsapp")} autoComplete="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
            </div>
            <div><label htmlFor="c-email" className="block text-sm font-semibold mb-1">Email</label><input id="c-email" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
            <div><label htmlFor="c-int" className="block text-sm font-semibold mb-1">I'm interested in</label>
              <select id="c-int" className={field} value={v.interest} onChange={set("interest")}><option value="">Select (optional)</option>{["Career guidance", "Study abroad", "IELTS / PTE / TOEFL", "French / German", "Something else"].map((o) => <option key={o}>{o}</option>)}</select></div>
            <div><label htmlFor="c-msg" className="block text-sm font-semibold mb-1">Your message</label><textarea id="c-msg" rows={4} className={field} value={v.message} onChange={set("message")} />{err.message && <p className="text-xs text-red-600 mt-1">{err.message}</p>}</div>
            <button type="submit" disabled={state === "sending"} className="w-full rounded-lg bg-brand-navy text-white font-semibold py-3 hover:bg-brand-ink disabled:opacity-60">{state === "sending" ? "Sending..." : "Send Message"}</button>
          </form>
        )}
      </div></section>
    </>
  );
};
export default Contact;
