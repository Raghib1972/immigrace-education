import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import Btn from "../common/Button";
import { submitLead, leadErrorMessage } from "../../utils/submitLead";
import { ConsentFields, Honeypot } from "../common/ConsentFields";
import { waLink } from "../../utils/constants";
import { TRIAL_COURSES, TRIAL_GOALS } from "../../data/homeContent";

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const label = "block text-sm font-semibold text-brand-navy mb-1";

/** 5-day free trial enquiry. Source (hero / course-section) and chosen course are recorded with the lead. */
const TrialModal = ({ source, course = "Not sure yet", onClose }) => {
  const [v, setV] = useState({ course, goal: "", targetDate: "", ability: "", name: "", whatsapp: "", email: "", website: "" });
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [err, setErr] = useState({});
  const [fail, setFail] = useState("");
  const [state, setState] = useState("idle"); // idle | busy | done
  const box = useRef(null);
  const first = useRef(null);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));

  useEffect(() => {
    const opener = document.activeElement;
    first.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll("a[href],button:not([disabled]),input,select,textarea")].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; opener?.focus?.(); };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    const wa = v.whatsapp.trim(), em = v.email.trim();
    if (!v.name.trim()) er.name = "Please enter your name.";
    if (!wa && !em) er.contact = "Add a WhatsApp number or an email so we can reach you.";
    if (wa && !/^\+?[0-9\s-]{10,15}$/.test(wa)) er.whatsapp = "Enter a valid WhatsApp number.";
    if (em && !/\S+@\S+\.\S+/.test(em)) er.email = "Enter a valid email.";
    if (!consent) er.consent = "Please confirm so we can contact you about your request.";
    setErr(er);
    if (Object.keys(er).length) return;
    setFail(""); setState("busy");
    const r = await submitLead("trial-request", { ...v, source, privacyConsent: true, marketingOptIn: marketing });
    if (r.ok) setState("done"); else { setFail(leadErrorMessage(r)); setState("idle"); }
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby="trial-h" className="w-full max-w-lg rounded-2xl bg-white p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="trial-h" className="text-xl font-extrabold text-brand-navy">Start Your 5-Day Free Trial</h2>
            <p className="text-sm text-brand-muted">Tell us a little about your goal. Class availability is confirmed by our team.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="w-9 h-9 shrink-0 grid place-items-center rounded-lg hover:bg-brand-sky"><X className="w-5 h-5" /></button>
        </div>

        {state === "done" ? (
          <div className="mt-6 text-center" role="status">
            <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-extrabold text-brand-navy">Thanks, we’ve received your request.</h3>
            <p className="mt-2 text-sm text-brand-muted">Our team will get in touch to confirm your trial access and the classes available to you.</p>
            <Btn href={waLink(`Hi Immigrace, I'm ${v.name.trim()}. I just asked for the 5-day free trial (${v.course}).`)} variant="whatsapp" className="mt-5">Chat on WhatsApp</Btn>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="relative mt-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label htmlFor="tr-course" className={label}>Course of interest</label>
                <select ref={first} id="tr-course" className={field} value={v.course} onChange={set("course")}>{TRIAL_COURSES.map((c) => <option key={c}>{c}</option>)}</select></div>
              <div><label htmlFor="tr-goal" className={label}>Your goal <span className="font-normal text-brand-muted">(optional)</span></label>
                <select id="tr-goal" className={field} value={v.goal} onChange={set("goal")}><option value="">Select</option>{TRIAL_GOALS.map((g) => <option key={g}>{g}</option>)}</select></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label htmlFor="tr-date" className={label}>Target test or start date <span className="font-normal text-brand-muted">(optional)</span></label>
                <input id="tr-date" className={field} value={v.targetDate} onChange={set("targetDate")} placeholder="e.g. March 2027 or not decided" /></div>
              <div><label htmlFor="tr-ability" className={label}>Current level or previous score <span className="font-normal text-brand-muted">(optional)</span></label>
                <input id="tr-ability" className={field} value={v.ability} onChange={set("ability")} /></div>
            </div>
            <div><label htmlFor="tr-name" className={label}>Full name</label>
              <input id="tr-name" className={field} value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!err.name} />
              {err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label htmlFor="tr-wa" className={label}>WhatsApp number</label>
                <input id="tr-wa" className={field} inputMode="tel" value={v.whatsapp} onChange={set("whatsapp")} autoComplete="tel" placeholder="+91 98765 43210" aria-invalid={!!err.whatsapp} />
                {err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
              <div><label htmlFor="tr-email" className={label}>Email</label>
                <input id="tr-email" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" aria-invalid={!!err.email} />
                {err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
            </div>
            {err.contact && <p className="text-xs text-red-600 -mt-2">{err.contact}</p>}

            <Honeypot value={v.website} onChange={(x) => setV((p) => ({ ...p, website: x }))} />
            <ConsentFields id="tr-c" consent={consent} marketing={marketing} onConsent={setConsent} onMarketing={setMarketing} error={err.consent} />

            {fail && <p className="text-sm text-red-600" role="alert">{fail}</p>}
            <button type="submit" disabled={state === "busy"} className="w-full rounded-lg bg-brand-orange text-white font-bold py-3.5 hover:brightness-95 disabled:opacity-60">
              {state === "busy" ? "Please wait..." : "Request My Free Trial"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
export default TrialModal;
