import { useMemo } from "react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import Btn from "../components/common/Button";
import { FAQ_GROUPS, ALL_FAQS } from "../data/faqs";

const FAQs = () => {
  const ld = useMemo(() => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: ALL_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }), []);
  return (
    <>
      <Seo title="FAQs" description="Answers to common questions about career guidance, studying abroad, English tests and payments." jsonLd={ld} />
      <section className="hero-wash"><div className="wrap pt-5 pb-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Resources" }, { label: "FAQs" }]} />
        <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Frequently asked questions</h1>
        <p className="mt-3 max-w-2xl t-lead text-brand-ink">Straight answers on careers, studying abroad, tests and payments.</p>
        <nav aria-label="FAQ topics" className="mt-5 flex flex-wrap gap-2">{FAQ_GROUPS.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-brand-ink hover:border-brand-blue/50">{g.title}</a>)}</nav>
      </div></section>
      <section className="section"><div className="wrap max-w-3xl space-y-10">
        {FAQ_GROUPS.map((g) => <div key={g.id} id={g.id} className="scroll-mt-24"><h2 className="text-xl font-extrabold text-brand-navy mb-4">{g.title}</h2><Accordion items={g.items} /></div>)}
      </div></section>
      <section className="bg-brand-peach/70"><div className="wrap py-10 flex flex-col md:flex-row items-center justify-between gap-5">
        <div><h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Still have a question?</h2><p className="mt-2 text-brand-ink">Ask us directly. It's free and there's no pressure.</p></div>
        <Btn to="/contact" variant="navy" size="lg" arrow>Contact Us</Btn>
      </div></section>
    </>
  );
};
export default FAQs;
