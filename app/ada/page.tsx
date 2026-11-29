import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell, Intro, AdaPanel, Method, BottomCTA, CTA } from '@/components/Marketing'
import { JsonLd } from '@/components/JsonLd'
import { adaGraph } from '@/lib/schema'

export const metadata: Metadata = {
  title: { absolute: 'ADA, AI Engineering OS : notre ingénierie IA | ByARMS' },
  description: 'ADA encadre Claude Code et Codex : mémoire projet, agents spécialisés, permissions et supervision humaine. Notre outil de livraison.',
  alternates: { canonical: '/ada' },
  openGraph: { url: '/ada', images: '/opengraph-image', title: 'ADA, AI Engineering OS multi-engine', description: 'Claude Code et Codex, mémoire projet, agents spécialisés et contrôle des exécutions sous supervision humaine.' },
}

export default function Page() {
  return <Shell>
    <JsonLd data={adaGraph} />
    <Intro eyebrow="Le système d’ingénierie ByARMS" title="ADA. Un AI Engineering OS. Deux moteurs. Une direction humaine." text="ADA est passé de l’orchestration d’agents à un système complet de pilotage de l’ingénierie logicielle. Claude Code et Codex apportent les moteurs d’exécution. ADA organise leur travail, le contexte projet et les contrôles. ByARMS reste responsable de la livraison." />
    <section className="m-section" style={{paddingTop:0}}><p className="m-brief"><strong>En bref.</strong> ADA est l’AI Engineering OS de ByARMS : un système d’ingénierie logicielle qui orchestre Claude Code et Codex à travers des agents spécialisés, une mémoire projet et un contrôle des exécutions, sous supervision humaine. Il sert à livrer des produits logiciels et des systèmes IA de façon reproductible et traçable. Il n’est pas le logiciel que nous vous livrons : c’est l’outil avec lequel nous le construisons.</p></section>
    <section className="m-section m-detail-grid">
      <div><p className="m-eyebrow">Au-delà de la génération de code</p><h2>Ce qu’ADA ajoute aux moteurs d’IA</h2>
        <ul className="m-list"><li>Claude Code et Codex dans un cadre d’exécution commun</li><li>Mémoire projet et récupération du contexte utile</li><li>Agents spécialisés mobilisés selon les besoins</li><li>Contrats d’exécution, permissions et contrôle des écritures</li><li>Sessions interactives, suivi des exécutions et gouvernance des budgets</li></ul>
        <div className="m-actions"><CTA /><a className="m-text-link" href="https://ada.byarms.com" target="_blank" rel="noopener noreferrer">Consulter la documentation ADA ↗</a></div>
        <p className="m-note">Les capacités mobilisées dépendent du moteur, de sa configuration et du projet. La documentation détaille le fonctionnement d’ADA. Pour la définition générale, lire <Link href="/guides/ai-engineering-os">qu’est-ce qu’un AI Engineering OS</Link>.</p>
      </div><AdaPanel />
    </section>
    <section className="m-section" style={{paddingTop:0}}>
      <div className="m-section-head"><div><p className="m-eyebrow">Ce que cela change pour votre projet</p><h2>Ce qu’ADA change dans notre façon de livrer</h2></div><p>Le nombre d’agents n’est pas une garantie de qualité. Les livrables restent soumis aux tests, aux revues et aux critères convenus.</p></div>
      <div className="m-steps">{[
        ['01','Préserver le contexte','La mémoire projet aide à retrouver les conventions et les décisions utiles au travail en cours.'],
        ['02','Encadrer les interventions','Les permissions et les contrats d’exécution définissent les limites dans lesquelles les moteurs peuvent agir.'],
        ['03','Suivre l’exécution','Le suivi des sessions et des exécutions donne à notre équipe des éléments pour examiner le travail et intervenir.'],
        ['04','Garder une responsabilité claire','ByARMS arbitre les choix techniques et valide les livrables. Vous gardez la main sur les décisions métier.'],
      ].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
    <section className="m-section" style={{paddingTop:0}}><div className="m-panel"><p className="m-eyebrow">Notre système de production ≠ votre solution métier</p><h2>Construit avec ADA, conçu pour votre entreprise</h2><p>ADA soutient notre travail d’ingénierie. Le produit logiciel ou l’automatisation que nous vous livrons répond à votre besoin métier : il ne s’agit pas nécessairement d’une installation d’ADA dans votre entreprise.</p><p>Les intégrations, les fournisseurs autorisés, les conditions d’exploitation et le transfert sont définis dans le périmètre de votre projet.</p><p>ADA soutient nos trois catégories : <Link href="/product-launch">Build, création de produits</Link>, <Link href="/ai-operations">AI, automatisation et intégration</Link> et <Link href="/care">Care, audit et fiabilisation</Link>. Il est aussi l’un de nos <Link href="/realisations">produits et réalisations</Link>.</p></div></section>
    <Method /><BottomCTA />
  </Shell>
}
