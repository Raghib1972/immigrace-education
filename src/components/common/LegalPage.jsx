import Seo from "./Seo";
import Breadcrumbs from "./Breadcrumbs";
import { SITE } from "../../utils/constants";

/** sections: [{ heading, intro?, items?: string[], note?: string }] */
const LegalPage = ({ title, updated, intro, sections, bg }) => (
  <>
    <Seo title={title} description={`${title} for Immigrace Education.`} />
    <section className="hero-wash relative overflow-hidden">
      {bg && (<>
        <img src={bg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/30" aria-hidden="true" />
      </>)}
      <div className="relative wrap max-w-3xl pt-5 pb-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: title }]} />
      <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-brand-muted">Last updated: {updated}</p>
    </div></section>
    <section className="py-10"><div className="wrap max-w-3xl">
      {intro && <p className="text-brand-ink leading-relaxed">{intro}</p>}
      {sections.map((s) => (
        <div key={s.heading} className="mt-8">
          <h2 className="t-lead-lg font-extrabold text-brand-navy">{s.heading}</h2>
          {s.intro && <p className="mt-2 text-brand-ink leading-relaxed">{s.intro}</p>}
          {s.items && <ul className="mt-3 list-disc pl-6 space-y-1.5 text-brand-ink">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>}
          {s.note && <p className="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{s.note}</p>}
        </div>
      ))}
      <div className="mt-10 rounded-2xl bg-brand-sky/60 p-5 text-sm text-brand-ink">
        <h2 className="text-lg font-extrabold text-brand-navy">Contact us</h2>
        <p className="mt-2">Questions about this page? Email <a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> or call/WhatsApp <a className="font-semibold underline" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        <p className="mt-1">Address: J-4/57 A, Khirki Extension, Malviya Nagar, New Delhi 110017</p>
      </div>
    </div></section>
  </>
);
export default LegalPage;
