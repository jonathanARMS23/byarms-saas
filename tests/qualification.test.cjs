const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const context = { exports: {} }
vm.runInNewContext(ts.transpileModule(fs.readFileSync(require('node:path').join(__dirname, '../lib/qualification.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context)
const { qualify, choices, offerLabels } = context.exports
const request = { offer: 'ai', size: 'small', budget: '1-3', timing: 'later', sponsor: 'no', readiness: 'unknown', problem: 'Un processus manuel à automatiser.' }
test('small AI projects can request a conversation without a large budget or sponsor', () => assert.equal(qualify(request).route, 'meeting'))
test('Care and subscription inquiries are not routed to a paid Blueprint', () => {
  for (const offer of ['care', 'subscription']) assert.equal(qualify({ ...request, offer }).route, 'meeting')
})
test('an unknown budget never excludes a prospect', () => {
  for (const offer of ['build', 'ai', 'care', 'subscription']) assert.equal(qualify({ ...request, offer, budget: 'unknown' }).route, 'meeting')
})
test('uncertain prospects get clarification, without an imposed paid service', () => assert.equal(qualify({ ...request, offer: 'unsure' }).route, 'clarify'))
test('an old product link and an already open legacy form remain compatible', () => {
  assert(choices.offer.includes('product')); assert(choices.budget.includes('under15'))
  assert.equal(offerLabels.product, 'Build'); assert.equal(qualify({ ...request, offer: 'product', budget: 'under15' }).route, 'meeting')
})
