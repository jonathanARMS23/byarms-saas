import type { Metadata } from 'next'
import { Shell, Intro } from '@/components/Marketing'
import { JsonLd } from '@/components/JsonLd'
import { pageGraph } from '@/lib/schema'
export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Comment ByARMS utilise les données de votre demande de diagnostic : finalités, droits RGPD, services externes.',
  alternates: { canonical: '/confidentialite' },
}
export default function Page(){return <Shell><JsonLd data={pageGraph([{ name: 'Confidentialité', path: '/confidentialite' }])} /><Intro eyebrow="Vos informations" title="Confidentialité" text="Comment les informations de votre diagnostic sont utilisées."/><div className="m-legal"><h2>Responsable et finalité</h2><p>ARMS INTERNATIONAL LTD, company number 17382099, utilise les informations soumises pour examiner votre projet et vous recontacter à votre demande.</p><h2>Informations collectées</h2><p>Nom, email, entreprise ou projet, besoin choisi, contexte, budget facultatif et source de la demande sont enregistrés dans notre outil de suivi commercial. Le consentement et sa date sont conservés avec la demande.</p><h2>Qualification</h2><p>Le besoin choisi sert à orienter la demande. L’équipe examine chaque demande ; aucun seuil de budget ne l’exclut automatiquement. Ce formulaire ne transmet pas vos réponses à un modèle IA et ne sollicite aucun document sensible.</p><h2>Vos demandes</h2><p>Pour demander l’accès, la rectification ou la suppression de vos informations, ou retirer votre consentement au contact, écrivez à <a href="mailto:armsjonathan878@gmail.com">armsjonathan878@gmail.com</a>.</p><h2>Services externes</h2><p>Si vous choisissez de réserver un rendez-vous, vous ouvrez Calendly, qui applique ses propres conditions de traitement. Aucun outil de suivi publicitaire n’est chargé par le diagnostic.</p></div></Shell>}
