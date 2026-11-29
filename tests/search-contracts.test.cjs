const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')
require('ts-node').register({ transpileOnly: true, compilerOptions: { module: 'CommonJS', moduleResolution: 'node' } })
const { CATEGORIES } = require('../lib/content/offers.ts')
const { GUIDE_INDEX, NEW_GUIDES } = require('../lib/content/guides.ts')
const { articleGraph, aboutGraph, siteGraph } = require('../lib/schema.ts')
function loadRoute(relative) {
  const source = fs.readFileSync(path.join(__dirname, '..', relative), 'utf8')
  const ctx = { exports: {}, Response, process, require: name => require(name.startsWith('@/') ? path.join(__dirname, '..', name.slice(2) + '.ts') : name) }
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, ctx)
  return ctx.exports
}
test('machine-readable catalogue advertises current services, not the retired fixed prices', async () => {
  const response = loadRoute('app/llms.txt/route.ts').GET()
  assert.match(response.headers.get('content-type'), /text\/plain/)
  const text = await response.text()
  for (const c of CATEGORIES) for (const p of c.plans) { assert.ok(text.includes(p.name)); assert.ok(text.includes(p.price)) }
  for (const g of GUIDE_INDEX) assert.ok(text.includes('https://byarms.com/guides/' + g.slug))
  assert.ok(!/34 900|29 900|10 semaines|trois minutes|Product Launch|AI Operations/.test(text))
  assert.match(text, /une seule demande active|une demande active|Une seule demande active/i)
})
test('specific search bot groups keep all private exclusions and public access', () => {
  const rules = loadRoute('app/robots.ts').default().rules
  for (const agent of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'ChatGPT-User', 'Google-Extended', 'GPTBot', 'ClaudeBot', '*']) {
    const rule = rules.find(r => [r.userAgent].flat().includes(agent)); assert.ok(rule, agent)
    assert.equal(rule.allow, '/')
    for (const privatePath of ['/admin', '/api', '/onboarding']) assert.ok(rule.disallow.includes(privatePath), `${agent}: ${privatePath}`)
  }
})
test('articles identify the publishing organisation, not a fabricated individual author', () => {
  const org = siteGraph['@graph'].find(g => g['@type'] === 'Organization')
  assert.ok(org.sameAs.includes('https://www.linkedin.com/company/byarms/'))
  for (const g of NEW_GUIDES) {
    const graph = articleGraph({ title: g.title, description: g.description, slug: g.slug, updated: g.updated, citations: g.sources.map(s => s.url) })
    const article = graph['@graph'].find(g => g['@type'] === 'Article')
    assert.equal(article.author['@id'], org['@id'])
    assert.equal(article.dateModified, g.updated); assert.equal(article.headline, g.title)
    assert.ok(article.citation.length > 0)
  }
  assert.equal(aboutGraph['@graph'].find(g => g['@type'] === 'AboutPage').mainEntity['@id'], org['@id'])
})
