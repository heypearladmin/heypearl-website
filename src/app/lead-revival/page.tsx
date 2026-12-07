import type { Metadata } from 'next';
import { ArrowRight, Check, X, ShieldCheck, Database, MessageSquareText, Repeat, CalendarCheck, Plus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { DatabaseDashboard } from '@/components/lead-revival/DatabaseDashboard';
import { OverflowingCRM } from '@/components/lead-revival/OverflowingCRM';
import { ProcessSteps } from '@/components/lead-revival/ProcessSteps';
import { SubNav } from '@/components/lead-revival/SubNav';
import { LeadForm } from '@/components/lead-revival/LeadForm';
import { CtaTracker } from '@/components/lead-revival/CtaTracker';
import {
  problemScenarios,
  capabilities,
  whyItems,
  comparison,
  audiences,
  responsible,
  faqs,
  leadRevival,
  whatYouGet,
  whatWeNeed,
  differentiators,
  aiAndPeople,
} from '@/lib/lead-revival';
import { site } from '@/lib/site';

const url = `${site.url}${leadRevival.path}`;
const title = 'Lead Revival System for Real Estate Agents | HeyPearl';
const description =
  'Your next client might already be in your database. HeyPearl’s Lead Revival System uses AI-assisted outreach and automated follow-up to help real estate agents, teams and brokerages reconnect with dormant leads — with consent, suppression and human oversight built in.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    url,
    title: 'Your Next Client Might Already Be in Your Database',
    description,
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630, alt: 'HeyPearl Lead Revival System' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Next Client Might Already Be in Your Database',
    description,
    images: ['/images/og-default.jpg'],
  },
};

const capIcons = [Database, MessageSquareText, Repeat, CalendarCheck];

const sectionCls = 'scroll-mt-32 sm:scroll-mt-36 py-20 sm:py-28';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: leadRevival.service,
    serviceType: 'Real estate database reactivation and lead follow-up',
    description,
    url,
    provider: { '@id': 'https://www.heypearl.io/#organization' },
    audience: { '@type': 'Audience', audienceType: 'Real estate agents, teams and brokerages' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function LeadRevivalPage() {
  return (
    <>
      <SubNav />
      <CtaTracker />

      {/* 1 — HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-cream pb-20 pt-12 sm:pb-28 sm:pt-16" aria-labelledby="hero-heading">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aurora" />
        <Container size="xl" className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <Eyebrow tone="orange">Lead Revival System &middot; for real estate</Eyebrow>
              <h1 id="hero-heading" className="mt-5 font-display text-[clamp(2.25rem,5.2vw,4rem)] font-bold leading-[1.05] tracking-tight text-navy">
                Your Next Client Might Already Be in Your Database.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
                You&rsquo;ve already invested time and money generating leads. Now it&rsquo;s time to do something with them.
                HeyPearl&rsquo;s Lead Revival System helps real estate professionals reconnect with dormant leads, restart
                conversations, and uncover new opportunities using AI-powered outreach and automation.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="#how-it-works" size="lg" withArrow className="w-full sm:w-auto">
                  See How Lead Revival Works
                </LinkButton>
                <LinkButton href={leadRevival.formAnchor} variant="secondary" size="lg" className="w-full sm:w-auto">
                  Book a Strategy Call
                </LinkButton>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm text-body">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                Consent-aware, suppression-aware and human-supervised &mdash; never a blast to your whole list.
              </p>
            </div>
            <div className="lg:col-span-6">
              <DatabaseDashboard />
            </div>
          </div>
        </Container>
      </section>

      {/* 2 — PROBLEM */}
      <section id="problem" className={`${sectionCls} bg-white`} aria-labelledby="problem-heading">
        <Container size="xl">
          <div className="grid items-start gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>The problem</Eyebrow>
                <h2 id="problem-heading" className="mt-4 font-display text-display-md text-navy">
                  You&rsquo;re Sitting on a Database Full of Potential Clients.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
                  Every contact in your CRM cost you something to get &mdash; ad spend, open-house hours, referrals, a sign in
                  the yard. Most of them aren&rsquo;t gone. They&rsquo;re just waiting for someone to follow up.
                </p>
              </Reveal>
              <ul className="mt-10 space-y-4">
                {problemScenarios.map((s, i) => (
                  <li key={s.title}>
                    <Reveal delay={i * 0.05}>
                      <div className="flex gap-4 rounded-2xl border border-sand bg-surface p-5">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 font-display text-xs font-bold text-orange-600" aria-hidden="true">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-navy">{s.title}</h3>
                          <p className="mt-1 text-[0.95rem] leading-relaxed text-body">{s.body}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Reveal>
                <p className="mt-8 max-w-2xl border-l-4 border-orange pl-5 font-display text-xl font-semibold leading-snug text-navy">
                  Circumstances change. A contact who wasn&rsquo;t ready last year may be ready now &mdash; and the agent who
                  reaches out first is usually the one they remember.
                </p>
                <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-body">
                  One honest caveat: not every old contact can be contacted. Consent, opt-outs and Do Not Contact rules decide who
                  you can reach and how &mdash; which is why the first step is an audit, not a blast.
                </p>
              </Reveal>
            </div>
            <div className="lg:sticky lg:top-44 lg:col-span-5">
              <Reveal>
                <OverflowingCRM />
                <p className="mt-8 text-xs text-secondary">Illustrative sample data for demonstration only.</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3 — SOLUTION */}
      <section id="solution" className={`${sectionCls} bg-cream`} aria-labelledby="solution-heading">
        <Container size="xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow tone="orange">The solution</Eyebrow>
              <h2 id="solution-heading" className="mt-4 font-display text-display-md text-navy">
                Meet Your AI-Powered Lead Revival System.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-body">
                Think of it as a patient, organized assistant for your database. It helps you systematically revisit the people
                you already know, start conversations, keep following up, and hand the interested ones to you.
              </p>
            </div>
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {capabilities.map((c, i) => {
              const Icon = capIcons[i];
              return (
                <li key={c.key}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <article className="h-full rounded-2xl border border-sand bg-white p-7 shadow-card transition-shadow hover:shadow-lift">
                      <div className="flex items-center gap-4">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <p className="text-xs font-semibold uppercase tracking-micro text-secondary">0{i + 1}</p>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-navy">{c.title}</h3>
                      <p className="mt-2 leading-relaxed text-body">{c.body}</p>
                      <ul className="mt-5 space-y-2 border-t border-divider pt-5">
                        {c.points.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm text-body">
                            <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <Reveal>
            <div className="mt-10 grid gap-5 rounded-2xl border border-sand bg-white p-7 shadow-card md:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">What the AI helps with</h3>
                <ul className="mt-4 space-y-2">
                  {aiAndPeople.ai.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-body">
                      <Check size={16} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-navy">What people still do</h3>
                <ul className="mt-4 space-y-2">
                  {aiAndPeople.people.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-body">
                      <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <div className="mt-12 text-center">
            <LinkButton href={leadRevival.formAnchor} size="lg" withArrow>Book Your Lead Revival Strategy Call</LinkButton>
          </div>
        </Container>
      </section>

      {/* 4 — HOW IT WORKS */}
      <section id="how-it-works" className={`${sectionCls} bg-white`} aria-labelledby="how-heading">
        <Container size="xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>How it works</Eyebrow>
              <h2 id="how-heading" className="mt-4 font-display text-display-md text-navy">
                From Forgotten Contacts to Fresh Opportunities.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14">
            <ProcessSteps />
          </div>

          <div className="mt-20 grid gap-6 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-sand bg-surface p-7">
                <h3 className="font-display text-xl font-bold text-navy">What you get</h3>
                <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                  {whatYouGet.map((g) => (
                    <li key={g.title}>
                      <p className="font-display text-base font-bold text-navy">{g.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-body">{g.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-2" delay={0.08}>
              <div className="h-full rounded-2xl bg-navy p-7 text-white">
                <h3 className="font-display text-xl font-bold text-white">What we need from you</h3>
                <ul className="mt-5 space-y-3">
                  {whatWeNeed.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-sm leading-relaxed text-white/85">
                      <Check size={16} className="mt-0.5 shrink-0 text-green-300" aria-hidden="true" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-body">
            Your audit may show that only part of your database can be contacted. That&rsquo;s valuable to know before you spend
            another dollar on outreach &mdash; and we don&rsquo;t promise any number of replies, appointments or transactions.
          </p>
        </Container>
      </section>

      {/* 5 — WHY HEYPEARL */}
      <section id="why" className={`${sectionCls} bg-navy text-white`} aria-labelledby="why-heading">
        <Container size="xl">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow tone="cream">Why HeyPearl</Eyebrow>
              <h2 id="why-heading" className="mt-4 font-display text-display-md text-white">
                More Than Automation. A Smarter Way to Work Your Database.
              </h2>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={i * 0.04}>
                  <div className="border-t border-white/15 pt-5">
                    <h3 className="font-display text-lg font-bold text-white">{w.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-white/75">{w.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-white/60">
            Integrations and workflow features are configured per client and subject to implementation; nothing here is a
            guarantee of a specific integration or result.
          </p>
        </Container>
      </section>

      {/* 6 — VALUE PROPOSITION */}
      <section id="value" className={`${sectionCls} bg-white`} aria-labelledby="value-heading">
        <Container size="lg">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow tone="orange">The shift</Eyebrow>
              <h2 id="value-heading" className="mt-4 font-display text-display-md text-navy">
                What If Your Next Client Was Already in Your CRM?
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-sand bg-surface p-8">
                <p className="text-xs font-semibold uppercase tracking-micro text-secondary">The traditional approach</p>
                <ul className="mt-6 space-y-4">
                  {comparison.traditional.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-body">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-400">
                        <X size={14} aria-hidden="true" />
                      </span>
                      <span className="sr-only">Traditional: </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl bg-navy p-8 text-white shadow-lift ring-2 ring-orange/70">
                <p className="text-xs font-semibold uppercase tracking-micro text-orange-200">The Lead Revival approach</p>
                <ul className="mt-6 space-y-4">
                  {comparison.revival.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-white/90">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-400/20 text-green-300">
                        <Check size={14} aria-hidden="true" />
                      </span>
                      <span className="sr-only">Lead Revival: </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-lg leading-relaxed text-body">
            You may not need more leads. You may need a better system for working the leads you already have.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-sand bg-white p-7 shadow-card">
                  <h3 className="font-display text-lg font-bold text-navy">{d.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {d.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm leading-relaxed text-body">
                        <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 — WHO */}
      <section id="who" className={`${sectionCls} bg-cream`} aria-labelledby="who-heading">
        <Container size="xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>Who is this for?</Eyebrow>
              <h2 id="who-heading" className="mt-4 font-display text-display-md text-navy">
                Built for Every Size of Real Estate Business.
              </h2>
            </div>
          </Reveal>
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {audiences.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-sand bg-white p-7 shadow-card">
                    <h3 className="font-display text-xl font-bold text-navy">{a.title}</h3>
                    <p className="mt-3 leading-relaxed text-body">{a.body}</p>
                    <ul className="mt-5 space-y-2 border-t border-divider pt-5">
                      {a.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-body">
                          <Check size={16} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* RESPONSIBLE OUTREACH */}
      <section id="responsible" className={`${sectionCls} bg-white`} aria-labelledby="resp-heading">
        <Container size="xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow tone="orange">Responsible outreach</Eyebrow>
              <h2 id="resp-heading" className="mt-4 font-display text-display-sm text-navy">
                Revival done the right way &mdash; with consent, suppression and a human in the loop.
              </h2>
              <p className="mt-5 leading-relaxed text-body">
                Re-engaging a database only works if people want to hear from you. Lead Revival is designed so that AI never
                contacts everyone in a list without regard to consent or applicable regulations. Requirements vary by channel and
                state, and your own compliance practices come first.
              </p>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {responsible.map((r, i) => (
                <li key={r.title}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <div className="h-full rounded-2xl border border-sand bg-surface p-6">
                      <ShieldCheck size={20} className="text-green-500" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-base font-bold text-navy">{r.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-body">{r.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 8 — FAQ */}
      <section id="faq" className={`${sectionCls} bg-cream`} aria-labelledby="faq-heading">
        <Container size="md">
          <Reveal>
            <div className="text-center">
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-heading" className="mt-4 font-display text-display-md text-navy">Questions, answered honestly.</h2>
            </div>
          </Reveal>
          <div className="mt-12 divide-y divide-sand overflow-hidden rounded-2xl border border-sand bg-white shadow-card">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-bold text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={20} className="shrink-0 text-orange transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 9 — FINAL CTA + FORM */}
      <section id="strategy-call" className="scroll-mt-32 bg-navy py-20 text-white sm:scroll-mt-36 sm:py-28" aria-labelledby="cta-heading">
        <Container size="xl">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow tone="cream">Next step</Eyebrow>
              <h2 id="cta-heading" className="mt-4 font-display text-display-md text-white">
                Before You Buy Another Lead, Let&rsquo;s See What You Already Have.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Your database could be one of your most valuable business assets. Let&rsquo;s explore how HeyPearl can help you
                reconnect with the opportunities already inside it.
              </p>
              <p className="mt-6 font-display text-lg font-semibold text-orange-200">
                Let&rsquo;s turn your existing database into a smarter growth opportunity.
              </p>
              <div className="mt-8">
                <a
                  href={site.strategyCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-8 py-4 text-base font-semibold text-white shadow-soft transition-colors hover:bg-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  Book Your Lead Revival Strategy Call <ArrowRight size={18} aria-hidden="true" />
                </a>
                <p className="mt-3 text-sm text-white/60">Opens HeyPearl&rsquo;s scheduling calendar. Prefer to talk first? Call {site.contact.phoneDisplay}.</p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <LeadForm />
            </Reveal>
          </div>
        </Container>
      </section>

      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
    </>
  );
}
