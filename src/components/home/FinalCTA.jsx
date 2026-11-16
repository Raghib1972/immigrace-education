import { CalendarCheck, Laptop, Users } from "lucide-react";
import Btn from "../common/Button";

const FinalCTA = () => (
  <section className="relative overflow-hidden bg-brand-peach/70">
    <img src="/images/cta/contact-cta-bg.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-30" />
    <div className="absolute inset-0 bg-gradient-to-r from-brand-peach via-brand-peach/80 to-brand-peach/40" aria-hidden="true" />
    <div className="relative wrap py-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-6">
      <div className="text-center lg:text-left">
        <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Still unsure? That's okay.</h2>
        <p className="mt-2 text-brand-ink">Let's talk about your goals and explore the best options for you.</p>
      </div>
      <div className="flex flex-col items-center lg:items-end gap-4">
        <Btn to="/contact" variant="navy" size="lg" arrow>Book a Free Consultation</Btn>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-brand-muted">
          <li className="flex items-center gap-1.5"><CalendarCheck className="w-4 h-4" />Free 1:1 Guidance</li>
          <li className="flex items-center gap-1.5"><Laptop className="w-4 h-4" />Online or In-person</li>
          <li className="flex items-center gap-1.5"><Users className="w-4 h-4" />For Students &amp; Parents</li>
        </ul>
      </div>
    </div>
  </section>
);
export default FinalCTA;
