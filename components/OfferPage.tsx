import Link from 'next/link'
import { Shell, Intro, CTA, Offers } from './Marketing'
import { JsonLd } from './JsonLd'
import { category, type CategoryId } from '@/lib/content/offers'
import { NEW_GUIDES } from '@/lib/content/guides'
import { offerGraph } from '@/lib/schema'

export function OfferPage({ id }: { id: CategoryId }) {
  const c = category(id)
  return <Shell>
    <JsonLd data={offerGraph(id)} />
    <Intro eyebrow={`Nos offres / ${c.name}`} title={c.title} text={c.result} />
    <section className="m-section m-offer-intro" style={{ paddingTop: 0 }}>
      <p className="m-brief"><strong>Pour qui ?</strong> {c.audience}</p>
      <div className="m-actions"><CTA href={`/diagnostic?offre=${id}`}>{c.plans[0].cta}</CTA><Link className="m-text-link" href={id === 'ai' ? '/cas-usage' : '#modalites'}>{id === 'ai' ? 'Explorer les cas d’usage' : id === 'care' ? 'Découvrir notre approche' : 'Découvrir nos modalités'}</Link></div>
    </section>
    <section className="m-section m-detail-grid" style={{ paddingTop: 0 }}>
      <div><p className="m-eyebrow">Votre enjeu</p><h2>{id === 'build' ? 'Construire le bon produit, avec un cadre clair.' : id === 'ai' ? 'Moins de manipulations. Plus de capacité utile.' : 'Une application qui fonctionne. Des risques à comprendre.'}</h2><ul className="m-list">{c.problems.map(p => <li key={p}>{p}</li>)}</ul></div>
      <aside className="m-panel"><h3>Une responsabilité technique identifiée</h3><p>ByARMS cadre et réalise les prestations acceptées. Notre production est augmentée par <Link href="/ada">ADA</Link>, sous supervision humaine, avec des contrôles et livrables vérifiables.</p><p>Vous connaissez le périmètre, les critères de validation et les conditions avant engagement. Vous gardez la maîtrise des décisions métier.</p><Link className="m-text-link" href="/confiance">Consulter nos engagements</Link></aside>
    </section>
    <section className="m-section" id="modalites" style={{ paddingTop: 0 }}>
      <div className="m-section-head"><div><p className="m-eyebrow">Deux modalités, un périmètre convenu</p><h2>{id === 'build' ? 'Un projet à livrer ou un produit à faire évoluer ?' : id === 'ai' ? 'Automatiser un processus ou enrichir un logiciel ?' : 'D’abord comprendre. Puis corriger les priorités.'}</h2></div></div>
      <div className="m-plan-grid">{c.plans.map(plan => <article key={plan.id} className="m-panel m-plan" id={plan.id}>
        <p className="m-eyebrow">{plan.monthly ? 'Production continue' : id === 'care' ? 'Mission au périmètre défini' : 'Projet au forfait'}</p>
        <h3>{plan.name}</h3><p className="m-plan-price">{plan.price}</p><p>{plan.description}</p>
        <ul className="m-list">{plan.included.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="m-note">{plan.note}</p><CTA href={`/diagnostic?offre=${plan.contact}`}>{plan.cta}</CTA>
      </article>)}</div>
      {id === 'build' && <p className="m-note">Build Subscription reprend l’offre Infinite. Le diagnostic inclus est une prise en main initiale ; pour une analyse technique et sécurité approfondie d’une application créée avec l’IA, découvrez <Link href="/care">Care Audit</Link>.</p>}
      {id === 'ai' && <p className="m-note">Les exemples de <Link href="/cas-usage">cas d’usage</Link> illustrent des possibilités, sans constituer un ensemble systématiquement inclus. Les projets complexes peuvent dépasser les fourchettes indicatives. Les services tiers et consommations d’API sont distincts.</p>}
    </section>
    <section className="m-section" style={{ paddingTop: 0 }}><div className="m-section-head"><div><p className="m-eyebrow">La collaboration</p><h2>Des décisions claires à chaque étape.</h2></div></div><div className="m-steps">{c.steps.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="m-section" style={{ paddingTop: 0 }}><div className="m-panel"><p className="m-eyebrow">Responsabilités et garanties</p><h2>Le contrat fixe le cadre. Nous portons la réalisation.</h2><p style={{ marginTop: 24 }}>{c.commitments}</p><p>Vous fournissez les accès et droits nécessaires, choisissez les priorités métier et validez les critères convenus. Les changements de périmètre sont documentés et soumis à votre accord avant réalisation.</p><p>Les droits sur les livrables, la confidentialité, les fournisseurs autorisés et les modalités de transfert sont précisés au contrat. ADA et les composants préexistants ne sont pas automatiquement transférés.</p><Link className="m-text-link" href="/confiance">Code, données, réception et garanties en détail</Link></div></section>
    <section className="m-section" style={{ paddingTop: 0 }}><h2>Vos questions sur {c.name}</h2><div className="m-faq">{c.faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className="m-closing"><p className="m-eyebrow">Un premier échange, sans engagement</p><h2>{id === 'build' ? 'Votre vision mérite une réalisation solide.' : id === 'ai' ? 'Partons d’un problème métier concret.' : 'Faites le point sur votre application.'}</h2><CTA href={`/diagnostic?offre=${id}`}>{c.plans[0].cta}</CTA><p>Démonstrations, références et présentations techniques sur demande. Aucune démonstration obligatoire.</p></section>
    <section className="m-section" style={{ paddingTop: 0 }}><h2>Préparer votre décision</h2><ul className="m-list">{NEW_GUIDES.filter(g => g.category === id).map(g => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul></section>
    <Offers exclude={id} />
  </Shell>
}
