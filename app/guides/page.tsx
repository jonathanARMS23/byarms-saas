import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell, Intro, BottomCTA } from '@/components/Marketing'
import { JsonLd } from '@/components/JsonLd'
import { GUIDE_INDEX } from '@/lib/content/guides'
import { pageGraph } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Guides : SaaS, automatisation IA et audit d’applications',
  description: 'Guides ByARMS : coût d’un MVP SaaS, forfait ou abonnement, choix d’un processus à automatiser et audit d’applications créées avec l’IA.',
  alternates: { canonical: '/guides' },
  openGraph: { url: '/guides', images: '/opengraph-image', title: 'Guides ByARMS' },
}

export default function Page() {
  return <Shell>
    <JsonLd data={pageGraph([{ name: 'Guides', path: '/guides' }])} />
    <Intro eyebrow="Guides" title="Décider avant d’engager un budget." text="Des réponses directes aux questions que nous recevons le plus souvent avant un projet, écrites pour les dirigeants et les responsables techniques." />
    <section className="m-section" style={{paddingTop:0}}>
      <div className="m-offers">
        {GUIDE_INDEX.map(g => <Link key={g.slug} href={`/guides/${g.slug}`} className="m-offer"><div className="m-offer-top"><span>GUIDE</span></div><h3>{g.title}</h3><p>{g.description}</p><div className="m-offer-bottom"><span>Lire le guide</span><span aria-hidden="true">→</span></div></Link>)}
      </div>
      <p className="m-note">Ces guides reflètent notre pratique et nos prix publics. Ils ne remplacent pas un cadrage de votre projet : <Link href="/diagnostic">évaluer mon projet</Link>.</p>
    </section>
    <BottomCTA />
  </Shell>
}
