import { CalendarCheck, ClipboardList, MessagesSquare } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import BookingForm from "../components/common/BookingForm";
import SectionHeader from "../components/common/SectionHeader";

const HOW = [
  { icon: ClipboardList, title: "Share your goals", text: "Fill the short form or take the career assessment first." },
  { icon: CalendarCheck, title: "We schedule a call", text: "A counsellor contacts you on WhatsApp to fix a time that suits you and your family." },
  { icon: MessagesSquare, title: "Get honest guidance", text: "We go through your options, including staying in India, with no pressure to enrol." },
];

const CareerCounselling = () => (
  <>
    <Seo title="Career Counselling" description="Book a free 1:1 career counselling session with Immigrace. Online or in-person, for students and parents." />
    <section className="hero-wash">
      <div className="wrap py-8 sm:py-12 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
        <div>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Career Discovery", to: "/career" }, { label: "Counselling" }]} />
          <h1 className="mt-6 t-h1 font-extrabold text-brand-navy tracking-tight">Talk to a career counsellor</h1>
          <p className="mt-4 t-lead text-brand-ink max-w-xl">A free first session to understand your interests, discuss your options and plan next steps. Online or in-person, for students and parents.</p>
          <ul className="mt-5 space-y-2 text-brand-ink text-sm">
            <li>Free 1:1 guidance</li><li>Honest advice, not sales pressure</li><li>Covers India and global options</li>
          </ul>
        </div>
        <BookingForm type="career-counselling" source="career-counselling" />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHeader title="How it works" />
        <ol className="grid md:grid-cols-3 gap-5">
          {HOW.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl bg-brand-sky/60 p-6"><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{i + 1}. {title}</h3><p className="mt-1 text-sm text-brand-muted">{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  </>
);
export default CareerCounselling;
