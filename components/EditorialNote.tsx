import Link from 'next/link'
export function EditorialNote({ updated }: { updated: string }) {
  return <p className="m-editorial">Publié par <Link href="/a-propos">ByARMS</Link> · Mis à jour le <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>. Les exemples illustratifs sont distingués des résultats clients.</p>
}
