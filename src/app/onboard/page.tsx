import { CheckCircle2, Shield, TrendingUp, Users, Zap } from 'lucide-react'
import { OnboardForm } from './OnboardForm'

export default function OnboardPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-800/50 dark:bg-brand-950/50 dark:text-brand-400">
          <Zap className="size-3" />
          For Creators
        </div>
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">
          List yourself on Creatorpedia
        </h1>
        <p className="text-sm text-muted-foreground">
          Get discovered by India&apos;s top D2C brands, agencies, and performance marketers.
          Your verified profile puts you in front of the right decision-makers.
        </p>
      </div>

      {/* Benefits */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2">
        {[
          {
            icon: Users,
            title: 'Get inbound brand deals',
            body: 'Brands search Creatorpedia before they reach out. A verified profile means more direct deal enquiries.',
          },
          {
            icon: TrendingUp,
            title: 'Control your pricing narrative',
            body: 'Set your own pricing tier and rates. Stop getting lowballed — let brands see your real rates.',
          },
          {
            icon: Shield,
            title: 'Data you control',
            body: 'You choose what to show. OAuth connection means only you can authorise access to your private metrics.',
          },
          {
            icon: CheckCircle2,
            title: 'Verified badge on your profile',
            body: 'Creator-verified profiles rank higher in search and show a Verified badge that builds brand trust.',
          },
        ].map((b) => (
          <div key={b.title} className="rounded-xl border border-border p-4">
            <b.icon className="mb-2 size-5 text-brand-600" />
            <h3 className="mb-1 text-sm font-semibold">{b.title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{b.body}</p>
          </div>
        ))}
      </div>

      {/* Onboarding form */}
      <OnboardForm />

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Already indexed on Creatorpedia?{' '}
        <a href="mailto:hello@creatorpedia.in" className="underline hover:text-foreground">
          Claim your profile →
        </a>
      </p>
    </div>
  )
}
