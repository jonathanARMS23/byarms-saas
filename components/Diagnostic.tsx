'use client'
import { useState } from 'react'
import Link from 'next/link'
import { offerLabels, type Answers } from '@/lib/qualification'

export function Diagnostic({ initialOffer = '' }: { initialOffer?: string }) {
  const [offer, setOffer] = useState(initialOffer === 'product' ? 'build' : Object.hasOwn(offerLabels, initialOffer) ? initialOffer : '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(''); setBusy(true)
    const data = new FormData(e.currentTarget)
    const answers: Answers = { offer, problem: String(data.get('problem') ?? ''), budget: String(data.get('budget') || 'unknown'), size: 'unspecified', timing: 'unspecified', sponsor: 'unspecified', readiness: 'unspecified' }
    try {
      const response = await fetch('/api/diagnostic', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers, name: data.get('name'), email: data.get('email'), company: data.get('company'), consent: data.get('consent') === 'on', website: data.get('website'), source: new URLSearchParams(window.location.search).get('utm_source')?.slice(0, 100) || 'direct' }) })
      if (!response.ok) throw new Error('Votre demande n’a pas pu être enregistrée. Veuillez réessayer ou nous écrire par email.')
      setDone(true)
    } catch (e) { setError(e instanceof Error ? e.message : 'Une erreur est survenue.') } finally { setBusy(false) }
  }
  if (done) return <div className="m-form" role="status"><p className="m-eyebrow">Demande enregistrée</p><h2>Parlons de la suite.</h2><p>Votre demande {offerLabels[offer] !== 'Orientation' ? offerLabels[offer] : ''} a été transmise à l’équipe ByARMS. Nous examinerons votre contexte et reviendrons vers vous pour préciser le périmètre et la modalité adaptée.</p><p className="m-note">Le prix, le calendrier et les engagements seront définis après cet échange. Aucune démonstration n’est obligatoire.</p><a className="m-button" style={{ marginTop: 24 }} href="https://calendly.com/armsjonathan878/30min" target="_blank" rel="noopener noreferrer">Réserver un échange, si vous le souhaitez</a><p style={{ marginTop: 24 }}><Link className="m-text-link" href="/offres">Revoir les offres</Link></p></div>
  return <form className="m-form" onSubmit={submit}>
    <p className="m-eyebrow">Un premier échange, sans engagement</p><h2>Présentez-nous votre besoin.</h2>
    <label>Quel besoin souhaitez-vous nous confier ?<select required value={offer} onChange={e => setOffer(e.target.value)}><option value="">Sélectionner…</option><option value="build">Build — créer un produit</option><option value="subscription">Build Subscription — faire évoluer un produit</option><option value="ai">AI — automatiser ou intégrer l’IA</option><option value="care">Care — auditer ou fiabiliser une application</option><option value="unsure">Je souhaite être orienté</option></select></label>
    <label>Votre contexte et le résultat attendu<textarea name="problem" required minLength={20} maxLength={3000} placeholder="Votre produit ou processus, le problème rencontré et ce que vous souhaitez améliorer…" /></label>
    <label>Budget envisagé <span className="m-optional">(facultatif)</span><select name="budget" defaultValue="unknown"><option value="unknown">À définir ensemble</option><option value="1-3">1 000 à 3 000 € HT</option><option value="3-10">3 000 à 10 000 € HT</option><option value="10-35">10 000 à 35 000 € HT</option><option value="35plus">Plus de 35 000 € HT</option><option value="monthly">Abonnement à 1 900 € HT/mois</option></select></label>
    <div className="m-fields"><label>Nom complet<input name="name" autoComplete="name" required maxLength={120} /></label><label>Email professionnel<input name="email" type="email" autoComplete="email" required maxLength={200} /></label></div>
    <label>Entreprise ou projet<input name="company" autoComplete="organization" required maxLength={160} /></label>
    <label className="m-hidden" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="m-consent"><input name="consent" type="checkbox" required />J’accepte que ByARMS utilise ces informations pour examiner ma demande et me recontacter. <Link href="/confidentialite">Confidentialité</Link></label>
    <p className="m-note">N’indiquez aucun mot de passe ni document sensible. Vos réponses ne sont pas envoyées à un modèle IA.</p>
    {error && <p className="m-error" role="alert">{error} <a href="mailto:armsjonathan878@gmail.com">Écrire à ByARMS</a></p>}
    <div className="m-form-actions"><button disabled={busy} type="submit" className="m-button">{busy ? 'Enregistrement…' : 'Envoyer ma demande'}</button></div>
  </form>
}
