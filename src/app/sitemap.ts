import { MetadataRoute } from 'next'
import { clusters } from '@/data/clusters'
import { allArticles } from '@/data/articles'

const BASE = 'https://happycathub.co.uk'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/advice-hub`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/calm-cat-quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ]

  const clusterPages: MetadataRoute.Sitemap = clusters.map(c => ({
    url: `${BASE}/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const articlePages: MetadataRoute.Sitemap = allArticles.map(a => ({
    url: `${BASE}/${a.clusterSlug}/${a.slug}`,
    lastModified: new Date(a.lastUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...clusterPages, ...articlePages]
}
