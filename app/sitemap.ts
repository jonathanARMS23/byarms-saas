import type { MetadataRoute } from 'next'
import { NEW_GUIDES } from '@/lib/content/guides'
import { absoluteUrl } from '@/lib/site'

const PAGES: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/product-launch', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/ai-operations', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/offres', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/care', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/a-propos', priority: 0.7, changeFrequency: 'monthly' },
  ...NEW_GUIDES.map(g => ({ path: `/guides/${g.slug}`, priority: 0.7, changeFrequency: 'monthly' as const })),
  { path: '/ada', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/confiance', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/diagnostic', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/realisations', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/cas-usage', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/cas-usage/traitement-factures-fournisseurs', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/cas-usage/tri-et-reponse-emails-clients', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/cas-usage/reporting-operationnel-automatise', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/guides', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/guides/combien-coute-un-mvp-saas', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/guides/ai-engineering-os', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/mentions-legales', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/confidentialite', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
    ...(NEW_GUIDES.find(g => `/guides/${g.slug}` === path) ? { lastModified: NEW_GUIDES.find(g => `/guides/${g.slug}` === path)!.updated } : {}),
  }))
}
