import Link from 'next/link'

export const metadata = {
  title: 'About — The Creatorpedia',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight">About Creatorpedia</h1>
      <p className="mb-10 text-sm text-muted-foreground">India&apos;s influencer intelligence engine</p>

      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">

        <section>
          <p>
            Creatorpedia is a search engine for India&apos;s creator economy. It lets D2C brands,
            agencies, and performance marketers look up any Indian creator and see which brands they
            have worked with, what deal type was disclosed, and when — all from public YouTube data.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Why we built this</h2>
          <p>
            Brand teams were spending hours manually scrolling creator profiles to check past deals.
            Agencies had no fast way to verify whether a creator had worked with a competitor.
            We built Creatorpedia to make that research instant.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">What the data covers</h2>
          <p>
            We index public video data from YouTube&apos;s Data API. Where a creator has disclosed a
            paid sponsorship in a video title or description, we mark that deal as confirmed paid.
            All other brand mentions are recorded as unconfirmed. We cover Indian creators across
            beauty, fashion, finance, food, fitness, tech, travel, gaming, and more.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Built by</h2>
          <p>
            Creatorpedia is built by{' '}
            <a
              href="https://cupoftea.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 underline hover:text-brand-700"
            >
              Cup of Tea
            </a>
            , a marketing and strategy studio based in India.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">Contact</h2>
          <p>
            Questions, feedback, or data removal requests:{' '}
            <a href="mailto:hello@creatorpedia.in" className="text-brand-600 underline hover:text-brand-700">
              hello@creatorpedia.in
            </a>
          </p>
          <p className="mt-2">
            Creators: to claim or update your profile, see{' '}
            <Link href="/onboard" className="text-brand-600 underline hover:text-brand-700">
              List your profile
            </Link>
            .
          </p>
        </section>

      </div>
    </div>
  )
}
