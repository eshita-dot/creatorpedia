import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

const BASE_URL = 'https://creatorpedia.in'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient()

  const [{ data: creators }, { data: brands }] = await Promise.all([
    supabase.from('creators').select('handle, updated_at').order('updated_at', { ascending: false }).limit(5000),
    supabase.from('brands').select('name, updated_at').order('updated_at', { ascending: false }).limit(2000),
  ])

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL,                    lastModified: new Date(), changeFrequency: 'daily',   priority: 1 },
    { url: `${BASE_URL}/search`,        lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE_URL}/early-access`,  lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE_URL}/pricing`,       lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about`,         lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/legal`,         lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/terms`,         lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/refunds`,       lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ]

  const creatorPages: MetadataRoute.Sitemap = (creators ?? []).map(c => ({
    url: `${BASE_URL}/creator/${c.handle}`,
    lastModified: c.updated_at ? new Date(c.updated_at) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  function brandSlug(name: string): string {
    return name
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }

  const brandPages: MetadataRoute.Sitemap = (brands ?? []).map(b => ({
    url: `${BASE_URL}/brand/${brandSlug(b.name)}`,
    lastModified: b.updated_at ? new Date(b.updated_at) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.75,
  }))

  return [...staticPages, ...creatorPages, ...brandPages]
}
