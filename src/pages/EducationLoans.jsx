import { Link } from "react-router-dom";
import { ArrowRight, BedDouble, BookOpen, HeartPulse, PiggyBank, Plane, School } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import { EmiCalculator, FundingGap } from "../components/test/Calculators";
import { COUNTRY_LIST } from "../data/countries";
import heroImg from "../assets/career/Why Career Counselling Matters.jpg";

const REVIEW = "/free-study-abroad-counselling?intent=loans";
const COSTS = [[School, "Tuition & academic fees"], [BedDouble, "Accommodation & living"], [Plane, "Travel & visa expenses"], [HeartPulse, "Insurance & healthcare"], [BookOpen, "Books & equipment"], [PiggyBank, "Emergency funds"]];
const COMPARE = [["Collateral", "Generally required", "Generally not required"], ["Loan size", "Depends on security and lender assessment", "Depends on profile and lender policy"], ["Interest", "May be lower", "May be higher"], ["Assessment", "Security/property verification may apply", "Income and credit review"], ["Co-applicant", "Often required", "Often required"], ["Key risk", "Pledged asset exposure", "Borrowing cost and affordability"]];
const LENDERS = ["Student academics", "Institution and course", "Co-applicant finances", "Requested amount", "Security and credit profile"];
const DOCS = [["Student", "Identity documents, academic transcripts."], ["University / course", "Admission letter, course-cost estimate."], ["Co-applicant", "Income records."], ["Collateral", "Documents where relevant."]];
const STEPS = ["Understand total study cost, including a contingency.", "Explore confirmed scholarships and family contribution.", "Estimate the remaining funding requirement.", "Compare lender products and terms.", "Prepare documents using the lender's current list.", "Apply, and review the agreement carefully before you sign."];
const FAQ = [
  { q: "Will I pay interest while studying?", a: "Interest may accrue during a moratorium. Check your agreement to see whether it is paid during study or added to the balance." },
  { q: "Does a loan guarantee a student visa?", a: "No. Financial evidence is one of several requirements and is assessed under destination-specific rules." },
  { q: "Can Immigrace guarantee loan approval?", a: "No. Only the lender determines approval, rates and disbursement." },
  { q: "Are calculator results a loan quotation?", a: "No. They are planning estimates, not lender offers." },
];

const EducationLoans = () => (
  <>
    <Seo title="Education Loans for Studying Abroad | EMI & Funding Guide" description="Understand study-abroad education loans, compare secured and unsecured options, estimate EMI and plan funding with Immigrace Education." />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Education Loans" }]} />
      <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.16em] text-brand-orange">IMMIGRACE EDUCATION • EDUCATION FINANCING</p>
          <h1 className="mt-2 text-3xl sm:text-[2.5rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Dream Big. Borrow Wisely. Plan Your Future With Confidence.</h1>
          <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">Studying abroad is a big decision, and financing it deserves just as much thought. Understand education loans, compare funding options, estimate repayments and create a realistic financial plan for your international education.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3"><a href="#compare" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25">Explore Financing Options<ArrowRight className="w-4 h-4" /></a><a href="#emi" className="inline-flex items-center justify-center rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-6 py-3.5 hover:bg-brand-sky">Calculate My Loan EMI</a></div></div>
        <img src={heroImg} alt="A student and counsellor discussing plans" width="1536" height="1024" className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
      </div></div></section>

    <section className="py-10" aria-labelledby="cost-h"><div className="wrap">
      <h2 id="cost-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Your University Fee Is Only One Part of the Picture.</h2>
      <p className="mt-3 text-brand-ink max-w-3xl">Tuition is important, but accommodation, food, insurance, travel, visa costs, learning materials and unexpected expenses can substantially change your financial requirements. Estimate the full cost first; then identify what your family can comfortably contribute.</p>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-4">{COSTS.map(([Icon, t]) => <div key={t} className="flex items-center gap-3 rounded-2xl bg-white border border-slate-100 shadow-sm p-4"><Icon className="w-6 h-6 text-brand-blue shrink-0" /><span className="font-bold text-brand-navy text-sm sm:text-base">{t}</span></div>)}</div>
      <p className="mt-3 text-sm text-brand-muted">Costs vary by course, city and exchange rate.</p>
    </div></section>

    <section id="compare" className="py-10 bg-brand-sky/40 scroll-mt-24" aria-labelledby="cmp-h"><div className="wrap">
      <h2 id="cmp-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Not All Education Loans Work the Same Way.</h2>
      <p className="mt-3 mb-6 text-brand-ink max-w-3xl">Education loans differ in interest rates, collateral requirements, repayment terms, eligible expenses and co-applicant conditions. Neither secured nor unsecured borrowing is automatically the better choice.</p>
      <div role="region" aria-label="Secured and unsecured loans" tabIndex={0} className="overflow-x-auto rounded-2xl bg-white shadow-sm"><table className="w-full text-sm min-w-[560px]"><thead><tr className="bg-brand-navy text-white text-left"><th className="p-3.5">Comparison</th><th className="p-3.5">Secured loan</th><th className="p-3.5">Unsecured loan</th></tr></thead>
        <tbody>{COMPARE.map(([a, b, c]) => <tr key={a} className="border-t border-slate-100"><th scope="row" className="p-3.5 text-left font-bold text-brand-navy">{a}</th><td className="p-3.5 text-brand-muted">{b}</td><td className="p-3.5 text-brand-muted">{c}</td></tr>)}</tbody></table></div>
      <Link to={REVIEW} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Request a Financing Profile Review<ArrowRight className="w-4 h-4" /></Link>
    </div></section>

    <section id="emi" className="py-10 scroll-mt-24" aria-labelledby="emi-h"><div className="wrap">
      <h2 id="emi-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Before You Borrow, Know What Repayment Could Look Like.</h2>
      <p className="mt-3 mb-6 text-brand-ink max-w-3xl">Explore how loan amount, annual interest rate and repayment tenure affect an illustrative monthly instalment. Test scenarios before speaking to a lender.</p>
      <EmiCalculator /><Link to={REVIEW} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Discuss My Repayment Plan<ArrowRight className="w-4 h-4" /></Link>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="mor-h"><div className="wrap max-w-3xl">
      <h2 id="mor-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">When Does Repayment Really Begin?</h2>
      <p className="mt-3 text-brand-ink leading-relaxed">Some education loans defer full EMI payments during study and sometimes afterward. But a repayment holiday does not necessarily mean an interest-free holiday. Depending on the agreement, interest may accrue, be paid during study, or be added to the outstanding balance.</p>
      <p className="mt-3 text-brand-ink leading-relaxed">For example, the eventual balance on a loan for a two-year course can differ significantly depending on whether study-period interest is paid or capitalised. The actual calculation uses your lender's disbursement schedule and terms.</p>
      <Link to="/free-study-abroad-counselling?intent=loans" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Understand My Repayment Timeline<ArrowRight className="w-4 h-4" /></Link>
    </div></section>

    <section className="py-10" aria-labelledby="gap-h"><div className="wrap">
      <h2 id="gap-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Why Borrow More Than You Need?</h2>
      <p className="mt-3 mb-6 text-brand-ink max-w-3xl">Scholarships, grants, family contributions and education loans can form different parts of a single funding plan. Use only confirmed scholarships when calculating the amount still needed.</p>
      <FundingGap /><Link to="/scholarships" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Explore Scholarships & Funding<ArrowRight className="w-4 h-4" /></Link>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="ctry-h"><div className="wrap">
      <h2 id="ctry-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Different Countries. Different Costs. Different Financial Requirements.</h2>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">{COUNTRY_LIST.map((c) => <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="rounded-2xl bg-white shadow-sm hover:shadow-md p-4 text-center transition-shadow"><span className="text-3xl" aria-hidden="true">{c.flag}</span><span className="block mt-1 font-extrabold text-brand-navy">{c.name}</span><span className="block text-xs text-brand-blue font-bold mt-1">See costs</span></Link>)}</div>
      <p className="mt-3 text-sm text-brand-muted">Country-specific figures are verified on each country guide.</p>
    </div></section>

    <section className="py-10" aria-labelledby="len-h"><div className="wrap grid lg:grid-cols-2 gap-8">
      <div><h2 id="len-h" className="text-2xl font-extrabold tracking-tight text-brand-navy">What Do Lenders Usually Look At?</h2>
        <p className="mt-3 text-brand-ink">Requirements vary by lender and product. No checklist guarantees approval.</p><ul className="mt-4 space-y-2">{LENDERS.map((l) => <li key={l} className="rounded-xl bg-white border border-slate-100 px-4 py-2.5 text-sm font-semibold text-brand-navy">{l}</li>)}</ul></div>
      <div><h2 className="text-2xl font-extrabold tracking-tight text-brand-navy">Get Organised Before You Apply.</h2>
        <p className="mt-3 text-brand-ink">Ask your lender for its current exact list. Typical documents include:</p><div className="mt-4 space-y-2">{DOCS.map(([t, d]) => <details key={t} className="rounded-xl bg-white border border-slate-100 p-4"><summary className="cursor-pointer font-bold text-brand-navy">{t}</summary><p className="mt-2 text-sm text-brand-muted">{d}</p></details>)}</div>
        <p className="mt-3 text-xs text-brand-muted">Never share identity, income or bank documents through our public forms.</p></div>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="j-h"><div className="wrap">
      <h2 id="j-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Six Steps Towards a More Informed Funding Decision.</h2>
      <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{STEPS.map((s, i) => <li key={s} className="rounded-2xl bg-white shadow-sm p-5 flex gap-3"><span className="w-8 h-8 rounded-full bg-brand-orange text-white font-extrabold grid place-items-center shrink-0">{i + 1}</span><span className="text-sm text-brand-ink">{s}</span></li>)}</ol>
    </div></section>

    <section className="py-10" aria-labelledby="faq-h"><div className="wrap max-w-3xl"><h2 id="faq-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mb-5">Education loan FAQs</h2><Accordion items={FAQ} /></div></section>
    <section className="bg-brand-navy text-white py-12"><div className="wrap grid lg:grid-cols-[1.3fr_auto] gap-8 items-center"><div><p className="text-xs font-bold tracking-[0.18em] text-orange-300">PLAN WITH CLARITY</p><h2 className="mt-1 text-3xl font-extrabold tracking-tight">The Right Education Plan Starts With the Right Financial Questions.</h2><p className="mt-3 text-white/85 max-w-2xl">Tell us where you want to study, what you plan to pursue and how you're thinking about funding it. We'll help you organise your options and identify sensible next steps to explore.</p></div>
      <Link to={REVIEW} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg">Get My Personalised Funding Review<ArrowRight className="w-4 h-4" /></Link></div></section>
    <StickyCta to={REVIEW} label="Get My Funding Review" />
  </>
);
export default EducationLoans;
