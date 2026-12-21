import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

/**
 * Clean breadcrumb trail for navigating inside dashboard views.
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="font-medium text-slate-500 hover:text-violet-600 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? 'font-semibold text-navy-900' : 'text-slate-500'}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
