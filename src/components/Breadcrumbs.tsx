import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          dark ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`transition-colors ${
              dark ? 'hover:text-white' : 'hover:text-slate-950'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={item.label}>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </li>
            <li>
              {item.to && idx < items.length - 1 ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    dark ? 'hover:text-white' : 'hover:text-slate-950'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? 'text-slate-200 font-medium' : 'text-slate-900 font-medium'}>
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
