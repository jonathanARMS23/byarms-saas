// Read-only smoke checks against a running local or production build.
const assert = require('node:assert/strict')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3102'
const routes = [
  ['/product-launch', ['Build Complete', '10 000 à 35 000 € HT', 'Build Subscription', '1 900 € HT/mois']],
  ['/ai-operations', ['AI Automation', '1 000 à 7 900 € HT', 'AI Integration', '2 000 à 14 900 € HT']],
  ['/care', ['Care Audit', 'À partir de 2 000 € HT', 'Care Remediation', 'À partir de 4 900 € HT']],
]
async function main() {
  for (const [path, text] of routes) {
    const r = await fetch(base + path); assert.equal(r.status, 200)
    const html = await r.text()
    for (const value of text) assert.ok(html.includes(value), `${path}: ${value}`)
    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])['@graph'] || [])
    const service = graphs.find(g => g['@type'] === 'Service'); assert.ok(service)
    assert.equal(service.offers.length, 2)
    for (const offer of service.offers) {
      assert.equal(offer.priceCurrency, 'EUR'); assert.equal(offer.priceSpecification.valueAddedTaxIncluded, false)
      assert.ok(html.includes(offer.name))
    }
    const faq = graphs.find(g => g['@type'] === 'FAQPage'); assert.ok(faq.mainEntity.length >= 5)
    for (const item of faq.mainEntity) assert.ok(html.includes(item.name.replaceAll('&', '&amp;')), 'FAQ must be visible')
    assert.ok(!/34 900|29 900|5 900/.test(html), 'retired prices must not be advertised')
  }
  const redirect = await fetch(base + '/infinite?utm_source=qa', { redirect: 'manual' })
  assert.equal(redirect.status, 308); assert.match(redirect.headers.get('location'), /\/product-launch\?utm_source=qa#subscription$/)
  const missing = await fetch(base + '/page-inexistante-qa'); assert.equal(missing.status, 404)
  for (const path of ['/admin', '/onboarding']) {
    const r = await fetch(base + path, { redirect: 'manual' }); assert.ok(r.status < 500)
    const html = await r.text(); assert.ok((r.headers.get('x-robots-tag') || html).includes('noindex'), `${path}: protect private routes from indexing`)
  }
  for (const offer of ['build', 'ai', 'care', 'subscription', 'product']) {
    const r = await fetch(base + '/diagnostic?offre=' + offer); assert.equal(r.status, 200)
    const html = await r.text(); assert.ok(html.includes('Envoyer ma demande')); assert.ok(!html.includes('Étape 1 sur 3'))
  }
  console.log('PASS: prices, services, visible FAQ/schema, permanent redirect with query, 404, private noindex and all contact routes')
}
main().catch(e => { console.error(e.message); process.exitCode = 1 })
