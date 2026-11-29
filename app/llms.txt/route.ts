import { CATEGORIES } from '@/lib/content/offers'
import { GUIDE_INDEX } from '@/lib/content/guides'
import { SITE_LEGAL_NAME, SITE_COMPANY_NUMBER, absoluteUrl } from '@/lib/site'

export const dynamic = 'force-static'
export function GET() {
  const text = [
    '# ByARMS',
    '',
    `> ByARMS est la marque de ${SITE_LEGAL_NAME} (company number ${SITE_COMPANY_NUMBER}). Production numérique augmentée par intelligence artificielle : Build, AI et Care. CEO et fondateur : Jonathan ARMS. Équipe francophone à Madagascar, collaboration à distance.`,
    '',
    'Ce fichier est un index complémentaire du site public. Les pages liées et les contrats applicables précisent les périmètres et conditions. Les fourchettes sont indicatives et hors taxes ; elles ne sont pas des plafonds pour les projets complexes.',
    '',
    '## Identité et offres',
    `- [À propos de ByARMS](${absoluteUrl('/a-propos')}): marque, société, fondateur et présences publiques.`,
    `- [Catalogue des offres](${absoluteUrl('/offres')}): comparer les six prestations.`,
    ...CATEGORIES.flatMap(c => c.plans.map(p => `- [${p.name}](${absoluteUrl(`${c.path}#${p.id}`)}): ${p.price}. ${p.description} Inclus : ${p.included.join('; ')}. ${p.note}`)),
    '',
    '## Guides',
    ...GUIDE_INDEX.map(g => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.description}`),
    '',
    '## Méthode, preuves et conditions',
    `- [ADA](${absoluteUrl('/ada')}): notre système de production augmenté par IA, sous supervision humaine.`,
    '- [Documentation ADA](https://ada.byarms.com): documentation du système propriétaire.',
    `- [Produits et réalisations](${absoluteUrl('/realisations')}): distinguer produits internes et projets clients autorisés.`,
    `- [Cas d’usage IA](${absoluteUrl('/cas-usage')}): exemples illustratifs, pas des résultats clients garantis.`,
    `- [Nos engagements](${absoluteUrl('/confiance')}): code, données, réception, garanties et conditions contractuelles.`,
    '',
    '## Contact et informations',
    `- [Parler de mon projet](${absoluteUrl('/diagnostic')}): premier échange sans engagement ; budget facultatif.`,
    `- [Mentions légales](${absoluteUrl('/mentions-legales')})`,
    `- [Confidentialité](${absoluteUrl('/confidentialite')})`,
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
