export const metadata = {
  title: 'Refund Policy — The Creatorpedia',
}

export default function RefundsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight">Refund &amp; Cancellation Policy</h1>
      <p className="mb-10 text-sm text-muted-foreground">Last updated: December 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <p>
            This policy applies to purchases made on The Creatorpedia, operated by Cup of Tea
            (hello@creatorpedia.in), based in India.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Subscription access</h2>
          <p>
            Creatorpedia subscriptions are for a fixed 30-day period. Access begins immediately
            on successful payment. Subscriptions do not auto-renew — you will need to manually
            renew at the end of the period.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Refunds</h2>
          <p>
            We offer a full refund within <strong>48 hours</strong> of purchase if you have not
            accessed any paywalled content (creator profiles beyond the free limit, CSV exports).
          </p>
          <p className="mt-2">
            After 48 hours, or once paywalled content has been accessed, refunds are not available.
          </p>
          <p className="mt-2">
            To request a refund, email{' '}
            <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">
              hello@creatorpedia.in
            </a>{' '}
            with your payment receipt. We process refunds within 5–7 business days via the original
            payment method.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Per-profile unlocks</h2>
          <p>
            One-time per-profile unlock payments (₹499) are non-refundable once the profile has
            been viewed, as access is delivered immediately.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Technical issues</h2>
          <p>
            If a technical fault on our end prevented you from accessing content you paid for,
            contact us at{' '}
            <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">
              hello@creatorpedia.in
            </a>{' '}
            and we will make it right.
          </p>
        </section>

      </div>
    </div>
  )
}
