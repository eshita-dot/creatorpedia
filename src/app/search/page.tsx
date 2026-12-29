export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { formatFollowers, regionLabel } from '@/lib/mock-data'
import { SearchFiltersPanel } from './SearchFiltersPanel'
import { LiveLookup } from '@/components/search/LiveLookup'
import { BrandLink } from './BrandLink'
import type { SearchResult } from '@/types'

const PAGE_SIZE = 50

interface SearchPageProps {
  searchParams: Promise<{
    q?: string
    category?: string
    platform?: string
    region?: string
    tier?: string
    language?: string
    min_followers?: string
    max_followers?: string
    min_er?: string
    available?: string
    verified?: string
    sort?: string
    brand?: string
    page?: string
  }>
}

const PLATFORM_COLORS: Record<string, string> = {
  instagram: 'bg-pink-100 text-pink-700 dark:bg-pink-950/50 dark:text-pink-400',
  youtube:   'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400',
  both:      'bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-400',
}
const TIER_COLORS: Record<string, string> = {
  nano:  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  micro: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400',
  mid:   'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400',
  macro: 'bg-brand-100 text-brand-700 dark:bg-brand-950/50 dark:text-brand-400',
  mega:  'bg-brand-200 text-brand-800 dark:bg-brand-900/60 dark:text-brand-300',
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const p = await searchParams
  const rawQ         = p.q            ?? ''
  // Normalise: strip @, replace & with and, strip apostrophes/accents, collapse spaces
  const q            = rawQ
    .replace(/^@/, '')
    .replace(/&/g, 'and')
    .replace(/['''`]/g, '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const category     = p.category     ?? ''
  const platform     = p.platform     ?? ''
  const region       = p.region       ?? ''
  const tier         = p.tier         ?? ''
  const language     = p.language     ?? ''
  const minFollowers = p.min_followers ?? ''
  const maxFollowers = p.max_followers ?? ''
  const minEr        = p.min_er        ?? ''
  const available    = p.available === '1'
  const verifiedOnly = p.verified  === '1'
  const sort         = p.sort         ?? ''
  const brand        = p.brand        ?? ''
  const page         = Math.max(1, parseInt(p.page ?? '1', 10))

  // Plain-language query extraction — only when no explicit filter is set
  const CATEGORY_KEYWORDS: Record<string, string> = {
    beauty: 'beauty', skincare: 'beauty', makeup: 'beauty', cosmetics: 'beauty',
    fashion: 'fashion', style: 'fashion', clothing: 'fashion', outfit: 'fashion',
    finance: 'finance', financial: 'finance', investing: 'finance', investment: 'finance', money: 'finance', stock: 'finance',
    food: 'food', cooking: 'food', recipe: 'food', chef: 'food', baking: 'food', cuisine: 'food',
    fitness: 'fitness', gym: 'fitness', workout: 'fitness', yoga: 'fitness', health: 'fitness',
    tech: 'tech', technology: 'tech', gadget: 'tech', gadgets: 'tech', review: 'tech', coding: 'tech',
    travel: 'travel', travelling: 'travel', traveling: 'travel', vlog: 'travel', vlogs: 'travel',
    gaming: 'gaming', gamer: 'gaming', gameplay: 'gaming', esports: 'gaming',
    entertainment: 'entertainment', comedy: 'entertainment', memes: 'entertainment',
    lifestyle: 'lifestyle', daily: 'lifestyle',
    parenting: 'parenting', mom: 'parenting', dad: 'parenting', baby: 'parenting', kids: 'parenting',
    automobile: 'automobile', cars: 'automobile', car: 'automobile', bikes: 'automobile', bike: 'automobile', auto: 'automobile',
  }
  const LANGUAGE_KEYWORDS: Record<string, string> = {
    hindi: 'Hindi', english: 'English', tamil: 'Tamil', telugu: 'Telugu',
    kannada: 'Kannada', bengali: 'Bengali', marathi: 'Marathi',
    gujarati: 'Gujarati', punjabi: 'Punjabi', malayalam: 'Malayalam',
  }
  const TIER_KEYWORDS: Record<string, string> = {
    nano: 'nano', micro: 'micro', 'mid-tier': 'mid', 'mid tier': 'mid',
    macro: 'macro', mega: 'mega',
    small: 'micro', big: 'macro', large: 'macro', huge: 'mega',
  }
  const PLATFORM_KEYWORDS: Record<string, string> = {
    instagram: 'instagram', ig: 'instagram', reels: 'instagram', reel: 'instagram',
    youtube: 'youtube', yt: 'youtube', youtuber: 'youtube',
  }

  let effectiveCategory = category
  let effectiveLanguage = language
  let effectiveTier     = tier
  let effectivePlatform = platform
  let textQ = q

  if (q.trim()) {
    const tokens = q.toLowerCase().split(/\s+/)
    for (const token of tokens) {
      if (!effectiveCategory && CATEGORY_KEYWORDS[token]) {
        effectiveCategory = CATEGORY_KEYWORDS[token]
        textQ = textQ.replace(new RegExp(`\\b${token}\\b`, 'i'), '').trim()
      }
      if (!effectiveLanguage && LANGUAGE_KEYWORDS[token]) {
        effectiveLanguage = LANGUAGE_KEYWORDS[token]
        textQ = textQ.replace(new RegExp(`\\b${token}\\b`, 'i'), '').trim()
      }
      if (!effectiveTier && TIER_KEYWORDS[token]) {
        effectiveTier = TIER_KEYWORDS[token]
        textQ = textQ.replace(new RegExp(`\\b${token}\\b`, 'i'), '').trim()
      }
      if (!effectivePlatform && PLATFORM_KEYWORDS[token]) {
        effectivePlatform = PLATFORM_KEYWORDS[token]
        textQ = textQ.replace(new RegExp(`\\b${token}\\b`, 'i'), '').trim()
      }
    }
    // Strip filler words left over after extraction
    textQ = textQ
      .replace(/\b(creators?|influencers?|youtubers?|instagrammers?|in|for|on|with|who|from|and|the|a|an|are|is)\b/gi, '')
      .replace(/\s+/g, ' ').trim()
  }

  const supabase = await createClient()

  // Brand filter: resolve creator IDs before main query
  let brandCreatorIds: string[] | null = null
  if (brand) {
    const { data: matchingBrands } = await supabase
      .from('brands')
      .select('id')
      .ilike('name', `%${brand}%`)

    if (matchingBrands?.length) {
      const { data: matchingCollabs } = await supabase
        .from('collaborations')
        .select('creator_id')
        .in('brand_id', matchingBrands.map(b => b.id))

      brandCreatorIds = matchingCollabs
        ? [...new Set(matchingCollabs.map((c: { creator_id: string }) => c.creator_id))]
        : []
    } else {
      brandCreatorIds = [] // brand name matched nothing — force empty results
    }
  }

  // Build main query with pagination
  let query = supabase
    .from('creators')
    .select(`
      *,
      collaborations ( id, brands ( name ) )
    `)
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)

  // Text search — strip PostgREST-special chars before interpolation
  if (textQ.trim()) {
    const sq = textQ.replace(/[(),]/g, '')
    query = query.or(
      `name.ilike.%${sq}%,handle.ilike.%${sq}%,bio.ilike.%${sq}%,category.ilike.%${sq}%`
    )
  }

  // Filters (use effective* which may have been extracted from plain-language query)
  if (effectiveCategory)     query = query.eq('category', effectiveCategory)
  if (effectiveTier)         query = query.eq('pricing_tier', effectiveTier)
  if (region)                query = query.eq('region', region)
  if (effectiveLanguage)     query = query.contains('languages', [effectiveLanguage])
  if (available)             query = query.eq('available_for_collabs', true)
  if (verifiedOnly)          query = query.eq('verified', true)
  if (minFollowers)          query = query.or(`followers_instagram.gte.${minFollowers},followers_youtube.gte.${minFollowers}`)
  if (maxFollowers) {
    query = query
      .or(`followers_instagram.is.null,followers_instagram.lte.${maxFollowers}`)
      .or(`followers_youtube.is.null,followers_youtube.lte.${maxFollowers}`)
  }
  if (minEr)                 query = query.gte('avg_engagement_rate', Number(minEr))

  if (effectivePlatform && effectivePlatform !== 'both') {
    query = query.or(`platform.eq.${effectivePlatform},platform.eq.both`)
  } else if (effectivePlatform === 'both') {
    query = query.eq('platform', 'both')
  }

  // Brand filter
  if (brandCreatorIds !== null) {
    if (brandCreatorIds.length === 0) {
      // No creators match — skip DB call and return empty
      return renderPage([], q, { category, platform, region, tier, language, minFollowers, maxFollowers, minEr, available, verified: verifiedOnly, sort, brand }, page)
    }
    query = query.in('id', brandCreatorIds)
  }

  // Sort
  if (sort === 'engagement') {
    query = query.order('avg_engagement_rate', { ascending: false, nullsFirst: false })
  } else if (sort === 'recent') {
    query = query.order('created_at', { ascending: false })
  } else if (sort === 'followers') {
    // YouTube-first ingest: rank by YT subscribers, fall back to IG
    query = query
      .order('followers_youtube',   { ascending: false, nullsFirst: false })
      .order('followers_instagram', { ascending: false, nullsFirst: false })
  } else {
    // default: verified first, then largest audience
    query = query
      .order('verified',            { ascending: false })
      .order('followers_youtube',   { ascending: false, nullsFirst: false })
      .order('followers_instagram', { ascending: false, nullsFirst: false })
  }

  const { data: rows, error } = await query
  if (error) console.error('[search] Supabase error:', error)

  let results: SearchResult[] = (rows ?? []).map((c) => {
    const collabs = c.collaborations ?? []
    const recentBrands = [...new Set(
      collabs
        .map((col: { brands: { name: string } | null }) => col.brands?.name)
        .filter(Boolean) as string[]
    )].slice(0, 5)
    return { ...c, recent_brands: recentBrands, collab_count: collabs.length }
  })

  // Client-side sort for collab count (can't do in DB without RPC)
  if (sort === 'collabs') {
    results = results.sort((a, b) => b.collab_count - a.collab_count)
  } else if (sort === 'followers') {
    results = results.sort((a, b) =>
      Math.max(b.followers_youtube ?? 0, b.followers_instagram ?? 0) -
      Math.max(a.followers_youtube ?? 0, a.followers_instagram ?? 0)
    )
  }

  // Check if the query matches a brand — show a banner even when creator results exist
  let brandSuggestion: { name: string; slug: string } | null = null
  if (q.trim()) {
    const { data: matchedBrand } = await supabase
      .from('brands')
      .select('name')
      .ilike('name', `%${q}%`)
      .limit(1)
      .single()
    if (matchedBrand) {
      brandSuggestion = {
        name: matchedBrand.name,
        slug: matchedBrand.name
          .normalize('NFD').replace(/[̀-ͯ]/g, '')
          .toLowerCase()
          .replace(/&/g, 'and')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      }
    }
  }

  return renderPage(results, q, { category, platform, region, tier, language, minFollowers, maxFollowers, minEr, available, verified: verifiedOnly, sort, brand }, page, brandSuggestion)
}

function buildPageUrl(
  q: string,
  filters: { category: string; platform: string; region: string; tier: string; language: string; minFollowers: string; maxFollowers: string; minEr: string; available: boolean; verified: boolean; sort: string; brand: string },
  page: number
): string {
  const params = new URLSearchParams()
  if (q)                    params.set('q', q)
  if (filters.category)     params.set('category', filters.category)
  if (filters.platform)     params.set('platform', filters.platform)
  if (filters.region)       params.set('region', filters.region)
  if (filters.tier)         params.set('tier', filters.tier)
  if (filters.language)     params.set('language', filters.language)
  if (filters.minFollowers) params.set('min_followers', filters.minFollowers)
  if (filters.maxFollowers) params.set('max_followers', filters.maxFollowers)
  if (filters.minEr)        params.set('min_er', filters.minEr)
  if (filters.available)    params.set('available', '1')
  if (filters.verified)     params.set('verified', '1')
  if (filters.sort)         params.set('sort', filters.sort)
  if (filters.brand)        params.set('brand', filters.brand)
  if (page > 1)             params.set('page', String(page))
  return `/search?${params.toString()}`
}

function renderPage(
  results: SearchResult[],
  q: string,
  filters: {
    category: string; platform: string; region: string; tier: string
    language: string; minFollowers: string; maxFollowers: string; minEr: string
    available: boolean; verified: boolean; sort: string; brand: string
  },
  page: number = 1,
  brandSuggestion: { name: string; slug: string } | null = null
) {
  const hasFilters = Object.entries(filters).some(([k, v]) =>
    k !== 'sort' ? Boolean(v) : Boolean(v)
  )
  const hasMore = results.length === PAGE_SIZE
  const prevPage = page > 1 ? page - 1 : null
  const nextPage = hasMore ? page + 1 : null

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <SearchFiltersPanel q={q} {...filters} />

      {/* Brand banner — shown whenever query matches a brand */}
      {brandSuggestion && results.length > 0 && (
        <Link
          href={`/brand/${brandSuggestion.slug}`}
          className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm hover:border-brand-400 hover:bg-brand-100 transition-all dark:border-brand-800 dark:bg-brand-950/30"
        >
          <span className="text-muted-foreground">
            Looking for <span className="font-semibold text-foreground">{brandSuggestion.name}</span> the brand?
          </span>
          <span className="shrink-0 font-semibold text-brand-600 hover:underline">
            View brand intelligence →
          </span>
        </Link>
      )}

      {/* Results summary */}
      <p className="mb-4 text-sm text-muted-foreground">
        {results.length > 0
          ? `${hasMore ? `${PAGE_SIZE}+` : results.length} creator${results.length !== 1 ? 's' : ''}${q ? ` for "${q}"` : ''}${page > 1 ? ` — page ${page}` : ''}`
          : `No creators found${q ? ` for "${q}"` : ''}${hasFilters ? '. Try removing some filters.' : ''}`}
      </p>

      {results.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map((creator) => (
            <Link
              key={creator.id}
              href={`/creator/${creator.handle}`}
              className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 hover:border-brand-300 hover:shadow-sm transition-all"
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                  {creator.name?.charAt(0) ?? '?'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate text-sm font-semibold">{creator.name}</h3>
                    {creator.verified && (
                      <span className="shrink-0 rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
                        Verified
                      </span>
                    )}
                    {creator.available_for_collabs && creator.claim_status === 'claimed' && (
                      <span className="shrink-0 rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700 dark:bg-green-950/50 dark:text-green-400">
                        Open
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">@{creator.handle}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${PLATFORM_COLORS[creator.platform]}`}>
                  {creator.platform === 'both' ? 'IG + YT' : creator.platform === 'instagram' ? 'Instagram' : 'YouTube'}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-md border border-border bg-muted px-2 py-0.5 text-[10px] capitalize">
                  {creator.category}
                </span>
                <span className="rounded-md border border-border bg-muted px-2 py-0.5 text-[10px]">
                  {regionLabel(creator.region)}
                </span>
                {creator.languages?.slice(0, 2).map((l: string) => (
                  <span key={l} className="rounded-md border border-border bg-muted px-2 py-0.5 text-[10px]">
                    {l}
                  </span>
                ))}
                {creator.pricing_tier && (
                  <span className={`rounded-md px-2 py-0.5 text-[10px] font-medium capitalize ${TIER_COLORS[creator.pricing_tier]}`}>
                    {creator.pricing_tier}
                  </span>
                )}
              </div>

              {/* Metrics row */}
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                {creator.followers_instagram && (
                  <span>
                    <span className="font-semibold text-foreground">{formatFollowers(creator.followers_instagram)}</span> IG
                  </span>
                )}
                {creator.followers_youtube && (
                  <span>
                    <span className="font-semibold text-foreground">{formatFollowers(creator.followers_youtube)}</span> YT
                  </span>
                )}
                {creator.avg_views && (
                  <span>
                    <span className="font-semibold text-foreground">{formatFollowers(creator.avg_views)}</span> avg views
                  </span>
                )}
                {creator.avg_engagement_rate && (
                  <span>
                    <span className="font-semibold text-foreground">{creator.avg_engagement_rate}%</span> ER
                  </span>
                )}
                {creator.collab_count > 0 && (
                  <span>
                    <span className="font-semibold text-foreground">{creator.collab_count}</span> {creator.collab_count === 1 ? 'collab' : 'collabs'}
                  </span>
                )}
              </div>

              {/* Rate range (if claimed creator has rates) */}
              {(creator.rate_reel_min || creator.rate_youtube_min) && (
                <div className="flex flex-wrap gap-3 rounded-lg bg-muted/50 px-3 py-2 text-xs">
                  {creator.rate_reel_min && (
                    <span className="text-muted-foreground">
                      Reel: <span className="font-semibold text-foreground">
                        ₹{(creator.rate_reel_min / 1000).toFixed(0)}K
                        {creator.rate_reel_max ? `–₹${(creator.rate_reel_max / 1000).toFixed(0)}K` : '+'}
                      </span>
                    </span>
                  )}
                  {creator.rate_youtube_min && (
                    <span className="text-muted-foreground">
                      YT: <span className="font-semibold text-foreground">
                        ₹{(creator.rate_youtube_min / 1000).toFixed(0)}K
                        {creator.rate_youtube_max ? `–₹${(creator.rate_youtube_max / 1000).toFixed(0)}K` : '+'}
                      </span>
                    </span>
                  )}
                </div>
              )}

              {/* Recent brands */}
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                  {creator.recent_brands.length > 0 ? (
                    <>
                      <span>Worked with:</span>
                      {creator.recent_brands.slice(0, 3).map((b, i) => (
                        <span key={`${b}-${i}`} className="inline-flex items-center gap-1">
                          {i > 0 && <span className="text-border">·</span>}
                          <BrandLink name={b} />
                        </span>
                      ))}
                      {creator.recent_brands.length > 3 && (
                        <span>+{creator.recent_brands.length - 3} more</span>
                      )}
                    </>
                  ) : (
                    <span>No collabs indexed yet</span>
                  )}
                </div>
                <span className="shrink-0 text-[10px] text-brand-600 group-hover:underline">
                  View profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-12 text-center">
          {brandSuggestion ? (
            <>
              <p className="text-sm font-medium">No creator named &ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Did you mean the <strong>{brandSuggestion.name}</strong> brand?
              </p>
              <Link
                href={`/brand/${brandSuggestion.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 transition-colors"
              >
                View {brandSuggestion.name} Brand Intelligence →
              </Link>
            </>
          ) : (
            <>
              <p className="text-sm font-medium">Not in our database yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {q ? 'Checking YouTube right now…' : 'Try a different search term or remove some filters'}
              </p>
              {!q && (
                <Link href="/search" className="mt-4 text-xs text-brand-600 hover:underline">
                  Clear all and start over
                </Link>
              )}
            </>
          )}
        </div>
      )}
      {/* Pagination */}
      {(prevPage || nextPage) && (
        <div className="mt-8 flex items-center justify-center gap-3">
          {prevPage ? (
            <Link
              href={buildPageUrl(q, filters, prevPage)}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
            >
              ← Previous
            </Link>
          ) : (
            <span className="invisible px-4 py-2 text-sm">← Previous</span>
          )}
          <span className="text-sm text-muted-foreground">Page {page}</span>
          {nextPage ? (
            <Link
              href={buildPageUrl(q, filters, nextPage)}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
            >
              Next →
            </Link>
          ) : (
            <span className="invisible px-4 py-2 text-sm">Next →</span>
          )}
        </div>
      )}

      {q && (results.length === 0 || results.every(r => r.platform === 'youtube')) && <LiveLookup query={q} />}
    </div>
  )
}
