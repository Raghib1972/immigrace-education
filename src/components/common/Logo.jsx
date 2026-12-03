import { Link } from "react-router-dom";

// Orbit mark: orange orbit ring around a small person ("i"), as in the approved design.
const OrbitMark = ({ className = "" }) => (
  <svg viewBox="0 0 64 48" className={className} aria-hidden="true" focusable="false">
    <ellipse cx="32" cy="24" rx="27" ry="12" transform="rotate(-24 32 24)" fill="none" stroke="#F26B2A" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="128 14" />
    <circle cx="26" cy="15" r="4.4" fill="#F26B2A" />
    <path d="M26 22.5 C 25 29, 26 33, 30 36" fill="none" stroke="#2347D0" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

const Logo = ({ light = false }) => (
  <Link to="/" className="inline-flex items-center gap-2 leading-none" aria-label="Immigrace Education home">
    <OrbitMark className="w-12 h-9 sm:w-14 sm:h-10 shrink-0" />
    <span>
      <span className={`block text-[1.45rem] sm:text-[1.6rem] font-extrabold tracking-tight ${light ? "text-white" : "text-brand-navy"}`}>IMMIGRACE</span>
      <span className={`block mt-0.5 text-[10px] font-bold tracking-[0.42em] ${light ? "text-white/75" : "text-brand-navy"}`}>EDUCATION</span>
    </span>
  </Link>
);
export default Logo;
