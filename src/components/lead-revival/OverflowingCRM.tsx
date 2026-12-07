import { cn } from '@/lib/utils';

/**
 * "Overflowing CRM" visual for the Problem section. Purely decorative
 * (aria-hidden) — the meaning is carried by the surrounding copy. Sample
 * data only.
 */

const records = [
  { n: 'Sample Contact F.', a: 'Last contacted 214 days ago', t: 'Buyer inquiry' },
  { n: 'Sample Contact G.', a: 'Last contacted 390 days ago', t: 'Seller inquiry' },
  { n: 'Sample Contact H.', a: 'No reply after first call', t: 'Open house' },
  { n: 'Sample Contact J.', a: 'Never contacted', t: 'Web form' },
  { n: 'Sample Contact K.', a: 'Last contacted 121 days ago', t: 'Buyer inquiry' },
  { n: 'Sample Contact L.', a: 'Never contacted', t: 'Referral' },
  { n: 'Sample Contact M.', a: 'Last contacted 302 days ago', t: 'Seller inquiry' },
  { n: 'Sample Contact N.', a: 'No reply after first call', t: 'Web form' },
];

export function OverflowingCRM({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <div className="relative overflow-hidden rounded-2xl border border-sand bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-sand bg-cream px-4 py-3">
          <p className="text-xs font-semibold text-navy">All Contacts</p>
          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[0.65rem] font-bold text-orange-600">
            Unworked contacts &middot; illustrative
          </span>
        </div>
        <ul className="relative max-h-[22rem] divide-y divide-divider overflow-hidden">
          {records.map((r, i) => (
            <li
              key={r.n}
              className="flex items-center justify-between gap-3 px-4 py-3"
              style={{ opacity: 1 - i * 0.075 }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-[0.65rem] font-bold text-navy-400">
                  {r.n.split(' ')[2][0]}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-navy">{r.n}</p>
                  <p className="truncate text-xs text-secondary">{r.t}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-gold-50 px-2.5 py-1 text-[0.65rem] font-semibold text-[#8A6A00]">
                {r.a}
              </span>
            </li>
          ))}
        </ul>
        {/* Fade-out to suggest the list keeps going */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
      </div>
      {/* Stacked "overflow" cards behind */}
      <div className="absolute -bottom-3 left-4 right-4 -z-10 h-10 rounded-b-2xl border border-sand bg-cream" />
      <div className="absolute -bottom-6 left-8 right-8 -z-20 h-10 rounded-b-2xl border border-sand bg-divider" />
    </div>
  );
}
