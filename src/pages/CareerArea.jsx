import { Link, useParams } from "react-router-dom";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import NotFound from "./NotFound";
import { AREA_LIST } from "../data/careerData";
import { ICONS } from "../components/career/CareerSections";

const CareerArea = () => {
  const { slug } = useParams();
  const a = AREA_LIST.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const Icon = ICONS[a.icon];
  return (
    <>
      <Seo title={a.name} description={a.summary} />
      <section className={`bg-gradient-to-br ${a.tint} text-white`}>
        <div className="wrap py-10 sm:py-14">
          <div className="[&_*]:!text-white/80"><Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Career Discovery", to: "/career" }, { label: a.name }]} /></div>
          <Icon className="w-12 h-12 mt-6" strokeWidth={1.5} aria-hidden="true" />
          <h1 className="mt-3 t-h1 font-extrabold tracking-tight">{a.name}</h1>
          <p className="mt-3 text-lg text-white/90 max-w-2xl">{a.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid lg:grid-cols-[2fr_1fr] gap-8">
          <div>
            <h2 className="text-xl font-extrabold text-brand-navy">Careers in this area</h2>
            <div className="mt-5 space-y-4">
              {a.careers.map((c) => (
                <article key={c.title} className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex justify-between gap-3"><h3 className="font-extrabold text-brand-navy text-lg">{c.title}</h3><span className="text-xs rounded-full bg-brand-sky text-brand-blue font-semibold px-2.5 py-1 h-fit whitespace-nowrap">Demand: {c.demand}</span></div>
                  <p className="mt-2 text-sm text-brand-muted"><b className="text-brand-ink">Education:</b> {c.education}</p>
                  <p className="mt-1 text-sm text-brand-muted"><b className="text-brand-ink">Global outlook:</b> {c.global}</p>
                </article>
              ))}
            </div>
          </div>
          <aside className="space-y-4">
            <div className="rounded-2xl bg-brand-sky/70 p-5"><h2 className="font-extrabold text-brand-navy">Skills that help</h2><ul className="mt-2 text-sm text-brand-ink list-disc pl-5 space-y-1">{a.skills.map((s) => <li key={s}>{s}</li>)}</ul></div>
            <div className="rounded-2xl bg-brand-peach/80 p-5"><h2 className="font-extrabold text-brand-navy">Is this right for you?</h2><p className="mt-2 text-sm text-brand-ink">Take the free assessment to see how this area compares with the others.</p><Btn to="/career#assessment" variant="navy" className="mt-4 w-full" arrow>Start Assessment</Btn></div>
            <Link to="/career" className="block text-sm font-semibold text-brand-blue hover:underline">Back to Career Discovery</Link>
          </aside>
        </div>
      </section>
    </>
  );
};
export default CareerArea;
