import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "./Logo";
import Btn from "./Button";
import { NAV } from "../../utils/constants";

const linkCls = ({ isActive }) =>
  `relative px-1 py-2 text-sm font-medium transition-colors ${isActive ? "text-brand-blue" : "text-brand-ink hover:text-brand-blue"}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);       // mobile drawer
  const [menu, setMenu] = useState(null);        // desktop dropdown label
  const [mobileSub, setMobileSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(null); };
    const onKey = (e) => { if (e.key === "Escape") { setMenu(null); setOpen(false); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header ref={ref} className={`fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-b ${scrolled ? "border-slate-200 shadow-sm" : "border-transparent"}`}>
      <div className="wrap flex items-center justify-between h-16 lg:h-[72px]">
        <Logo />

        {/* Desktop */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="relative" onMouseEnter={() => setMenu(item.label)} onMouseLeave={() => setMenu(null)}>
                <button
                  className="flex items-center gap-1 px-1 py-2 text-sm font-medium text-brand-ink hover:text-brand-blue"
                  aria-expanded={menu === item.label}
                  aria-haspopup="true"
                  onClick={() => setMenu(menu === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menu === item.label ? "rotate-180" : ""}`} />
                </button>
                {menu === item.label && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2">
                    <div className="w-72 rounded-xl bg-white border border-slate-200 shadow-xl p-2">
                      {item.children.map((c) => (
                        <Link key={c.to} to={c.to} className="block rounded-lg px-3 py-2.5 hover:bg-brand-sky">
                          <span className="block text-sm font-semibold text-brand-navy">{c.label}</span>
                          <span className="block text-xs text-brand-muted">{c.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={item.label} to={item.to} className={linkCls}>{item.label}</NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/blog" aria-label="Search articles" className="w-10 h-10 hidden xl:grid place-items-center rounded-full bg-brand-sky text-brand-blue hover:bg-brand-blue hover:text-white transition-colors">
            <Search className="w-4 h-4" />
          </Link>
          <Btn to="/contact" variant="navy" size="sm" arrow><span className="xl:hidden">Free Consultation</span><span className="hidden xl:inline">Book a Free Consultation</span></Btn>
        </div>

        <button className="lg:hidden w-10 h-10 grid place-items-center rounded-lg text-brand-navy hover:bg-brand-sky" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white overflow-y-auto" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex items-center justify-between h-16 border-b border-slate-100">
            <Logo />
            <button className="w-10 h-10 grid place-items-center rounded-lg hover:bg-brand-sky" onClick={() => setOpen(false)} aria-label="Close menu"><X className="w-6 h-6" /></button>
          </div>
          <nav className="wrap py-4" aria-label="Mobile">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-slate-100">
                  <button className="w-full flex items-center justify-between py-4 text-lg font-semibold text-brand-navy" aria-expanded={mobileSub === item.label} onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}>
                    {item.label}
                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileSub === item.label ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSub === item.label && (
                    <div className="pb-3 pl-2">
                      {item.children.map((c) => (
                        <Link key={c.to} to={c.to} className="block py-2.5 text-brand-ink">{c.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} to={item.to} className="block py-4 text-lg font-semibold text-brand-navy border-b border-slate-100">{item.label}</Link>
              )
            )}
            <div className="mt-6 grid gap-3">
              <Btn to="/contact" variant="navy" size="lg" arrow>Book a Free Consultation</Btn>
              <Btn to="/career" variant="outline" size="lg">Take Career Assessment</Btn>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
