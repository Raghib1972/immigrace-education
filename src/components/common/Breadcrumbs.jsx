import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumbs = ({ items }) => (
  <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-brand-muted">
    <ol className="flex flex-wrap items-center gap-1.5">
      {items.map((it, i) => (
        <li key={it.label} className="flex items-center gap-1.5">
          {it.to ? <Link to={it.to} className="hover:text-brand-blue">{it.label}</Link> : <span className="text-brand-ink" aria-current="page">{it.label}</span>}
          {i < items.length - 1 && <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  </nav>
);
export default Breadcrumbs;
