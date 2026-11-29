import { ADA_DOCS_URL, SITE_COMPANY_NUMBER, SITE_DESCRIPTION, SITE_LEGAL_NAME, SITE_NAME, SITE_URL, absoluteUrl } from './site'
import { category, type CategoryId } from './content/offers'

export type JsonLdValue = string | number | boolean | null | JsonLdObject | JsonLdValue[]
export interface JsonLdObject {
  [key: string]: JsonLdValue | undefined
}
export interface JsonLdGraph extends JsonLdObject {
  '@context': 'https://schema.org'
  '@graph': JsonLdObject[]
}

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#jonathan-arms`
const WEBSITE_ID = `${SITE_URL}/#website`

const organization: JsonLdObject = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  legalName: SITE_LEGAL_NAME,
  identifier: SITE_COMPANY_NUMBER,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: absoluteUrl('/byarms-logo.png') },
  description: SITE_DESCRIPTION,
  founder: { '@id': PERSON_ID },
  knowsAbout: ['Développement de produits logiciels', 'Automatisation par IA', 'AI engineering', 'Claude Code', 'Codex'],
  brand: { '@type': 'Brand', name: 'ADA', url: `${SITE_URL}/ada` },
}

const founder: JsonLdObject = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Jonathan ARMS',
  jobTitle: 'CEO et fondateur',
  image: absoluteUrl('/jonathan-arms.jpg'),
  worksFor: { '@id': ORG_ID },
  url: SITE_URL,
  sameAs: ['https://www.linkedin.com/in/jonathan-arms-senior'],
}

const website: JsonLdObject = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'fr-FR',
  publisher: { '@id': ORG_ID },
}

/** Graphe commun à toutes les pages (layout racine). */
export const siteGraph: JsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [organization, founder, website],
}

export function breadcrumbGraph(items: Array<{ name: string; path: string }>): JsonLdObject {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function pageGraph(items: Array<{ name: string; path: string }>): JsonLdGraph {
  return { '@context': 'https://schema.org', '@graph': [breadcrumbGraph(items)] }
}

/** Schema uses the same catalogue as the visible page; ranges are indicative. */
export function offerGraph(id: CategoryId): JsonLdGraph {
  const c = category(id)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbGraph([{ name: 'Nos offres', path: '/offres' }, { name: c.name, path: c.path }]),
      { '@type': 'Service', '@id': `${SITE_URL}${c.path}#service`, name: `ByARMS ${c.name}`,
        serviceType: c.seoTitle.split(' — ')[0], description: c.result, url: absoluteUrl(c.path),
        provider: { '@id': ORG_ID }, availableLanguage: 'fr',
        offers: c.plans.map(p => ({
          '@type': 'Offer', name: p.name, url: absoluteUrl(`${c.path}#${p.id}`), description: `${p.price}. ${p.note}`,
          priceCurrency: 'EUR',
          priceSpecification: { '@type': p.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
            ...(p.monthly ? { price: p.min, unitText: 'mois' } : { minPrice: p.min, ...(p.max ? { maxPrice: p.max } : {}) }),
            priceCurrency: 'EUR', valueAddedTaxIncluded: false },
        })),
      },
      { '@type': 'FAQPage', mainEntity: c.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }
}

/** Graphe de la page /ada. */
export const adaGraph: JsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/ada#software`,
      name: 'ADA',
      alternateName: 'ADA, AI Engineering OS',
      applicationCategory: 'DeveloperApplication',
      description: 'AI Engineering OS multi-engine : orchestration de Claude Code et Codex, mémoire projet, agents spécialisés et contrôle des exécutions sous supervision humaine.',
      url: absoluteUrl('/ada'),
      softwareHelp: { '@type': 'CreativeWork', url: ADA_DOCS_URL },
      publisher: { '@id': ORG_ID },
    },
    breadcrumbGraph([{ name: 'ADA', path: '/ada' }]),
  ],
}
