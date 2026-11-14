const SectionHeader = ({ title, subtitle, align = "center", className = "" }) => (
  <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl mb-8 sm:mb-10 ${className}`}>
    <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">{title}</h2>
    {subtitle && <p className="mt-3 text-brand-muted text-sm sm:text-base">{subtitle}</p>}
  </div>
);
export default SectionHeader;
