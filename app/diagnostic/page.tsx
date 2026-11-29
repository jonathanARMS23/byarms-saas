import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell, Intro } from '@/components/Marketing'
import { Diagnostic } from '@/components/Diagnostic'
import { JsonLd } from '@/components/JsonLd'
import { pageGraph } from '@/lib/schema'
export const metadata: Metadata = {
  title: 'Parler de votre projet Build, AI ou Care',
  description: 'Présentez votre besoin à ByARMS : création SaaS, automatisation IA ou audit d’application. Budget facultatif, premier échange sans engagement.',
  alternates: { canonical: '/diagnostic' },
  openGraph: { url: '/diagnostic', images: '/opengraph-image', title: 'Parlons de votre projet — ByARMS' },
}
export default async function Page({ searchParams }: { searchParams: Promise<{ offre?: string }> }) {
  const { offre } = await searchParams
  return <Shell><JsonLd data={pageGraph([{ name: 'Parler de mon projet', path: '/diagnostic' }])} />
    <Intro eyebrow="Un premier pas concret" title="Votre contexte. Nos premières questions." text="Décrivez votre besoin en quelques lignes. Notre équipe examine votre demande et vous aide à préciser la prestation adaptée. Le budget peut être défini ensemble, sans engagement." />
    <section className="m-section" style={{ paddingTop: 0 }}><Diagnostic key={offre ?? ''} initialOffer={offre} /></section>
    <section className="m-section" style={{ paddingTop: 0 }}><div className="m-section-head"><div><p className="m-eyebrow">Après l’envoi</p><h2>Un échange avant toute proposition.</h2></div></div><div className="m-steps">
      {[
        ['Une demande lue par notre équipe', 'Nous examinons votre produit, votre processus ou votre application et les questions à clarifier. Aucun modèle IA ne traite ce formulaire.'],
        ['Un périmètre à préciser ensemble', 'Nous vous recontactons avec nos questions ou une proposition d’échange. Vous pouvez réserver un créneau si vous le souhaitez.'],
        ['Une proposition explicite', 'Les livrables, tarifs, critères de validation et conditions sont définis avant engagement. Démonstrations et références sont disponibles sur demande.'],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
    </div><p className="m-note">Vous préférez écrire directement ? <a href="mailto:armsjonathan878@gmail.com">armsjonathan878@gmail.com</a>. Aucun document sensible n’est nécessaire à ce stade. <Link href="/confidentialite">Utilisation de vos informations</Link>.</p></section>
  </Shell>
}
