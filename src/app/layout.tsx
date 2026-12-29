import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { GoogleAnalytics } from '@next/third-parties/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Creatorpedia | India\'s Influencer Intelligence Engine',
  description:
    'See which brands India\'s creators work with. Confirmed paid deals and brand mentions, with links to source videos. Built for D2C brands, agencies & performance marketers.',
  keywords: 'influencer marketing India, creator database, brand collaborations, influencer search',
  openGraph: {
    type: 'website',
    siteName: 'The Creatorpedia',
    title: 'The Creatorpedia | India\'s Influencer Intelligence Engine',
    description: 'See which brands India\'s creators work with. Confirmed paid deals and brand mentions, with links to source videos.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'The Creatorpedia' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Creatorpedia | India\'s Influencer Intelligence Engine',
    description: 'See which brands India\'s creators work with. Confirmed paid deals and brand mentions, with links to source videos.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
              <p>© 2026 The Creatorpedia. Built for India&apos;s D2C ecosystem.</p>
              <p>
                Data from public YouTube API. Paid deals marked where disclosed.{' '}
                <a href="mailto:hello@creatorpedia.in" className="underline hover:text-foreground">
                  hello@creatorpedia.in
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link href="/legal" className="hover:text-foreground transition-colors">Data Policy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link href="/refunds" className="hover:text-foreground transition-colors">Refunds</Link>
              <Link href="/onboard" className="hover:text-foreground transition-colors">List Your Profile</Link>
            </div>
          </div>
        </footer>
      </body>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      )}
    </html>
  )
}
