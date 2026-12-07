'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * CRM-style dashboard mockup for the Lead Revival hero.
 * ALL figures and names are illustrative sample data and are labelled as such
 * in the UI. They are not client results.
 */

const funnel = [
  { label: 'Database contacts', value: '4,200', pct: 100, color: '#8794B4' },
  { label: 'Dormant leads', value: '2,950', pct: 70, color: '#FFC107' },
  { label: 'Reactivated conversations', value: '380', pct: 34, color: '#2563FF' },
  { label: 'Qualified opportunities', value: '64', pct: 18, color: '#22C55E' },
  { label: 'Appointment pipeline', value: '19', pct: 9, color: '#FF6A00' },
] as const;

const rows = [
  { name: 'Sample Contact A.', note: 'Inquired • 7 months ago', status: 'Dormant', tone: 'gold' },
  { name: 'Sample Contact B.', note: 'Replied “maybe in spring”', status: 'Re-engaged', tone: 'blue' },
  { name: 'Sample Contact C.', note: 'Asked about selling', status: 'Qualified', tone: 'green' },
  { name: 'Sample Contact D.', note: 'Time proposed with agent', status: 'Appointment', tone: 'orange' },
  { name: 'Sample Contact E.', note: 'Opted out', status: 'Suppressed', tone: 'gray' },
] as const;

const tones: Record<string, string> = {
  gold: 'bg-[#FFC107]/15 text-[#FFD54F]',
  blue: 'bg-[#2563FF]/20 text-[#9EBBFF]',
  green: 'bg-[#22C55E]/15 text-[#5BDD8E]',
  orange: 'bg-[#FF6A00]/20 text-[#FFB980]',
  gray: 'bg-white/10 text-white/60',
};

export function DatabaseDashboard({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <figure
      className={cn('relative', className)}
      aria-label="Illustrative CRM dashboard showing a database moving from dormant leads to appointments"
    >
      <div className="overflow-hidden rounded-2xl bg-navy text-white shadow-[0_24px_60px_rgba(10,18,36,0.28)] ring-1 ring-white/10">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-ink px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <p className="text-[0.7rem] font-medium tracking-wide text-white/70">Lead Revival &middot; Database Overview</p>
          <span className="rounded-full bg-[#FFC107] px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-navy">
            Illustrative
          </span>
        </div>

        <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-5">
          {/* Funnel */}
          <div className="lg:col-span-3">
            <p className="text-[0.65rem] font-semibold uppercase tracking-micro text-white/60">Database funnel</p>
            <ul className="mt-3 space-y-3">
              {funnel.map((f, i) => (
                <li key={f.label}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-white/80">{f.label}</span>
                    <span className="font-display text-sm font-bold text-white">{f.value}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: f.color }}
                      initial={{ width: reduce ? `${f.pct}%` : 0 }}
                      animate={{ width: `${f.pct}%` }}
                      transition={{ duration: 1, delay: reduce ? 0 : 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Conversation card */}
          <div className="lg:col-span-2">
            <p className="text-[0.65rem] font-semibold uppercase tracking-micro text-white/60">Reactivated conversation</p>
            <div className="mt-3 space-y-2 rounded-xl bg-white/[0.06] p-3 text-xs leading-relaxed ring-1 ring-white/10">
              <p className="max-w-[92%] rounded-lg rounded-tl-sm bg-white/10 px-3 py-2 text-white/85">
                Hi, it&rsquo;s the team at Sample Realty. Is buying a home still on your radar, or has that changed?
              </p>
              <p className="ml-auto max-w-[88%] rounded-lg rounded-tr-sm bg-[#2563FF] px-3 py-2 text-white">
                Actually yes &mdash; we&rsquo;re looking again this spring.
              </p>
              <p className="flex items-center gap-1.5 pt-1 text-[0.65rem] font-medium text-[#5BDD8E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                Flagged interested &middot; routed to agent
              </p>
            </div>
          </div>
        </div>

        {/* Contact table */}
        <div className="border-t border-white/10 px-4 pb-4 pt-3 sm:px-5">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Sample contacts and their status</caption>
            <thead>
              <tr className="text-[0.6rem] uppercase tracking-wider text-white/50">
                <th scope="col" className="py-2 font-medium">Contact</th>
                <th scope="col" className="hidden py-2 font-medium sm:table-cell">Last activity</th>
                <th scope="col" className="py-2 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((r) => (
                <tr key={r.name}>
                  <td className="py-2 font-medium text-white/90">{r.name}</td>
                  <td className="hidden py-2 text-white/60 sm:table-cell">{r.note}</td>
                  <td className="py-2 text-right">
                    <span className={cn('inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-semibold', tones[r.tone])}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-secondary">
        Illustrative sample data for demonstration only. Not actual client results.
      </figcaption>
    </figure>
  );
}
