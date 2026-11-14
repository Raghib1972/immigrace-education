import { ChevronDown } from "lucide-react";

const Accordion = ({ items }) => (
  <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
    {items.map((it) => (
      <details key={it.q} className="group p-4 sm:p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-brand-navy [&::-webkit-details-marker]:hidden">
          {it.q}<ChevronDown className="w-5 h-5 shrink-0 text-brand-blue transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className="mt-3 text-sm text-brand-muted leading-relaxed">{it.a}</p>
      </details>
    ))}
  </div>
);
export default Accordion;
