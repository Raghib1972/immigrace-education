
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Btn from "./Button";
import { NAV } from "../../utils/constants";

const linkCls = ({ isActive }) =>
  `relative whitespace-nowrap px-1 py-2 text-sm font-bold transition-colors ${
    isActive
      ? "text-brand-orange"
      : "text-brand-navy hover:text-brand-orange"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [mobileSub, setMobileSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const ref = useRef(null);
  const { pathname } = useLocation();

  // Close menus after navigation
  useEffect(() => {
    setOpen(false);
    setMenu(null);
    setMobileSub(null);
  }, [pathname]);

  // Header scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Outside click and Escape
  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setMenu(null);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenu(null);
        setOpen(false);
        setMobileSub(null);
      }
    };

    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock background scrolling while drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mobile / Tablet Drawer using React Portal
  const mobileDrawer = open
    ? createPortal(
        <div
          className="fixed inset-0 w-full h-[100dvh] bg-white overflow-y-auto overscroll-contain"
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100dvh",
            zIndex: 999999,
            backgroundColor: "#ffffff",
            isolation: "isolate",
            WebkitOverflowScrolling: "touch",
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
        >
          {/* Drawer Header */}
          <div className="wrap flex items-center justify-between h-16 md:h-[68px] border-b border-slate-100">
            <div className="shrink-0">
              <Logo />
            </div>

            <button
              type="button"
              className="w-10 h-10 grid place-items-center rounded-lg text-brand-navy hover:bg-brand-sky"
              onClick={() => {
                setOpen(false);
                setMobileSub(null);
              }}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav
            className="wrap py-4 pb-10"
            aria-label="Mobile Navigation"
          >
            {NAV.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="border-b border-slate-100"
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-3 py-4 text-base sm:text-lg font-semibold text-brand-navy"
                    aria-expanded={mobileSub === item.label}
                    onClick={() =>
                      setMobileSub(
                        mobileSub === item.label ? null : item.label
                      )
                    }
                  >
                    <span>{item.label}</span>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        mobileSub === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileSub === item.label && (
                    <div className="pb-3 pl-2">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={() => {
                            setOpen(false);
                            setMobileSub(null);
                          }}
                          className="block py-2.5 px-3 rounded-lg text-sm sm:text-base text-brand-ink hover:bg-brand-sky transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block py-4 text-base sm:text-lg font-semibold border-b border-slate-100 transition-colors ${
                      isActive
                        ? "text-brand-orange"
                        : "text-brand-navy hover:text-brand-orange"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}

            {/* CTA Buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3">
              <Btn
                to="/free-study-abroad-counselling"
                variant="orange"
                size="lg"
              >
                <CalendarDays className="w-5 h-5" />
                Talk to Us
              </Btn>

              <Btn
                to="/free-trial"
                variant="outline"
                size="lg"
              >
                Start 5-Day Free Trial
              </Btn>
            </div>
          </nav>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header
        ref={ref}
        className={`fixed top-0 inset-x-0 z-[100] w-full bg-white border-b transition-shadow ${
          scrolled
            ? "border-slate-200 shadow-sm"
            : "border-transparent"
        }`}
      >
        <div className="wrap flex items-center justify-between gap-3 min-w-0 h-16 md:h-[68px] xl:h-[72px]">

          {/* Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex flex-1 min-w-0 items-center justify-center gap-3 2xl:gap-5"
            aria-label="Main Navigation"
          >
            {NAV.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 whitespace-nowrap px-1 py-2 text-sm font-bold text-brand-navy hover:text-brand-orange transition-colors"
                    aria-expanded={menu === item.label}
                    aria-haspopup="true"
                    onClick={() =>
                      setMenu(menu === item.label ? null : item.label)
                    }
                  >
                    {item.label}

                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        menu === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop Dropdown - 2 Columns */}
                  {menu === item.label && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-[110]">
                      <div className="w-[480px] max-w-[90vw] rounded-xl bg-white border border-slate-200 shadow-xl p-3">
                        <div className="grid grid-cols-2 gap-1.5">
                          {item.children.map((c) => (
                            <Link
                              key={c.to}
                              to={c.to}
                              className="block min-w-0 rounded-lg px-3 py-2 hover:bg-brand-sky transition-colors"
                            >
                              <span className="block text-[13px] font-semibold text-brand-navy leading-5">
                                {c.label}
                              </span>

                              <span className="block text-[11px] text-brand-muted leading-4 mt-0.5">
                                {c.desc}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={linkCls}
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center shrink-0">
            <Btn
              to="/free-study-abroad-counselling"
              variant="orange"
              size="sm"
              className="!rounded-xl !px-4 2xl:!px-5 !py-2.5 whitespace-nowrap"
            >
              <CalendarDays className="w-4 h-4" />
              Talk to Us
            </Btn>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            className="xl:hidden shrink-0 w-10 h-10 grid place-items-center rounded-lg text-brand-navy hover:bg-brand-sky transition-colors"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Portal Drawer - Outside Header */}
      {mobileDrawer}
    </>
  );
};

export default Navbar;
