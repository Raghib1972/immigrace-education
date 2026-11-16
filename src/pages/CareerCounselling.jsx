import { CalendarCheck, Check, ClipboardList, MessagesSquare } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import BookingForm from "../components/common/BookingForm";
import SectionHeader from "../components/common/SectionHeader";
import heroImg from "../assets/career/Career Counselling.jpg";
import processImg from "../assets/career/Our Counselling Process.jpg";
import mattersImg from "../assets/career/Why Career Counselling Matters.jpg";

const HOW = [
  { icon: ClipboardList, title: "Share your goals", text: "Fill the short form or take the career assessment first." },
  { icon: CalendarCheck, title: "We schedule a call", text: "A counsellor contacts you on WhatsApp to fix a time that suits you and your family." },
  { icon: MessagesSquare, title: "Get honest guidance", text: "We go through your options, including staying in India, with no pressure to enrol." },
];

const MATTERS = [
  "Decisions made with clarity are easier to stay committed to",
  "Students and parents get on the same page, calmly",
  "You avoid costly switches of course or country later",
  "You hear honest options, including studying in India",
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
          <img src={heroImg} alt="A counsellor talking with a group of students about their options" width="1536" height="1024" className="mt-6 w-full max-w-xl h-auto rounded-3xl shadow-lg border-4 border-white" />
        </div>
        <BookingForm type="career-counselling" source="career-counselling" />
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHeader title="How it works" />
        <img src={processImg} alt="An illustration of a counsellor and a student talking" width="938" height="491" loading="lazy" className="mx-auto mb-8 w-full max-w-md h-auto rounded-2xl shadow-sm" />
        <ol className="grid md:grid-cols-3 gap-5">
          {HOW.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl bg-brand-sky/60 p-6"><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{i + 1}. {title}</h3><p className="mt-1 text-sm text-brand-muted">{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
    <section className="pb-12">
      <div className="wrap grid lg:grid-cols-2 gap-8 items-center">
        <img src={mattersImg} alt="A counsellor comforting a student" width="1536" height="1024" loading="lazy" className="w-full h-auto rounded-3xl shadow-md" />
        <div>
          <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Why career counselling matters</h2>
          <ul className="mt-5 space-y-3">{MATTERS.map((m) => <li key={m} className="flex gap-3 text-brand-ink"><Check className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />{m}</li>)}</ul>
        </div>
      </div>
    </section>
  </>
);
export default CareerCounselling;
