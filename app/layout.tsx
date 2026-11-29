import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { siteGraph } from '@/lib/schema'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site'
import './globals.css'
import './marketing.css'
import './motion.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | ByARMS' },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: '/',
    siteName: SITE_NAME,
    title: 'ByARMS — Vos ambitions numériques. Notre responsabilité technique.',
    description: 'Build, AI et Care : créer vos produits, intégrer l’IA et fiabiliser vos applications avec une réalisation technique responsable.',
  },
  twitter: { card: 'summary_large_image', images: '/opengraph-image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body><JsonLd data={siteGraph} />{children}</body></html>
}
