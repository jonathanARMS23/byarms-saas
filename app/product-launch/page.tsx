import type { Metadata } from 'next'
import { OfferPage } from '@/components/OfferPage'
import { category } from '@/lib/content/offers'
const c = category('build')
export const metadata: Metadata = {
  title: { absolute: c.seoTitle }, description: c.description,
  alternates: { canonical: c.path },
  openGraph: { url: c.path, images: '/opengraph-image', title: c.seoTitle, description: c.description },
  twitter: { card: 'summary_large_image', title: c.seoTitle, description: c.description, images: '/opengraph-image' },
}
export default function Page() { return <OfferPage id="build" /> }
