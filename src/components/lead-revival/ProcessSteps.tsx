'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { steps } from '@/lib/lead-revival';
import { cn } from '@/lib/utils';

/**
 * Interactive process visualization.
 * - Desktop (lg+): horizontal track; click/focus a step to see its detail below.
 * - Mobile: vertical timeline with every step expanded.
 */
export function ProcessSteps() {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <div>
      {/* Desktop horizontal */}
      <div className="hidden lg:block">
        <ol className="relative grid grid-cols-4 gap-6" role="tablist" aria-label="Lead Revival process">
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-6 h-0.5 bg-sand">
            <div
              className="h-full bg-orange transition-all duration-500 ease-out"
              style={{ width: `${(active / (steps.length - 1)) * 100}%` }}
            />
          </div>
          {steps.map((s, i) => {
            const done = i < active;
            const isActive = i === active;
            return (
              <li key={s.n} className="relative flex flex-col items-center text-center" role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`step-tab-${s.n}`}
                  aria-selected={isActive}
                  aria-controls="step-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group flex flex-col items-center gap-4 rounded-2xl p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
                >
                  <span
                    className={cn(
                      'relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-lg font-bold transition-all duration-300',
                      isActive && 'scale-110 border-orange bg-orange text-white shadow-glow',
                      done && 'border-orange bg-white text-orange',
                      !isActive && !done && 'border-sand bg-white text-secondary group-hover:border-orange/50',
                    )}
                  >
                    {done ? <Check size={20} aria-hidden="true" /> : s.n}
                  </span>
                  <span className={cn('font-display text-base font-bold transition-colors', isActive ? 'text-navy' : 'text-body')}>
                    {s.title}
                  </span>
                </button>
                <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-body">{s.body}</p>
              </li>
            );
          })}
        </ol>

        <div
          id="step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${current.n}`}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-sand bg-white p-6 shadow-card"
        >
          <p className="text-xs font-semibold uppercase tracking-micro text-orange-600">
            Step {current.n} &middot; What happens
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {current.detail.map((d) => (
              <li key={d} className="flex items-start gap-2 text-sm leading-relaxed text-body">
                <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile / tablet vertical timeline */}
      <ol className="relative space-y-8 border-l-2 border-sand pl-8 lg:hidden">
        {steps.map((s) => (
          <li key={s.n} className="relative">
            <span className="absolute -left-[3.15rem] flex h-10 w-10 items-center justify-center rounded-full border-2 border-orange bg-white font-display font-bold text-orange">
              {s.n}
            </span>
            <h3 className="font-display text-lg font-bold text-navy">{s.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{s.body}</p>
            <ul className="mt-3 space-y-2">
              {s.detail.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-body">
                  <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
