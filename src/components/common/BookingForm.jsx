import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Btn from "./Button";
import { submitLead } from "../../utils/submitLead";
import { waLink } from "../../utils/constants";

const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

/** Reusable lead form. Saves to Google Sheets, then offers a WhatsApp hand-off. */
const BookingForm = ({ type = "booking", source = "", title = "Book a free counselling session", button = "Book Free Session", messageLabel = "What would you like help with? (optional)", defaultMessage = "" }) => {
  const [v, setV] = useState({ name: "", whatsapp: "", message: defaultMessage });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number (10 to 15 digits).";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    await submitLead(type, { ...v, source });
    setState("done");
  };

  if (state === "done")
    return (
      <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6 text-center" role="status">
        <CheckCircle2 className="w-10 h-10 text-brand-green mx-auto" />
        <h3 className="mt-3 text-xl font-extrabold text-brand-navy">Thanks, {v.name.split(" ")[0]}!</h3>
        <p className="mt-2 text-sm text-brand-muted">We'll message you on WhatsApp shortly. Want a faster reply?</p>
        <Btn href={waLink(`Hi Immigrace, I'm ${v.name}. I just booked a free session${source ? ` (${source})` : ""}.`)} variant="whatsapp" className="mt-4">Chat on WhatsApp now</Btn>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-6 space-y-4">
      <h2 className="text-xl font-extrabold text-brand-navy">{title}</h2>
      <div>
        <label htmlFor={`${type}-name`} className="block text-sm font-semibold mb-1">Full name</label>
        <input id={`${type}-name`} className={field} value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!err.name} />
        {err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}
      </div>
      <div>
        <label htmlFor={`${type}-wa`} className="block text-sm font-semibold mb-1">WhatsApp number</label>
        <input id={`${type}-wa`} className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" aria-invalid={!!err.whatsapp} />
        {err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}
      </div>
      <div>
        <label htmlFor={`${type}-msg`} className="block text-sm font-semibold mb-1">{messageLabel}</label>
        <textarea id={`${type}-msg`} rows={3} className={field} value={v.message} onChange={set("message")} />
      </div>
      <button type="submit" disabled={state === "sending"} className="w-full rounded-lg bg-brand-navy text-white font-semibold py-3 hover:bg-brand-ink disabled:opacity-60">
        {state === "sending" ? "Sending..." : button}
      </button>
    </form>
  );
};
export default BookingForm;
