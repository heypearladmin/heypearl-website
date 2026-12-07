'use client';

import { useEffect, useState } from 'react';
import { navAnchors, leadRevival } from '@/lib/lead-revival';
import { cn } from '@/lib/utils';

/**
 * Sticky in-page navigation with a persistent CTA. Sits directly under the
 * site-wide fixed header (h-20 / sm:h-24) and highlights the section in view.
 */
export function SubNav() {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const ids = navAnchors.map((a) => a.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="sticky top-20 z-40 border-b border-sand bg-white/95 backdrop-blur sm:top-24">
      <div className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
        <nav aria-label="On this page" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navAnchors.map((a) => {
              const isActive = active === a.href.slice(1);
              return (
                <li key={a.href}>
                  <a
                    href={a.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                      isActive ? 'text-navy' : 'text-body hover:text-navy',
                    )}
                  >
                    {a.label}
                    {isActive && <span className="mx-auto mt-0.5 block h-0.5 rounded bg-orange" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="font-display text-sm font-bold text-navy md:hidden">Lead Revival System</p>
        <a
          href={leadRevival.formAnchor}
          className="inline-flex items-center rounded-full bg-orange px-4 py-1.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
        >
          Book a Strategy Call
        </a>
      </div>
    </div>
  );
}
