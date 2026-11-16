import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Search } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import { SITE, waLink } from "../utils/constants";
import { POSTS, CATEGORIES, readTime, fmtDate } from "../data/blogPosts";

const Card = ({ p, big }) => (
  <Link to={`/blog/${p.slug}`} className={`group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex ${big ? "md:flex-row flex-col md:col-span-3" : "flex-col"}`}>
    {big
      ? <div className="relative md:w-2/5 h-44 md:h-auto"><img src="/images/blog/EducationBlog.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" /></div>
      : <div className="grid place-items-center bg-gradient-to-br from-brand-sky to-brand-lilac t-h1 h-36" aria-hidden="true">{p.emoji}</div>}
    <div className="p-5 sm:p-6 flex flex-col flex-1">
      <span className="text-xs font-bold text-brand-blue">{CATEGORIES[p.category]}</span>
      <h2 className={`mt-1 font-extrabold text-brand-navy leading-snug group-hover:text-brand-blue ${big ? "t-h2" : "text-lg"}`}>{p.title}</h2>
      <p className="mt-2 text-sm text-brand-muted flex-1">{p.excerpt}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-brand-muted"><span>{fmtDate(p.date)}</span><span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{readTime(p)} min read</span></div>
    </div>
  </Link>
);

const Blog = () => {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => POSTS.filter((p) => (cat === "all" || p.category === cat) && (p.title + p.excerpt).toLowerCase().includes(q.trim().toLowerCase())), [cat, q]);
  const showFeatured = cat === "all" && !q && list[0]?.featured;

  return (
    <>
      <Seo title="Blog" description="Practical guides on careers, studying abroad and English tests from the Immigrace team." />
      <section className="hero-wash"><div className="wrap pt-5 pb-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Resources" }, { label: "Blog" }]} />
        <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight">Blog</h1>
        <p className="mt-3 max-w-2xl t-lead text-brand-ink">Practical, honest guides on careers, studying abroad and English tests.</p>
        <div className="mt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {Object.entries(CATEGORIES).map(([k, l]) => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${cat === k ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-ink border-slate-200 hover:border-brand-blue/50"}`}>{l}</button>)}
          </div>
          <label className="relative md:w-72"><span className="sr-only">Search articles</span><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20" /></label>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <p className="sr-only" aria-live="polite">{list.length} articles</p>
        {list.length === 0 ? <p className="text-center text-brand-muted py-10">No articles match your search. <button onClick={() => { setQ(""); setCat("all"); }} className="text-brand-blue font-semibold underline">Clear filters</button></p> : (
          <div className="grid md:grid-cols-3 gap-5">
            {list.map((p, i) => <Card key={p.slug} p={p} big={showFeatured && i === 0} />)}
          </div>
        )}
      </div></section>
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <img src="/images/blog/StayUpdated.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="relative wrap py-12 flex flex-col md:flex-row items-center justify-between gap-5">
          <div><h2 className="t-h2 font-extrabold tracking-tight">Stay updated</h2><p className="mt-2 text-white/85 max-w-xl">Get new guides and rule changes for {SITE.name} students on WhatsApp, or ask a counsellor your question directly.</p></div>
          <Btn href={waLink("Hi Immigrace, please keep me updated with new guides and study abroad news.")} variant="whatsapp" size="lg">Get updates on WhatsApp</Btn>
        </div>
      </section>
    </>
  );
};
export default Blog;
