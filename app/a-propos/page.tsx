import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Shell, Intro, CTA } from '@/components/Marketing'
import { JsonLd } from '@/components/JsonLd'
import { aboutGraph } from '@/lib/schema'
import { CATEGORIES } from '@/lib/content/offers'
import { SITE_LEGAL_NAME, SITE_COMPANY_NUMBER } from '@/lib/site'

export const metadata: Metadata = {
  title: 'À propos de ByARMS : société, fondateur et méthode',
  description: 'ByARMS est la marque d’ARMS INTERNATIONAL LTD, fondée par Jonathan ARMS. Équipe francophone à Madagascar, production à distance et ingénierie augmentée par ADA.',
  alternates: { canonical: '/a-propos' },
  openGraph: { url: '/a-propos', title: 'ByARMS : qui réalise vos projets ?', images: '/opengraph-image' },
}
export default function Page() {
  return <Shell><JsonLd data={aboutGraph} />
    <Intro eyebrow="Identité et responsabilité" title="ByARMS : un partenaire de réalisation technique." text="Nous accompagnons les fondateurs, CEO et entreprises dans la création, l’intégration et la fiabilisation de leurs solutions numériques. Notre production associe ingénierie logicielle, ADA et responsabilité humaine." />
    <section className="m-section m-detail-grid" style={{ paddingTop: 0 }}>
      <div><h2>La marque, la société et le système de production</h2><p className="m-brief">ByARMS est la marque commerciale d’{SITE_LEGAL_NAME}, company number {SITE_COMPANY_NUMBER}. Jonathan ARMS en est le CEO et le fondateur. ADA est notre système d’ingénierie augmenté par IA ; il soutient la réalisation technique, sans se substituer à la responsabilité de ByARMS.</p><p>L’équipe est francophone, distribuée et basée à Madagascar. La collaboration se déroule à distance, du premier échange à la livraison, avec les responsabilités, droits et engagements précisés au contrat.</p><p><Link href="/mentions-legales">Identité de l’éditeur et mentions légales</Link> · <Link href="/confiance">Code, données et engagements</Link>.</p></div>
      <aside className="m-panel"><h3>Nos présences publiques</h3><ul className="m-list"><li><a href="https://www.linkedin.com/company/byarms/" target="_blank" rel="noopener noreferrer">Page LinkedIn ByARMS</a></li><li><a href="https://www.linkedin.com/in/jonathan-arms-senior" target="_blank" rel="noopener noreferrer">Profil LinkedIn de Jonathan ARMS</a></li><li><Link href="/ada">Présentation d’ADA sur ce site</Link></li><li><a href="https://ada.byarms.com">Documentation publique ADA</a></li></ul><p>Les conditions commerciales courantes sont présentées dans <Link href="/offres">notre catalogue d’offres</Link>. Les propositions et contrats définissent les conditions applicables à chaque mission.</p></aside>
    </section>
    <section className="m-section m-detail-grid" id="jonathan-arms" style={{ paddingTop: 0 }}><div><p className="m-eyebrow">Fondateur et interlocuteur</p><h2>Jonathan ARMS</h2><p>Jonathan ARMS est Senior Full-Stack &amp; AI Engineer, CEO et fondateur de ByARMS. Il supervise personnellement les projets et les décisions techniques structurantes.</p><p>Le conseil produit, l’architecture, les tests et la validation des livrables restent des responsabilités humaines. ADA aide à analyser et organiser le travail ; ce n’est pas une promesse de résultat automatique.</p><p>Jonathan ARMS est également le directeur de la publication du site. Les guides sont publiés au nom de ByARMS ; une signature individuelle n’est pas ajoutée lorsqu’une rédaction personnelle n’est pas établie.</p></div><div className="m-about-portrait"><Image src="/jonathan-arms.jpg" alt="Jonathan ARMS, CEO et fondateur de ByARMS" width={700} height={933} sizes="(max-width: 680px) 90vw, 350px" /></div></section>
    <section className="m-section" style={{ paddingTop: 0 }}><h2>Trois catégories de missions</h2><div className="m-category-grid" style={{ marginTop: 28 }}>{CATEGORIES.map(c => <article key={c.id} className="m-panel"><h3><Link href={c.path}>{c.name}</Link></h3><p>{c.result}</p></article>)}</div></section>
    <section className="m-section" style={{ paddingTop: 0 }}><div className="m-panel"><h2>Des informations que vous pouvez examiner</h2><ul className="m-list"><li><Link href="/realisations">Produits et réalisations</Link> : statut et périmètre, en distinguant produits internes et cas clients.</li><li><Link href="/guides">Guides de décision</Link> : méthode, exemples illustratifs et sources externes lorsqu’elles éclairent le sujet.</li><li><Link href="/cas-usage">Cas d’usage IA</Link> : possibilités d’automatisation, validations humaines et indicateurs à mesurer.</li></ul><p>Nous ne publions pas de résultat client sans autorisation ni de certification non détenue. Une démonstration, une référence ou une présentation technique peut être demandée lors de l’échange.</p><CTA /></div></section>
  </Shell>
}
