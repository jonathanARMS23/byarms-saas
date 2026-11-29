import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell, Intro, CTA, BottomCTA } from '@/components/Marketing'
import { JsonLd } from '@/components/JsonLd'
import { EditorialNote } from '@/components/EditorialNote'
import { articleGraph } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Combien coûte un MVP SaaS ? Fourchettes et critères',
  description: 'Freelance, agence, studio au forfait ou équipe interne : fourchettes de coût d’un MVP SaaS, ce qui fait varier le prix et ce qu’il faut exiger dans un devis.',
  alternates: { canonical: '/guides/combien-coute-un-mvp-saas' },
  openGraph: { url: '/guides/combien-coute-un-mvp-saas', images: '/opengraph-image', title: 'Combien coûte un MVP SaaS ?' },
}

const ROWS: Array<[string, string, string, string]> = [
  ['Freelance seul', 'Variable, souvent au temps passé', 'Relation directe et périmètre à convenir', 'Vérifier la disponibilité et si UX, tests, déploiement et documentation sont inclus'],
  ['Agence au temps passé', 'Devis sur estimation, facturation à la journée', 'Équipe complète, méthodologie', 'La facture dépend du temps consommé et des modalités de suivi convenues'],
  ['Studio au forfait, comme ByARMS', 'Build Complete : 10 000 à 35 000 € HT à titre indicatif ; projets complexes sur mesure', 'Périmètre, prix et calendrier fixés après cadrage ; code transféré', 'Exige un cadrage sérieux ; les changements de périmètre sont chiffrés à part'],
  ['Équipe interne', 'Salaires chargés de 2 à 3 personnes sur plusieurs mois, plus le recrutement', 'Connaissance métier conservée, continuité', 'Délai de recrutement, coût fixe avant le premier euro de revenu'],
]

export default function Page() {
  return <Shell>
    <JsonLd data={articleGraph({ title: 'Combien coûte un MVP SaaS ?', description: 'Fourchettes ByARMS et critères de comparaison des devis de MVP SaaS.', slug: 'combien-coute-un-mvp-saas', updated: '2026-11-29', citations: ['https://byarms.com/product-launch', 'https://byarms.com/confiance'] })} />
    <Intro eyebrow="Guides / Budget" title="Combien coûte un MVP SaaS ?" text="Le prix d’un MVP dépend moins de la technologie que du périmètre, du niveau de finition exigé et de qui porte le risque de dépassement. Ce guide donne des repères et une grille de lecture pour comparer des devis." />
    <section className="m-section" style={{paddingTop:0}}><EditorialNote updated="2026-11-29" /><p className="m-brief"><strong>En bref.</strong> Un MVP, ou produit minimum viable, est la première version d’un logiciel qui permet à ses utilisateurs d’accomplir une tâche essentielle en conditions réelles. Son coût varie selon l’approche choisie : un freelance, une agence au temps passé, un studio au forfait ou une équipe interne. Chez ByARMS, Build Complete se situe à titre indicatif entre 10 000 et 35 000 € HT, avec un périmètre, des livrables et un calendrier définis après cadrage. Les projets complexes peuvent dépasser cette fourchette.</p></section>
    <section className="m-section" style={{paddingTop:0}}>
      <div className="m-section-head"><div><p className="m-eyebrow">Repères</p><h2>Les fourchettes de coût selon l’approche</h2></div><p>Repères issus de notre pratique. Les prix de tiers varient selon le pays, l’expérience et le périmètre.</p></div>
      <div className="m-table-wrap">
        <table className="m-table">
          <caption>Comparaison des approches pour réaliser un MVP SaaS</caption>
          <thead><tr><th scope="col">Approche</th><th scope="col">Coût et mode de facturation</th><th scope="col">Points forts</th><th scope="col">Points de vigilance</th></tr></thead>
          <tbody>{ROWS.map(([a,b,c,d]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <section className="m-section m-detail-grid" style={{paddingTop:0}}>
      <div>
        <p className="m-eyebrow">Les variables</p>
        <h2>Ce qui fait varier le prix d’un MVP</h2>
        <ul className="m-list">
          <li>Le nombre de parcours et de rôles utilisateurs. Un parcours principal et trois rôles coûtent moins qu’un back-office complet.</li>
          <li>Les intégrations : paiement, facturation, messagerie, outils métier. Chaque intégration ajoute du cadrage, du développement et des tests.</li>
          <li>Le niveau de finition : conception UX/UI dédiée, accessibilité, performance, versus écrans fonctionnels.</li>
          <li>Les exigences de sécurité et de conformité : authentification, gestion des rôles, données personnelles, hébergement.</li>
          <li>Le mobile : une application web responsive coûte moins qu’une application web plus une application mobile native.</li>
          <li>Le modèle de facturation et la répartition contractuelle des risques : forfait défini ou facturation du temps consommé.</li>
        </ul>
        <p className="m-eyebrow" style={{marginTop:36}}>Comparer des devis</p>
        <h2>Ce qu’il faut exiger dans un devis de MVP</h2>
        <ul className="m-list">
          <li>Un périmètre écrit : parcours, rôles, intégrations, ce qui est exclu.</li>
          <li>Des critères d’acceptation : comment on saura que c’est livré.</li>
          <li>Le traitement des changements de périmètre : chiffrés avant réalisation ou absorbés.</li>
          <li>La propriété du code, de la documentation et des comptes créés.</li>
          <li>Les tests et le déploiement inclus, pas en option.</li>
          <li>Une garantie corrective après mise en production, avec sa durée.</li>
          <li>Le rythme de démonstration et les jalons de validation.</li>
          <li>L’usage de l’IA dans le développement : quels outils, quelles règles de revue, quelles données transmises à des modèles tiers. Voir <Link href="/guides/ai-engineering-os">qu’est-ce qu’un AI Engineering OS</Link>.</li>
        </ul>
      </div>
      <aside className="m-panel">
        <p className="m-eyebrow">Le repère ByARMS</p>
        <p><strong>Build Complete</strong> : 10 000 à 35 000 € HT à titre indicatif, du diagnostic et du cadrage au développement, aux tests et à la mise en production selon le périmètre convenu.</p>
        <p>Les parcours, plateformes web et mobile, intégrations et exigences de qualité déterminent le chiffrage. La fourchette n’est pas un plafond et aucun délai universel de livraison n’est promis.</p>
        <p><strong>Build Subscription</strong> : 1 900 € HT/mois pour faire évoluer principalement un produit existant, avec une seule demande active. Ce n’est pas un forfait de création complète à délai garanti.</p>
        <p className="m-note">Services tiers et changements de périmètre exclus. Découvrez <Link href="/product-launch">Build et ses deux modalités</Link> et <Link href="/confiance">nos garanties contractuelles</Link>.</p>
        <CTA href="/diagnostic?offre=product" />
      </aside>
    </section>
    <section className="m-section" style={{paddingTop:0}}>
      <h2>Questions fréquentes sur le coût d’un MVP</h2>
      <div className="m-faq">
        <details><summary>Peut-on faire un MVP pour moins de 10 000 € ?</summary><p>Cela dépend du périmètre et du niveau de finition. Notre fourchette indicative Build Complete commence à 10 000 € HT. Le premier échange permet de distinguer un prototype, un MVP exploitable et les fonctions à reporter, sans réduire le budget au détriment des contrôles nécessaires.</p></details>
        <details><summary>Le forfait couvre-t-il l’hébergement et les licences ?</summary><p>Non. Les services tiers, comme l’hébergement, les licences ou les frais de paiement, restent à la charge du client. Le forfait couvre la conception, le développement, les tests, le déploiement et le transfert.</p></details>
        <details><summary>Que se passe-t-il après le MVP ?</summary><p>Vous disposez du code et de la documentation pour continuer avec votre équipe ou un autre prestataire. ByARMS propose Build Subscription à 1 900 € HT/mois, avec un backlog illimité et une demande active à la fois, selon les conditions de l’abonnement.</p></details>
        <details><summary>Le développement avec l’IA rend-il le MVP moins cher ?</summary><p>Il accélère certaines étapes et permet de tenir un forfait plus serré, à condition que le cadre de revue et de test soit solide. C’est le rôle d’<Link href="/ada">ADA, notre AI Engineering OS</Link>. Le prix dépend toujours du périmètre et du niveau de finition.</p></details>
      </div>
    </section>
    <section className="m-section" style={{paddingTop:0}}><h2>Pour choisir votre modalité</h2><p>Consultez le guide <Link href="/guides/developpement-forfait-ou-abonnement">développement au forfait ou par abonnement</Link>. Les tarifs ByARMS renvoient à <Link href="/product-launch">notre catalogue Build</Link> ; les comparaisons d’approches sont des repères qualitatifs, sans étude chiffrée des prix du marché.</p></section>
    <BottomCTA />
  </Shell>
}
