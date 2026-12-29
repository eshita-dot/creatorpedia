import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Pricing — The Creatorpedia',
  description: 'Simple pricing for Creatorpedia. Unlock individual creator profiles or get full agency access.',
}

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Simple pricing</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Unlock what you need. No auto-renewals, no surprise charges.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">

        {/* Per-profile */}
        <div className="flex flex-col rounded-2xl border border-border bg-card p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Pay per profile</p>
          <div className="mt-4 flex items-end gap-1.5">
            <span className="text-5xl font-bold tracking-tight">₹499</span>
            <span className="mb-2 text-sm text-muted-foreground">per creator</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Unlock one creator&apos;s full brand history. Access does not expire.
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            {[
              'Full collaboration timeline for that creator',
              'All brand deals (paid, barter, gifted)',
              'Source evidence links',
              'Lifetime access to that profile',
            ].map(f => (
              <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-500" />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] text-muted-foreground">
            Best for occasional lookups. Charge per creator you need to verify.
          </p>
        </div>

        {/* Agency access */}
        <div className="flex flex-col rounded-2xl border-2 border-brand-500 bg-gradient-to-br from-brand-50 to-white p-7 dark:from-brand-950/30 dark:to-transparent relative">
          <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-0.5 text-[10px] font-semibold text-white">
            Early Access
          </span>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Agency access</p>
          <div className="mt-4 flex items-end gap-1.5">
            <span className="text-5xl font-bold tracking-tight">₹1,499</span>
            <span className="mb-2 text-sm text-muted-foreground">/month</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            30-day access. Does not auto-renew — you decide when to renew.
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            {[
              'Unlimited creator lookups',
              'Full brand collaboration history on every profile',
              'Compare up to 4 brands side by side',
              'CSV export for client decks & reports',
              'Weekly data refresh',
              'Early access to new features',
            ].map(f => (
              <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/subscribe"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
          >
            Subscribe for ₹1,499
          </Link>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Not on the list yet?{' '}
            <Link href="/early-access" className="text-brand-600 hover:underline">
              Apply for early access →
            </Link>
          </p>
        </div>

      </div>

      {/* FAQ */}
      <div className="mt-14 space-y-6">
        <h2 className="text-base font-semibold">Common questions</h2>
        <div className="space-y-4 text-sm">
          {[
            {
              q: 'Does the ₹1,499/month plan auto-renew?',
              a: 'No. It is a one-time 30-day purchase. When it expires, you will need to manually subscribe again. No automatic charges.',
            },
            {
              q: 'What is the difference between the two plans?',
              a: 'The ₹499 per-profile plan unlocks a single creator\'s full history permanently. The ₹1,499 plan unlocks every creator on the platform for 30 days — better value if you look up 3+ creators per month.',
            },
            {
              q: 'Can I get a refund?',
              a: 'Agency subscriptions (₹1,499) are eligible for a full refund within 48 hours if you haven\'t used the platform. Per-profile unlocks (₹499) are non-refundable once the profile has been accessed. See our Refund Policy for full details.',
            },
            {
              q: 'Will the price go up?',
              a: 'The current ₹1,499/month rate is an early access price. We plan to increase this to ₹2,999/month at general launch. Early subscribers keep the ₹1,499 rate for as long as they renew continuously.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-border bg-card p-4">
              <p className="font-medium text-foreground">{q}</p>
              <p className="mt-1.5 text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Questions?{' '}
        <a href="mailto:hello@creatorpedia.in" className="text-brand-600 hover:underline">
          hello@creatorpedia.in
        </a>
      </p>
    </div>
  )
}
