import { Link } from "react-router-dom";
import logoIcon from "../../assets/logo/immigrace-logo-icon.png";

const Logo = ({ light = false, tagline = true }) => (
  <Link to="/" className="inline-flex items-center gap-2.5 leading-none" aria-label="Immigrace Education home">
    <img src={logoIcon} alt="" width="44" height="44" className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover shadow-sm shrink-0" />
    <span>
      <span className={`block text-[1.6rem] sm:text-[1.75rem] font-extrabold tracking-tight ${light ? "text-white" : "text-brand-navy"}`}>
        IMMIGR<span className="text-brand-orange">A</span>CE
      </span>
      {tagline && (
        <span className={`block mt-1 text-[11px] font-medium ${light ? "text-white/70" : "text-brand-muted"}`}>
          Career. Education. Global Opportunities.
        </span>
      )}
    </span>
  </Link>
);

export default Logo;
