import Link from 'next/link'
import { CATEGORIES } from '@/lib/content/offers'

export function OffersTable() {
  return <div className="m-table-wrap"><table className="m-table">
    <caption>Les six prestations ByARMS. Fourchettes indicatives hors taxes ; projets complexes sur mesure. Livrables et conditions définis au contrat.</caption>
    <thead><tr><th scope="col">Catégorie</th><th scope="col">Prestation</th><th scope="col">Tarif HT</th><th scope="col">Pour quel besoin</th></tr></thead>
    <tbody>{CATEGORIES.flatMap(c => c.plans.map(p => <tr key={p.id}><td>{c.name}</td><th scope="row"><Link href={`${c.path}#${p.id}`}>{p.name}</Link></th><td>{p.price}</td><td>{p.description}</td></tr>))}</tbody>
  </table></div>
}
