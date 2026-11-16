import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import australia from "../../assets/countries/australia.jpg";
import canada from "../../assets/countries/canada.jpg";
import uk from "../../assets/countries/uk.jpg";
import nz from "../../assets/countries/new-zealand.svg";
import usa from "../../assets/countries/united-states.svg";
import germany from "../../assets/countries/germany.svg";

// One flag/hero image per study-abroad country (keyed by country slug).
export const COUNTRY_IMG = {
  australia,
  "new-zealand": nz,
  canada,
  "united-states": usa,
  "united-kingdom": uk,
  germany,
};
export const COUNTRY_GRADIENT = {
  "new-zealand": "from-teal-500 via-sky-600 to-brand-navy",
  "united-states": "from-blue-700 via-indigo-700 to-brand-navy",
};

export const CountryHero = ({ id, className = "" }) => COUNTRY_IMG[id]
  ? <img src={COUNTRY_IMG[id]} alt="" className={`w-full h-full object-cover ${className}`} />
  : <div className={`w-full h-full bg-gradient-to-br ${COUNTRY_GRADIENT[id] || "from-brand-blue to-brand-navy"} ${className}`} />;

const CountryCard = ({ id, name, flag, blurb, full = true, to }) => (
  <article className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
    <div className="relative h-36"><CountryHero id={id} />
      <span className="absolute left-3 -bottom-3.5 w-9 h-9 rounded-full bg-white shadow grid place-items-center text-xl" aria-hidden="true">{flag}</span>
      {!full && <span className="absolute right-3 top-3 rounded bg-white/90 text-[11px] font-semibold text-brand-muted px-2 py-0.5">Coming Soon</span>}
    </div>
    <div className="p-4 pt-6 flex flex-col flex-1">
      <h3 className="font-extrabold text-brand-navy">Study in {name}</h3>
      <p className="text-sm text-brand-muted mt-1 flex-1">{blurb}</p>
      <Link to={to} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue/40 text-brand-blue px-3 py-2 text-sm font-semibold hover:bg-brand-sky">
        {full ? `Explore ${name}` : "Learn more"}<ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </article>
);
export default CountryCard;
