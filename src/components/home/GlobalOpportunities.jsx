import CountryCard from "../study/CountryCard";
import { COUNTRY_LIST } from "../../data/countries";

const GlobalOpportunities = () => (
  <section className="section" aria-labelledby="global-h">
    <div className="wrap">
      <div className="rounded-3xl bg-brand-sky/70 p-5 sm:p-8 lg:p-10 grid lg:grid-cols-[0.8fr_2fr] gap-8 items-center">
        <div>
          <h2 id="global-h" className="t-h2 font-extrabold text-brand-navy tracking-tight leading-tight">Explore Global Opportunities</h2>
          <p className="mt-3 text-brand-ink">
            Detailed guides for Australia, New Zealand, Canada, the USA, the UK and Germany: costs, requirements, visa steps and expert support.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {COUNTRY_LIST.map((c) => (
            <CountryCard key={c.slug} id={c.slug} name={c.name} flag={c.flag} blurb={c.tagline} to={`/study-abroad/${c.slug}`} />
          ))}
        </div>
      </div>
    </div>
  </section>
);
export default GlobalOpportunities;
