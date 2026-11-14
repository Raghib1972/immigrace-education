import { useEffect, useState } from "react";

// Small hook: flips to true after mount so CSS transitions animate from 0 to the value.
const useMounted = (delay = 60) => {
  const [m, setM] = useState(false);
  useEffect(() => { const t = setTimeout(() => setM(true), delay); return () => clearTimeout(t); }, [delay]);
  return m;
};

/** Radar chart. data: [{ label, value (0..1) }] */
export const RadarChart = ({ data, size = 300, color = "#2347D0", className = "" }) => {
  const on = useMounted();
  const c = size / 2, r = size * 0.3, n = data.length;
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v]; };
  const poly = (v) => data.map((d, i) => pt(i, v ?? d.value).join(",")).join(" ");
  return (
    <svg viewBox={`-24 0 ${size + 48} ${size}`} className={`w-full h-auto ${className}`} role="img" aria-label={`Match profile: ${data.map((d) => `${d.label} ${Math.round(d.value * 100)}%`).join(", ")}`}>
      {[0.25, 0.5, 0.75, 1].map((g) => <polygon key={g} points={poly(g)} fill={g === 1 ? "#F5F8FF" : "none"} stroke="#CBD5E8" strokeWidth="1" />)}
      {data.map((_, i) => <line key={i} x1={c} y1={c} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="#DCE4F5" />)}
      <g style={{ transformOrigin: `${c}px ${c}px`, transform: on ? "scale(1)" : "scale(0.05)", opacity: on ? 1 : 0, transition: "transform 900ms cubic-bezier(.2,.8,.2,1), opacity 500ms" }}>
        <polygon points={poly()} fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
        {data.map((d, i) => <circle key={d.label} cx={pt(i, d.value)[0]} cy={pt(i, d.value)[1]} r="4.5" fill="#fff" stroke={color} strokeWidth="2.5" />)}
      </g>
      {data.map((d, i) => { const [x, y] = pt(i, 1.2); const anchor = x < c - 8 ? "end" : x > c + 8 ? "start" : "middle"; return <text key={d.label} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontSize={size * 0.04} fontWeight="600" fill="#1B2A4A">{d.label}</text>; })}
    </svg>
  );
};

/** Semi-circle gauge. value 0..1 */
export const Gauge = ({ value, label, sub, color = "#10A37F", size = 160 }) => {
  const on = useMounted();
  const r = 60, len = Math.PI * r;
  return (
    <div className="relative" style={{ width: size }}>
      <svg viewBox="0 0 150 90" className="w-full h-auto" role="img" aria-label={`${label}: ${Math.round(value * 100)} out of 100`}>
        <path d="M15 80 A60 60 0 0 1 135 80" fill="none" stroke="#E6ECF8" strokeWidth="13" strokeLinecap="round" />
        <path d="M15 80 A60 60 0 0 1 135 80" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={on ? len * (1 - value) : len} style={{ transition: "stroke-dashoffset 1100ms cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center leading-tight"><p className="text-lg font-extrabold text-brand-navy">{label}</p>{sub && <p className="text-[0.7rem] text-brand-muted">{sub}</p>}</div>
    </div>
  );
};

/** Circular progress ring with centre content. value 0..1 */
export const Ring = ({ value, size = 120, stroke = 10, color = "#2347D0", children }) => {
  const on = useMounted();
  const r = (size - stroke) / 2, C = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E6ECF8" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={on ? C * (1 - value) : C} style={{ transition: "stroke-dashoffset 1100ms cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
};

/** Horizontal meter. value 0..1 */
export const Meter = ({ value, color = "bg-brand-blue", label, right, className = "" }) => {
  const on = useMounted(100);
  return (
    <div className={className}>
      {(label || right) && <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-brand-ink">{label}</span><span className="text-brand-muted">{right}</span></div>}
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className={`h-full rounded-full ${color}`} style={{ width: on ? `${Math.max(4, value * 100)}%` : "0%", transition: "width 1000ms cubic-bezier(.2,.8,.2,1)" }} /></div>
    </div>
  );
};

/** Range bar on a shared scale: shows min to max cost. */
export const RangeBar = ({ label, min, max, scale, fmt, color = "bg-brand-blue", solid = false }) => {
  const on = useMounted(100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5"><span className="font-semibold text-brand-ink">{label}</span><span className="text-brand-muted">{solid ? fmt(max) : `${fmt(min)} to ${fmt(max)}`}</span></div>
      <div className="relative h-3 rounded-full bg-slate-100">
        <div className={`absolute top-0 h-3 rounded-full ${color}`} style={{ left: `${(min / scale) * 100}%`, width: on ? `${((max - min) / scale) * 100}%` : "0%", transition: "width 1000ms cubic-bezier(.2,.8,.2,1)" }} />
      </div>
    </div>
  );
};

/** Decorative globe with pulsing pins (Study Abroad hero). */
export const GlobeViz = () => (
  <svg viewBox="0 0 320 320" className="w-full h-auto" aria-hidden="true">
    <defs>
      <radialGradient id="gv" cx="35%" cy="30%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#DCE8FF" /></radialGradient>
      <linearGradient id="gv2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2347D0" /><stop offset="1" stopColor="#0F2557" /></linearGradient>
    </defs>
    <circle cx="160" cy="160" r="128" fill="url(#gv)" stroke="#BFD0F5" strokeWidth="2" />
    <g fill="none" stroke="#9FB6EE" strokeWidth="1.2" opacity=".8">
      <ellipse cx="160" cy="160" rx="128" ry="46" /><ellipse cx="160" cy="160" rx="128" ry="92" />
      <ellipse cx="160" cy="160" rx="46" ry="128" /><ellipse cx="160" cy="160" rx="92" ry="128" /><line x1="32" y1="160" x2="288" y2="160" /><line x1="160" y1="32" x2="160" y2="288" />
    </g>
    <path d="M92 118c10-14 28-20 40-12 8 6 4 16 14 20s22-2 26 8-8 18-20 18-18 10-30 6-12-14-22-20-18-8-8-20z" fill="#C9D8FA" />
    <path d="M196 196c10-4 22 0 26 10s-4 20-14 20-20-8-16-18c1-6 2-10 4-12z" fill="#C9D8FA" />
    <path d="M222 208 Q250 150 168 112" fill="none" stroke="#F26B2A" strokeWidth="2.2" strokeDasharray="5 6" className="dash-flow" />
    {[[222, 208, "Australia", "#2347D0"], [254, 236, "New Zealand", "#10A37F"]].map(([x, y, t, c]) => (
      <g key={t}><circle cx={x} cy={y} r="6" fill={c} /><circle cx={x} cy={y} r="6" fill="none" stroke={c} strokeWidth="2" className="pulse-ring" /></g>
    ))}
    <g className="bob" style={{ "--r": "0deg" }}><rect x="14" y="40" width="108" height="30" rx="15" fill="url(#gv2)" /><text x="68" y="59" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fff">Australia · NZ</text></g>
    <g className="bob" style={{ "--r": "0deg", animationDelay: "-2s" }}><rect x="196" y="262" width="110" height="30" rx="15" fill="#fff" stroke="#BFD0F5" /><text x="251" y="281" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F2557">More coming soon</text></g>
  </svg>
);
