import { Link } from "react-router-dom";

const Logo = ({ light = false, tagline = true }) => (
  <Link to="/" className="inline-block leading-none">
    <span className={`block text-[1.6rem] sm:text-[1.75rem] font-extrabold tracking-tight ${light ? "text-white" : "text-brand-navy"}`}>
      IMMIGR<span className="text-brand-orange">A</span>CE
    </span>
    {tagline && (
      <span className={`block mt-1 text-[11px] font-medium ${light ? "text-white/70" : "text-brand-muted"}`}>
        Career. Education. Global Opportunities.
      </span>
    )}
  </Link>
);

export default Logo;
