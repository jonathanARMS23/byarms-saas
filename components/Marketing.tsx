import Link from 'next/link'
import Image from 'next/image'
import { MarketingMotion } from './MarketingMotion'
import type { ReactNode } from 'react'
import { CATEGORIES, type CategoryId } from '@/lib/content/offers'
import { Check, Layers3, Workflow, ShieldCheck } from 'lucide-react'

export function CTA({ children = 'Parler de mon projet', href = '/diagnostic', secondary = false }: { children?: ReactNode; href?: string; secondary?: boolean }) {
  return <Link className={`m-button ${secondary ? 'm-button-secondary' : ''}`} href={href}>{children}</Link>
}
const nav = [['/offres', 'Nos offres'], ['/product-launch', 'Build'], ['/ai-operations', 'AI'], ['/care', 'Care'], ['/ada', 'ADA'], ['/confiance', 'Engagements']]
export function Shell({ children }: { children: ReactNode }) {
  return <MarketingMotion>
    <a className="m-skip" href="#main">Aller au contenu</a>
    <header className="m-header">
      <Link href="/" className="m-brand" aria-label="ByARMS, accueil"><span className="m-legacy-logo"><Image src="/byarms-logo.png" alt="" fill sizes="58px" priority /></span>ByARMS</Link>
      <nav aria-label="Navigation principale" className="m-nav">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav><CTA />
      <details className="m-mobile"><summary>Menu</summary><nav aria-label="Navigation mobile">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/diagnostic">Parler de mon projet</Link></nav></details>
    </header>
    <main id="main">{children}</main>
    <footer className="m-footer"><div className="m-footer-top">
      <Link href="/" className="m-brand" aria-label="ByARMS, accueil"><span className="m-legacy-logo"><Image src="/byarms-logo.png" alt="" fill sizes="58px" /></span>ByARMS</Link>
      <p>Vos ambitions numériques.<br />Notre responsabilité technique.</p>
      <div><Link href="/offres">Nos offres</Link>{CATEGORIES.map(c => <Link key={c.id} href={c.path}>{c.name}</Link>)}<Link href="/diagnostic">Parler de mon projet</Link></div>
      <div><Link href="/ada">Notre production avec ADA</Link><Link href="/a-propos">À propos de ByARMS</Link><Link href="/confiance">Nos engagements</Link><Link href="/realisations">Réalisations</Link><Link href="/cas-usage">Cas d’usage IA</Link><Link href="/guides">Guides</Link><a href="https://ada.byarms.com" target="_blank" rel="noopener noreferrer">Documentation ADA</a></div>
    </div><div className="m-footer-bottom"><p>© {new Date().getFullYear()} ARMS INTERNATIONAL LTD · Company number 17382099</p><div><Link href="/mentions-legales">Informations légales</Link><Link href="/confidentialite">Confidentialité</Link></div></div></footer>
  </MarketingMotion>
}
export function Intro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="m-intro"><p className="m-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="m-lead">{text}</p></div>
}
export const steps = [
  ['01', 'Comprendre avant de construire', 'Un problème explicite, un parcours prioritaire et des critères de réussite partagés.'],
  ['02', 'Concevoir avec ADA', 'Claude Code et Codex, une mémoire projet et des contrôles d’exécution réunis dans notre AI Engineering OS.'],
  ['03', 'Valider à chaque jalon', 'Des points d’avancement, des décisions tracées et des validations sur les critères convenus.'],
  ['04', 'Livrer et transmettre', 'Un système opérationnel, son code, sa documentation et les clés pour le faire évoluer.'],
]
export function Method() { return <section className="m-section"><div className="m-section-head"><div><p className="m-eyebrow">Une méthode, du premier échange à la production</p><h2>Une direction claire.<br />À chaque étape.</h2></div><p>La technologie accélère le travail.<br />Notre équipe porte les décisions.</p></div><div className="m-steps">{steps.map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section> }
export function BottomCTA() { return <section className="m-closing"><p className="m-eyebrow">Commençons par votre enjeu</p><h2>Quel projet souhaitez-vous<br /><span>faire avancer ?</span></h2><CTA /><p>Présentez votre besoin en quelques lignes, sans engagement.<br />Démonstrations, références et présentations techniques disponibles sur demande.</p></section> }
export function Offers({ exclude }: { exclude?: CategoryId }) {
  const items = CATEGORIES.filter(c => c.id !== exclude)
  const icons = { build: Layers3, ai: Workflow, care: ShieldCheck }
  return <section className="m-section" id="offres">
    <div className="m-section-head"><div><p className="m-eyebrow">Build · AI · Care</p><h2>{exclude ? 'D’autres besoins à accompagner ?' : 'Le bon cadre pour votre prochain cap.'}</h2></div><p>Créer un produit, améliorer vos opérations ou fiabiliser une application existante.</p></div>
    <div className={`m-category-grid ${exclude ? 'm-category-grid-two' : ''}`}>{items.map(c => {
      const Icon = icons[c.id]
      return <article key={c.id} className={`m-offer m-category-card m-category-${c.id}`}><div className="m-offer-top"><Icon aria-hidden="true" /><span>{c.id === 'build' ? 'CRÉATION DE PRODUITS' : c.id === 'ai' ? 'AUTOMATISATION ET INTÉGRATION' : 'AUDIT ET FIABILISATION'}</span></div>
        <h3><Link href={c.path}>{c.name}</Link></h3><p>{c.title}</p><p className="m-note">{c.audience}</p>
        <dl className="m-category-prices">{c.plans.map(p => <div key={p.id}><dt>{p.name}</dt><dd>{p.price}</dd></div>)}</dl>
        <Link className="m-text-link" href={c.path}>Découvrir {c.name}</Link>
      </article>
    })}</div>
    {!exclude && <div className="m-actions"><Link className="m-text-link" href="/offres">Comparer les modalités et les tarifs</Link></div>}
  </section>
}
export function AdaPanel() { return <div className="m-system"><div className="m-system-label"><span><i /> BYARMS ENGINEERING SYSTEM</span><span>01 — 03</span></div><div className="m-system-core"><span>POWERED BY</span><strong>ADA<span>↗</span></strong><p>AI Engineering OS multi-engine</p></div><div className="m-system-rows">{[['01','Moteurs','Claude Code · Codex'],['02','Contexte','Mémoire projet & agents'],['03','Exécution','Permissions & suivi']].map(([n,t,d]) => <div key={n}><span>{n}</span><b>{t}</b><small>{d}</small><Check size={15}/></div>)}</div><div className="m-human"><ShieldCheck size={18}/><span>Supervision humaine à chaque décision clé</span></div></div> }
