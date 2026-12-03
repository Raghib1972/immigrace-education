import { useState } from "react";

const fmt = (n, cur = "INR") => new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en-US", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(Math.round(n));
const inr = (n) => fmt(n, "INR");

/** EMI = P*r / (1-(1+r)^-N), r = annual% / 1200, N = years*12. r = 0 -> P/N. Rounded only for display. */
export const emi = (P, annualPct, years) => {
  const r = annualPct / 1200, N = years * 12;
  const e = r === 0 ? P / N : (P * r) / (1 - Math.pow(1 + r, -N));
  return { emi: e, total: e * N, interest: e * N - P };
};

const Range = ({ id, label, value, set, min, max, step, show }) => (
  <div>
    <label htmlFor={id} className="flex justify-between text-sm font-semibold text-brand-navy"><span>{label}</span><span>{show(value)}</span></label>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-[#F47721]" />
    <input aria-label={`${label} (type a value)`} type="number" min={min} max={max} step={step} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))} className="mt-1 w-32 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm" />
  </div>
);

export const EmiCalculator = () => {
  const [P, setP] = useState(2500000);
  const [rate, setRate] = useState(10);
  const [yrs, setYrs] = useState(10);
  const { emi: e, total, interest } = emi(P, rate, yrs);
  const pPct = Math.round((P / total) * 100);
  return (
    <div className="grid lg:grid-cols-2 gap-6 rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
      <div className="space-y-5">
        <Range id="emi-p" label="Loan amount" value={P} set={setP} min={500000} max={10000000} step={100000} show={inr} />
        <Range id="emi-r" label="Annual interest rate" value={rate} set={setRate} min={6} max={16} step={0.5} show={(v) => `${v}%`} />
        <Range id="emi-y" label="Repayment tenure" value={yrs} set={setYrs} min={3} max={15} step={1} show={(v) => `${v} years`} />
        <button onClick={() => { setP(2500000); setRate(10); setYrs(10); }} className="text-sm font-bold text-brand-blue hover:underline">Reset</button>
      </div>
      <div role="status" aria-live="polite">
        <div className="rounded-xl bg-brand-sky/70 p-5"><p className="text-sm text-brand-ink">Estimated monthly EMI</p><p className="text-3xl font-extrabold text-brand-navy">{inr(e)}</p></div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-slate-50 p-3"><dt className="text-brand-muted">Total interest</dt><dd className="font-extrabold text-brand-navy">{inr(interest)}</dd></div><div className="rounded-xl bg-slate-50 p-3"><dt className="text-brand-muted">Total repayment</dt><dd className="font-extrabold text-brand-navy">{inr(total)}</dd></div></dl>
        <div className="mt-4" aria-label={`Principal ${pPct} percent, interest ${100 - pPct} percent`}><div className="flex h-3 rounded-full overflow-hidden"><div className="bg-brand-blue" style={{ width: `${pPct}%` }} /><div className="bg-brand-orange flex-1" /></div>
          <div className="mt-1.5 flex justify-between text-xs text-brand-muted"><span>Principal {pPct}%</span><span>Interest {100 - pPct}%</span></div></div>
      </div>
      <p className="lg:col-span-2 text-xs text-brand-muted">Illustrative fixed-rate calculation assuming EMI repayment starts immediately. Study-period interest, moratorium, processing fees, rate changes and other lender conditions are excluded. This is a planning estimate, not a loan quotation.</p>
    </div>
  );
};

const CUR = ["INR", "AUD", "NZD", "USD", "CAD", "GBP", "EUR"];
export const FundingGap = () => {
  const [cur, setCur] = useState("INR");
  const [v, setV] = useState({ tuition: 2000000, living: 1000000, other: 300000, scholarship: 0, funds: 800000 });
  const set = (k) => (e) => setV({ ...v, [k]: Math.max(0, Number(e.target.value) || 0) });
  const total = v.tuition + v.living + v.other;
  const adjusted = Math.max(0, total - v.scholarship);
  const gap = Math.max(0, total - v.scholarship - v.funds);
  const input = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm";
  const F = ({ k, label }) => <div><label htmlFor={`g-${k}`} className="block text-sm font-semibold mb-1">{label}</label><input id={`g-${k}`} type="number" min="0" inputMode="numeric" className={input} value={v[k]} onChange={set(k)} /></div>;
  return (
    <div className="grid lg:grid-cols-2 gap-6 rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-7">
      <div className="grid sm:grid-cols-2 gap-4 content-start">
        <div><label htmlFor="g-cur" className="block text-sm font-semibold mb-1">Currency (use one for all fields)</label><select id="g-cur" className={input} value={cur} onChange={(e) => setCur(e.target.value)}>{CUR.map((c) => <option key={c}>{c}</option>)}</select></div>
        <F k="tuition" label="Annual tuition" /><F k="living" label="Annual living costs" /><F k="other" label="Travel, insurance and other" />
        <F k="scholarship" label="Confirmed scholarship only" /><F k="funds" label="Available personal / family funds" />
      </div>
      <div role="status" aria-live="polite" className="space-y-3">
        <div className="rounded-xl bg-slate-50 p-4"><p className="text-sm text-brand-muted">Total first-year estimated cost</p><p className="text-xl font-extrabold text-brand-navy">{fmt(total, cur)}</p></div>
        <div className="rounded-xl bg-slate-50 p-4"><p className="text-sm text-brand-muted">Scholarship-adjusted cost</p><p className="text-xl font-extrabold text-brand-navy">{fmt(adjusted, cur)}</p></div>
        <div className="rounded-xl bg-[#FFF4EC] p-4"><p className="text-sm text-brand-ink">Remaining funding gap</p><p className="text-3xl font-extrabold text-brand-orange">{fmt(gap, cur)}</p></div>
        {v.funds + v.scholarship > total && <p className="text-xs text-brand-muted">Your funds exceed the estimated cost. Keep a margin for unexpected expenses.</p>}
      </div>
      <p className="lg:col-span-2 text-xs text-brand-muted">A planning tool, not a visa financial-capacity assessment or a loan offer. Do not count scholarships you have not been awarded. No currency conversion is applied.</p>
    </div>
  );
};
