import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell, Intro, CTA, BottomCTA } from '@/components/Marketing'
import { OffersTable } from '@/components/OffersTable'
import { CATEGORIES } from '@/lib/content/offers'
import { JsonLd } from '@/components/JsonLd'
import { pageGraph } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Nos offres Build, AI et Care : prestations et tarifs',
  description: 'Comparez Build, AI et Care : création SaaS, automatisation et intégration IA, audit et fiabilisation. Prestations, tarifs HT et modalités ByARMS.',
  alternates: { canonical: '/offres' },
  openGraph: { url: '/offres', images: '/opengraph-image', title: 'Build, AI, Care — Les offres ByARMS' },
}
export default function Page() {
  return <Shell><JsonLd data={pageGraph([{ name: 'Nos offres', path: '/offres' }])} />
    <Intro eyebrow="Build · AI · Care" title="Trois façons de faire avancer vos ambitions numériques." text="Créer votre produit, améliorer vos opérations ou fiabiliser une application créée avec l’IA : choisissez le point de départ adapté à votre situation." />
    {CATEGORIES.map(c => <section key={c.id} className="m-section" style={{ paddingTop: 0 }}>
      <div className="m-section-head"><div><p className="m-eyebrow">{c.name}</p><h2>{c.title}</h2></div><p>{c.audience}</p></div><p className="m-lead">{c.result}</p>
      <div className="m-plan-grid" style={{ marginTop: 28 }}>{c.plans.map(p => <article key={p.id} className="m-panel"><h3>{p.name}</h3><p className="m-plan-price">{p.price}</p><p>{p.description}</p><ul className="m-list">{p.included.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><CTA href={`/diagnostic?offre=${p.contact}`}>{p.cta}</CTA></article>)}</div>
      <div className="m-actions"><Link className="m-text-link" href={c.path}>Voir le périmètre, la méthode et les engagements {c.name}</Link></div>
    </section>)}
    <section className="m-section" style={{ paddingTop: 0 }}><h2>Comparer les six prestations</h2><OffersTable /><p className="m-note">Les fourchettes ne sont pas des plafonds absolus. Les projets complexes font l’objet d’un chiffrage sur mesure. Le contrat fixe le périmètre, les critères de réception et les garanties. L’abonnement organise une production séquentielle, avec une seule demande active à la fois.</p></section>
    <BottomCTA />
  </Shell>
}
