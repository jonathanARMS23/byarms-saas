// Uses only the configured local database; all rows created by this test are removed.
const assert = require('node:assert/strict')
const { loadEnvConfig } = require('@next/env')
loadEnvConfig(process.cwd())
const { PrismaClient } = require('@prisma/client')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3102'
for (const host of [new URL(base).hostname, new URL(process.env.DATABASE_URL).hostname]) {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(host)) throw new Error('Local integration tests only')
}
const prisma = new PrismaClient()
const email = `marketing-qa-${Date.now()}@example.invalid`
const payload = { name: 'TEST Marketing QA', company: 'TEST Local Build AI Care', email, consent: true, website: '', answers: { offer: 'ai', problem: 'TEST Local : automatiser un processus de facturation.', size: 'unspecified', budget: '1-3', timing: 'unspecified', sponsor: 'unspecified', readiness: 'unspecified' } }
const post = (body, origin = base) => fetch(base + '/api/diagnostic', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(body) })
async function main() {
  assert.equal((await post(payload, 'https://other.invalid')).status, 403)
  assert.equal((await post({ ...payload, consent: false })).status, 400)
  assert.equal((await post({ ...payload, answers: { ...payload.answers, offer: 'invalid' } })).status, 400)
  assert.equal((await post({ ...payload, answers: { ...payload.answers, problem: 'short' } })).status, 400)
  assert.equal((await post({ ...payload, website: 'spam' })).status, 200)
  assert.equal(await prisma.demande.count({ where: { email } }), 0)
  for (const [offer, label, budget] of [['build', 'Build', '10-35'], ['subscription', 'Build Subscription', 'monthly'], ['ai', 'AI', '1-3'], ['care', 'Care', 'unknown'], ['product', 'Build', 'under15']]) {
    const r = await post({ ...payload, answers: { ...payload.answers, offer, budget } })
    assert.equal(r.status, 201, `${offer} must be recorded`)
    const { id } = await r.json()
    const row = await prisma.demande.findUnique({ where: { id } })
    assert.equal(row.sujet, `Diagnostic / ${label}`)
    assert.equal(row.budget, budget)
    assert.match(row.message, /Consentement contact/)
    assert.match(row.message, /Orientation : meeting/)
  }
  console.log('PASS: origin, consent, invalid input, honeypot, all 4 new inquiry paths, legacy compatibility and persistence')
}
main().catch(e => { console.error(e.message); process.exitCode = 1 }).finally(async () => { await prisma.demande.deleteMany({ where: { email } }); await prisma.$disconnect() })
