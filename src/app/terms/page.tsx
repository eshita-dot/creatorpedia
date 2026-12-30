export const metadata = {
  title: 'Terms of Service — The Creatorpedia',
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Terms of Service</h1>
      <p className="mb-10 text-sm text-muted-foreground">Last updated: December 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">1. Who operates this service</h2>
          <p>
            The Creatorpedia is operated by Cup of Tea (contact: hello@creatorpedia.in), a marketing
            and strategy studio based in India. By using this platform, you are entering into an
            agreement with Cup of Tea.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">2. What Creatorpedia is</h2>
          <p>
            The Creatorpedia is an influencer intelligence platform that indexes publicly available
            data about Indian creators and their brand collaborations. It is intended for use by
            brands, agencies, and performance marketers for research purposes only.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">3. Use of the platform</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>You may use Creatorpedia for lawful research and business intelligence purposes.</li>
            <li>You may not resell, redistribute, or commercially license the data you access through the platform.</li>
            <li>You may not use the platform to contact creators for unsolicited outreach using data obtained here.</li>
            <li>You may not attempt to scrape, crawl, or bulk-download the platform&apos;s data.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">4. Data accuracy</h2>
          <p>
            Collaboration data is sourced from public videos and may include unconfirmed brand mentions
            alongside confirmed paid deals. We make reasonable efforts to maintain accuracy but do not
            guarantee that the data is complete, current, or error-free. Do not use Creatorpedia data
            as the sole basis for financial decisions.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">5. Subscriptions and payments</h2>
          <p>
            Paid access is processed via Razorpay. Subscriptions are for a fixed 30-day period and
            do not auto-renew. See our{' '}
            <a href="/refunds" className="text-brand-600 underline hover:text-brand-700">Refund Policy</a>
            {' '}for details on cancellations.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">6. Limitation of liability</h2>
          <p>
            Creatorpedia is provided &ldquo;as is&rdquo;. We are not liable for any indirect, incidental,
            or consequential damages arising from your use of the platform or the data it contains.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">7. Governing law</h2>
          <p>
            These terms are governed by the laws of India. Disputes shall be subject to the
            jurisdiction of courts in Mumbai.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">8. Contact</h2>
          <p>
            For any questions about these terms, write to{' '}
            <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">
              hello@creatorpedia.in
            </a>.
          </p>
        </section>

      </div>
    </div>
  )
}
