import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

/**
 * Displays lightweight navigation breadcrumbs across inner pages.
 * Automatically hides when `?ads=1` focus mode is active.
 */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { search } = useLocation();
  const isAdsFocusMode = new URLSearchParams(search).get("ads") === "1";

  if (isAdsFocusMode || items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />}
            {item.to && !isLast ? (
              <Link to={item.to} className="hover:text-navy transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-navy font-semibold" : ""}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
