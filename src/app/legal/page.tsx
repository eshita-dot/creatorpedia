export const metadata = {
  title: 'Data Policy — The Creatorpedia',
}

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Data Policy</h1>
      <p className="mb-10 text-sm text-muted-foreground">Last updated: December 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">What data we collect</h2>
          <p>
            Creatorpedia indexes publicly available creator data from two sources:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li><strong>YouTube Data API v3</strong> — public video titles, descriptions, and channel metadata. We collect this for all public videos, not only those with disclosure hashtags. Where a creator has disclosed a paid sponsorship (e.g. #ad, #sponsored), we mark the deal accordingly. Most indexed collaborations do not carry a disclosure tag and are recorded as unconfirmed brand mentions.</li>
            <li><strong>Creator opt-in via OAuth</strong> — creators who claim their profile can connect their Instagram Business or Creator account to share verified metrics directly.</li>
          </ul>
          <p className="mt-2">
            We do not scrape private data, purchase data from brokers, or access any data that is not publicly available or not explicitly authorised by the creator.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">How we use data</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>To display brand collaboration histories for creators indexed from public disclosures.</li>
            <li>To power search and filtering for brand marketing teams.</li>
            <li>We do not sell creator data to third parties.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Creator rights</h2>
          <p>
            If you are a creator indexed on Creatorpedia and wish to update, correct, or remove your profile, you can:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Claim your profile to manage what is displayed.</li>
            <li>Email us at <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">hello@creatorpedia.in</a> to request removal.</li>
          </ul>
          <p className="mt-2">
            Removal requests are processed within 7 business days. Under DPDPA (India&apos;s Digital Personal Data Protection Act), you have the right to access, correct, and erase your personal data.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Customer data</h2>
          <p>
            When you purchase access, we collect the email address you provide at checkout and your
            payment reference number (via Razorpay). We use this solely to verify and restore your
            access. We do not store full card details. Agency names, if provided, are used only to
            tailor your experience and are not shared with third parties.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Cookies &amp; tracking</h2>
          <p>
            We use cookies for session management and paywall access. We also use Google Analytics
            to understand how visitors use the site (pages visited, time on site, referral source).
            Google Analytics does not receive personally identifiable information. You can opt out
            using the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline hover:text-brand-700">
              Google Analytics opt-out browser add-on
            </a>
            . We do not use third-party advertising trackers.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Contact</h2>
          <p>
            For any data or privacy queries, write to{' '}
            <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">
              hello@creatorpedia.in
            </a>.
          </p>
        </section>

      </div>
    </div>
  )
}
