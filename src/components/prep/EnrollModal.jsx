import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import Btn from "../common/Button";
import { submitLead } from "../../utils/submitLead";
import { payWithRazorpay } from "../../utils/payments";
import { waLink } from "../../utils/constants";

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

/** Collects details, then pays via Razorpay (if price + key exist) or records an enquiry. */
const EnrollModal = ({ plan, program, onClose }) => {
  const [v, setV] = useState({ name: "", whatsapp: "", email: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | busy | paid | enquiry
  const [msg, setMsg] = useState("");
  const first = useRef(null);
  const canPay = Boolean(plan.price);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number.";
    if (!/\S+@\S+\.\S+/.test(v.email)) er.email = "Enter a valid email.";
    setErr(er); setMsg("");
    if (Object.keys(er).length) return;
    setState("busy");
    const base = { ...v, program, planId: plan.id, plan: plan.name };
    if (canPay) {
      try {
        const { paymentId } = await payWithRazorpay({ plan, customer: v });
        await submitLead("enrolment", { ...base, amount: plan.price, paymentId, status: "paid-verified" });
        setState("paid");
      } catch (x) {
        if (x?.notConfigured) { await submitLead("enrolment-enquiry", base); setState("enquiry"); return; }
        setState("idle");
        if (!x?.dismissed) setMsg(x?.message || "Payment could not be completed. You have not been charged.");
      }
    } else {
      await submitLead("enrolment-enquiry", base);
      setState("enquiry");
    }
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="enrol-h" className="w-full max-w-md rounded-2xl bg-white p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div><h2 id="enrol-h" className="text-xl font-extrabold text-brand-navy">{canPay ? "Enrol" : "Enquire"}: {plan.name}</h2><p className="text-sm text-brand-muted">{plan.price ? `₹${plan.price.toLocaleString("en-IN")}` : "Fees shared by our team"}</p></div>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 grid place-items-center rounded-lg hover:bg-brand-sky"><X className="w-5 h-5" /></button>
        </div>

        {state === "paid" || state === "enquiry" ? (
          <div className="mt-6 text-center" role="status">
            <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" />
            <h3 className="mt-3 text-lg font-extrabold text-brand-navy">{state === "paid" ? "Payment received. Thank you!" : "Thanks, we've got your details."}</h3>
            <p className="mt-2 text-sm text-brand-muted">{state === "paid" ? "We'll confirm your batch and send access details on WhatsApp shortly." : "Our team will contact you on WhatsApp with batch dates and fees."}</p>
            <Btn href={waLink(`Hi Immigrace, I'm ${v.name}. ${state === "paid" ? "I've just enrolled in" : "I'm interested in"} ${plan.name}.`)} variant="whatsapp" className="mt-5">Chat on WhatsApp</Btn>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5 space-y-4">
            <div><label htmlFor="en-name" className="block text-sm font-semibold mb-1">Full name</label><input ref={first} id="en-name" className={field} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} autoComplete="name" />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
            <div><label htmlFor="en-wa" className="block text-sm font-semibold mb-1">WhatsApp number</label><input id="en-wa" className={field} inputMode="tel" value={v.whatsapp} onChange={(e) => setV({ ...v, whatsapp: e.target.value })} autoComplete="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
            <div><label htmlFor="en-email" className="block text-sm font-semibold mb-1">Email</label><input id="en-email" type="email" className={field} value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
            {msg && <p className="text-sm text-red-600" role="alert">{msg}</p>}
            <button type="submit" disabled={state === "busy"} className="w-full rounded-lg bg-brand-navy text-white font-semibold py-3 hover:bg-brand-ink disabled:opacity-60">{state === "busy" ? "Please wait..." : canPay ? `Pay ₹${plan.price.toLocaleString("en-IN")}` : "Request Enrolment"}</button>
            {canPay && <p className="text-xs text-brand-muted text-center">Secure payment by Razorpay. Refunds as per our <a href="/refund" className="underline">Refund Policy</a>.</p>}
          </form>
        )}
      </div>
    </div>
  );
};
export default EnrollModal;
