import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NEW_GUIDES } from '@/lib/content/guides'
import { category } from '@/lib/content/offers'
import { articleGraph } from '@/lib/schema'
import { Shell, Intro, CTA } from '@/components/Marketing'
import { EditorialNote } from '@/components/EditorialNote'
import { JsonLd } from '@/components/JsonLd'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return NEW_GUIDES.map(g => ({ slug: g.slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const g = NEW_GUIDES.find(g => g.slug === slug)
  if (!g) return {}
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: 'article', url: `/guides/${g.slug}`, title: g.title, description: g.description, images: '/opengraph-image', modifiedTime: g.updated } }
}
export default async function Page({ params }: Props) {
  const { slug } = await params
  const g = NEW_GUIDES.find(g => g.slug === slug)
  if (!g) notFound()
  const offer = category(g.category)
  return <Shell>
    <JsonLd data={articleGraph({ title: g.title, description: g.description, slug: g.slug, updated: g.updated, published: g.updated, citations: g.sources.map(s => s.url) })} />
    <Intro eyebrow={`Guides / ${offer.name}`} title={g.title} text={g.description} />
    <article className="m-section m-guide" style={{ paddingTop: 0 }}>
      <EditorialNote updated={g.updated} />
      <p className="m-brief"><strong>La réponse courte.</strong> {g.summary}</p>
      <nav className="m-panel m-guide-summary" aria-label="Sommaire du guide"><h2>Dans ce guide</h2><ul>{g.sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ul></nav>
      {g.sections.map(s => <section className="m-guide-section" key={s.id} id={s.id}><h2>{s.title}</h2>
        {s.paragraphs?.map(p => <p key={p}>{p}</p>)}
        {s.bullets && <ul className="m-list">{s.bullets.map(p => <li key={p}>{p}</li>)}</ul>}
        {s.table && <div className="m-table-wrap"><table className="m-table"><caption>{s.title}</caption><thead><tr>{s.table.headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{s.table.rows.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>}
      </section>)}
      <section className="m-guide-section" id="sources"><h2>Sources et portée de ce guide</h2><p>Publié par ByARMS pour préparer une décision. Les sources ci-dessous éclairent la méthode ; elles ne constituent ni une certification ni une validation de nos prestations par ces organismes.</p><ul className="m-list">{g.sources.map(s => <li key={s.url}><a href={s.url}>{s.title}</a> — {s.note}</li>)}</ul></section>
      <aside className="m-panel"><h2>Passer de ces repères à votre situation</h2><p>Le périmètre et les engagements sont confirmés avant réalisation. Découvrez <Link href={offer.path}>l’offre {offer.name}</Link> et <Link href="/confiance">nos engagements</Link>.</p><CTA href={`/diagnostic?offre=${g.category}`}>{offer.plans[0].cta}</CTA></aside>
      <section className="m-guide-section"><h2>Pour poursuivre</h2><ul className="m-list">{NEW_GUIDES.filter(o => o.slug !== slug).map(o => <li key={o.slug}><Link href={`/guides/${o.slug}`}>{o.title}</Link></li>)}</ul><Link className="m-text-link" href="/guides">Tous les guides ByARMS</Link></section>
    </article>
  </Shell>
}
