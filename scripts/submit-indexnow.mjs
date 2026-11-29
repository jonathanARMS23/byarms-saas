// Not automatic: run only after verifying the matching production deployment.
// Default is a dry run. Notifications are restricted to public canonical sitemap URLs.
import { readFile } from 'node:fs/promises'
const config = JSON.parse(await readFile(new URL('./indexnow.json', import.meta.url), 'utf8'))
if (config.host !== 'byarms.com' || !/^[a-f0-9]{32}\.txt$/.test(config.keyFile)) throw new Error('Unexpected IndexNow configuration')
const key = (await readFile(new URL(`../public/${config.keyFile}`, import.meta.url), 'utf8')).trim()
if (config.keyFile !== `${key}.txt`) throw new Error('Key file mismatch')
const base = `https://${config.host}`
const r = await fetch(base + '/sitemap.xml', { signal: AbortSignal.timeout(30000) })
if (!r.ok) throw new Error(`Sitemap HTTP ${r.status}`)
const xml = await r.text()
const urlList = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replaceAll('&amp;', '&')))]
if (!urlList.length || urlList.length > 10000) throw new Error('Unexpected sitemap size')
for (const url of urlList) {
  const u = new URL(url)
  if (u.origin !== base || /^\/(admin|api|onboarding)(\/|$)/.test(u.pathname) || u.search || u.hash) throw new Error('Non-public or non-canonical URL in sitemap')
}
if (!process.argv.includes('--submit')) {
  console.log(JSON.stringify({ mode: 'dry-run', host: config.host, urls: urlList.length, note: 'No URL notification sent; use --submit after production verification.' }))
} else {
  const keyLocation = base + '/' + config.keyFile
  const proof = await fetch(keyLocation, { signal: AbortSignal.timeout(30000) })
  if (!proof.ok || (await proof.text()).trim() !== key) throw new Error('Production ownership file is missing or does not match')
  const response = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: config.host, key, keyLocation, urlList }), signal: AbortSignal.timeout(30000) })
  console.log(JSON.stringify({ mode: 'submitted', host: config.host, urls: urlList.length, status: response.status, accepted: [200, 202].includes(response.status), note: 'Receipt only; not proof of indexing, ranking or LLM citation.' }))
  if (![200, 202].includes(response.status)) process.exitCode = 1
}
