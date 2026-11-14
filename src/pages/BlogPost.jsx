import { Link, useParams } from "react-router-dom";
import { Clock, MessageCircle } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import NotFound from "./NotFound";
import { POSTS, CATEGORIES, readTime, fmtDate } from "../data/blogPosts";
import { SITE } from "../utils/constants";

const BlogPost = () => {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const related = POSTS.filter((x) => x.slug !== p.slug && x.category === p.category).concat(POSTS.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 2);
  const url = `${SITE.url}/blog/${p.slug}`;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, datePublished: p.date, author: { "@type": "Organization", name: "Immigrace" }, publisher: { "@type": "Organization", name: "Immigrace" }, mainEntityOfPage: url };

  return (
    <>
      <Seo title={p.title} description={p.excerpt} jsonLd={ld} />
      <article>
        <header className="hero-wash"><div className="wrap max-w-3xl pt-5 pb-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: CATEGORIES[p.category] }]} />
          <h1 className="mt-8 t-h1 font-extrabold text-brand-navy tracking-tight leading-tight">{p.title}</h1>
          <p className="mt-3 t-lead text-brand-ink">{p.excerpt}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 text-sm text-brand-muted"><span>By the Immigrace team</span><span>{fmtDate(p.date)}</span><span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" />{readTime(p)} min read</span></p>
        </div></header>

        <div className="wrap max-w-3xl py-10">
          {p.body.map((b, i) => b.t === "h2" ? <h2 key={i} className="mt-9 mb-3 text-xl font-extrabold text-brand-navy">{b.x}</h2>
            : b.t === "ul" ? <ul key={i} className="my-4 space-y-2 list-disc pl-6 text-brand-ink leading-relaxed">{b.x.map((li) => <li key={li}>{li}</li>)}</ul>
            : <p key={i} className="my-4 text-brand-ink leading-relaxed text-[1.05rem]">{b.x}</p>)}

          <div className="mt-10 rounded-2xl bg-brand-peach/70 p-6">
            <h2 className="text-xl font-extrabold text-brand-navy">Next step</h2>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Btn to={p.cta.to} variant="navy" arrow>{p.cta.label}</Btn>
              <Btn href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} variant="outline"><MessageCircle className="w-4 h-4" />Share on WhatsApp</Btn>
            </div>
          </div>
          <p className="mt-6 text-xs text-brand-muted">This article is general guidance and not legal or immigration advice. Rules and fees change, so confirm with official sources before making decisions.</p>
        </div>
      </article>

      <section className="bg-brand-sky/50"><div className="wrap section">
        <h2 className="text-xl font-extrabold text-brand-navy mb-5">Keep reading</h2>
        <div className="grid md:grid-cols-2 gap-5">{related.map((r) => (
          <Link key={r.slug} to={`/blog/${r.slug}`} className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex gap-4"><span className="t-h1" aria-hidden="true">{r.emoji}</span><span><span className="block text-xs font-bold text-brand-blue">{CATEGORIES[r.category]}</span><span className="block font-extrabold text-brand-navy">{r.title}</span></span></Link>
        ))}</div>
      </div></section>
    </>
  );
};
export default BlogPost;
