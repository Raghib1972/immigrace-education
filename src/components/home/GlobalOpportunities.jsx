import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import australia from "../../assets/countries/australia.jpg";
import { COUNTRIES } from "../../data/homeData";

const CountryCard = ({ img, flag, title, text, cta, to, gradient }) => (
  <article className="rounded-2xl bg-white shadow-sm border border-slate-100 overflow-hidden flex flex-col">
    <div className={`relative h-36 sm:h-40 ${gradient || ""}`}>
      {img && <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />}
      <span className="absolute left-3 bottom-[-14px] w-9 h-9 rounded-full bg-white shadow grid place-items-center text-xl" aria-hidden="true">{flag}</span>
    </div>
    <div className="p-4 pt-6 flex flex-col flex-1">
      <h3 className="font-extrabold text-brand-navy">{title}</h3>
      <p className="text-sm text-brand-muted mt-1 flex-1">{text}</p>
      <Link to={to} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue/40 text-brand-blue px-3 py-2 text-sm font-semibold hover:bg-brand-sky">
        {cta}<ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </article>
);

const GlobalOpportunities = () => (
  <section className="section" aria-labelledby="global-h">
    <div className="wrap">
      <div className="rounded-3xl bg-brand-sky/70 p-5 sm:p-8 lg:p-10 grid lg:grid-cols-[0.8fr_2fr] gap-8 items-center">
        <div>
          <h2 id="global-h" className="t-h2 font-extrabold text-brand-navy tracking-tight leading-tight">Explore Global Opportunities</h2>
          <p className="mt-3 text-brand-ink">
            Start with Australia and New Zealand: our detailed guidance, resources and expert support. More countries coming soon.
          </p>
        </div>
        <div className="grid sm:grid-cols-[1fr_1fr_1.1fr] gap-4">
          <CountryCard img={australia} flag="🇦🇺" title="Study in Australia" text="World-class education, diverse opportunities." cta="Explore Australia" to="/study-abroad/australia" />
          <CountryCard gradient="bg-gradient-to-br from-teal-500 via-sky-600 to-brand-navy" flag="🇳🇿" title="Study in New Zealand" text="Quality education and a welcoming environment." cta="Explore New Zealand" to="/study-abroad/new-zealand" />
          <div className="grid grid-cols-2 gap-3">
            {COUNTRIES.map((c) => (
              <Link key={c.name} to={`/study-abroad/${{ Canada: "canada", USA: "united-states", UK: "united-kingdom", Germany: "germany" }[c.name]}`}
                    className="rounded-xl bg-white border border-slate-100 p-3 text-center hover:shadow-md transition-shadow">
                <span className="text-xl" aria-hidden="true">{c.flag}</span>
                <span className="block text-sm font-bold text-brand-navy mt-1">{c.name}</span>
                <span className="mt-1 inline-block rounded bg-slate-100 text-[11px] text-brand-muted px-2 py-0.5">Coming Soon</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default GlobalOpportunities;
