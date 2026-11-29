export const SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://byarms.com'
export const SITE_NAME = 'ByARMS'
export const SITE_LEGAL_NAME = 'ARMS INTERNATIONAL LTD'
export const SITE_COMPANY_NUMBER = '17382099'
export const SITE_TITLE = 'ByARMS — Production numérique augmentée par IA'
export const SITE_DESCRIPTION =
  'Build, AI, Care : création SaaS, web et mobile, automatisation et intégration IA, audit et fiabilisation. Vos ambitions numériques. Notre responsabilité technique.'
export const ADA_DOCS_URL = 'https://ada.byarms.com'

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString()
}
