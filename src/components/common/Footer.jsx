import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { FOOTER_LINKS, SITE, waLink } from "../../utils/constants";

const Footer = () => (
  <footer className="bg-brand-navy text-white/80">
    <div className="wrap py-12 sm:py-16 grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
      <div>
        <Logo light />
        <p className="mt-4 text-sm leading-relaxed max-w-xs">
          Honest guidance to help you discover your path, choose the right education and go wherever it takes you.
        </p>
        <ul className="mt-5 space-y-2 text-sm">
          <li><a className="flex items-center gap-2 hover:text-white" href={SITE.phoneHref}><Phone className="w-4 h-4" />{SITE.phone}</a></li>
          <li><a className="flex items-center gap-2 hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" />Chat on WhatsApp</a></li>
          <li><a className="flex items-center gap-2 hover:text-white" href={`mailto:${SITE.email}`}><Mail className="w-4 h-4" />{SITE.email}</a></li>
        </ul>
      </div>
      {Object.entries(FOOTER_LINKS).map(([title, links]) => (
        <div key={title}>
          <h3 className="text-sm font-bold text-white mb-4">{title}</h3>
          <ul className="space-y-2.5 text-sm">
            {links.map((l) => (<li key={l.to + l.label}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-white/10">
      <div className="wrap py-5 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/60">
        <p>© {new Date().getFullYear()} Immigrace Education. All rights reserved.</p>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:text-white">Privacy</Link>
          <Link to="/terms" className="hover:text-white">Terms</Link>
          <Link to="/refund" className="hover:text-white">Refund Policy</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
