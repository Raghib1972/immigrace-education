import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const variants = {
  primary: "bg-brand-blue text-white hover:bg-brand-blue-dark shadow-sm",
  navy: "bg-brand-navy text-white hover:bg-brand-ink shadow-sm",
  orange: "bg-brand-orange text-white hover:bg-orange-600 shadow-md shadow-orange-500/20",
  outline: "bg-white text-brand-blue border border-brand-blue/50 hover:bg-brand-sky",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1EBE5A]",
  ghost: "text-brand-blue hover:bg-brand-sky",
};
const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm sm:text-base",
  lg: "px-7 py-4 text-base",
};

/** Link-or-button. Use `to` for internal routes, `href` for external. */
const Btn = ({ to, href, variant = "primary", size = "md", arrow = false, className = "", children, ...rest }) => {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[.98] ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (<>{children}{arrow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}</>);
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
};

export default Btn;
