import { useState } from "react";
import { Check } from "lucide-react";
import EnrollModal from "./EnrollModal";

const PlanCards = ({ plans, program }) => {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="grid md:grid-cols-2 gap-5">
        {plans.map((p) => (
          <article key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col">
            <h3 className="text-xl font-extrabold text-brand-navy">{p.name}</h3>
            <p className="text-sm text-brand-muted mt-1">{p.for}</p>
            <ul className="mt-4 space-y-2 flex-1">{p.includes.map((i) => <li key={i} className="flex gap-2 text-sm text-brand-ink"><Check className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />{i}</li>)}</ul>
            <p className="mt-5 text-lg font-extrabold text-brand-navy">{p.price ? `₹${p.price.toLocaleString("en-IN")}` : "Contact us for fees & batch dates"}</p>
            <button onClick={() => setOpen(p)} className="mt-3 rounded-lg bg-brand-navy text-white font-semibold py-3 hover:bg-brand-ink">{p.price ? "Enrol Now" : "Enquire Now"}</button>
          </article>
        ))}
      </div>
      {open && <EnrollModal plan={open} program={program} onClose={() => setOpen(null)} />}
    </>
  );
};
export default PlanCards;
