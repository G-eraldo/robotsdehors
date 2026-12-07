// Démarre le serveur compilé en mode « live », parcourt toutes les URL du sitemap et des liens internes,
// et vérifie : statut 200, un seul H1, title (≤ 65 car.), meta description, canonical, robots indexable,
// liens Amazon et fabricants (Impact) en rel=sponsored. Garde-fou (guide, modules 6 et 10) : identifiant Amazon unique,
// mention d’affiliation sur chaque page, titles et descriptions uniques, page fille liée à sa page mère, aucune page orpheline.
// Usage : pnpm build && pnpm check:seo
import { spawn } from 'node:child_process'
import { products } from '../shared/data/products.js'
import { guides } from '../shared/data/guides.js'

const PORT = 3999
const base = `http://localhost:${PORT}`
const server = spawn('node', ['.output/server/index.mjs'], {
  env: { ...process.env, PORT: String(PORT), NUXT_PUBLIC_SITE_LIVE: 'true', NUXT_PUBLIC_SITE_URL: base, NUXT_PUBLIC_AMAZON_TAG: 'test-21' },
  stdio: 'ignore'
})
const sleep = ms => new Promise(r => setTimeout(r, ms))
const errors = []
const partnerSeen = new Set()
const titles = new Map()
const descs = new Map()
const inbound = new Map() // page → pages qui la lient
let sitemapPaths = []
try {
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/robots.txt'); break } catch { await sleep(200) } }
  const sitemap = await (await fetch(base + '/sitemap.xml')).text()
  const queue = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
  sitemapPaths = [...queue]
  const seen = new Set()
  while (queue.length) {
    const path = queue.shift()
    if (seen.has(path)) continue
    seen.add(path)
    const res = await fetch(base + path)
    if (res.status !== 200) { errors.push(`${path} → HTTP ${res.status}`); continue }
    const html = await res.text()
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
    const h1 = (html.match(/<h1[\s>]/g) || []).length
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
    const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? ''
    if (!title) errors.push(`${path} : title manquant`)
    else if (title.length > 65) errors.push(`${path} : title long (${title.length}) « ${title} »`)
    if (h1 !== 1) errors.push(`${path} : ${h1} H1`)
    if (desc.length < 50 || desc.length > 170) errors.push(`${path} : description ${desc.length} car.`)
    if (canonical !== base + path) errors.push(`${path} : canonical ${canonical}`)
    const legal = ['/mentions-legales', '/confidentialite'].includes(path)
    if (!legal && !robots.startsWith('index')) errors.push(`${path} : robots ${robots}`)
    for (const a of html.matchAll(/<a [^>]*href="(https:\/\/www\.amazon\.fr[^"]*)"[^>]*>/g)) {
      if (!/rel="[^"]*sponsored/.test(a[0])) errors.push(`${path} : lien Amazon sans rel=sponsored`)
      if (!a[1].includes('tag=test-21')) errors.push(`${path} : lien Amazon sans tag`)
      const tags = [...a[1].matchAll(/[?&](?:amp;)?tag=([^&"]+)/g)].map(m => m[1])
      if (tags.some(t => t !== 'test-21')) errors.push(`${path} : lien Amazon avec un autre identifiant (${tags.join(', ')})`)
    }
    if (!html.includes('En tant que Partenaire Amazon')) errors.push(`${path} : mention d’affiliation Amazon absente`)
    if (titles.has(title)) errors.push(`${path} : title identique à ${titles.get(title)}`)
    else titles.set(title, path)
    if (descs.has(desc)) errors.push(`${path} : description identique à ${descs.get(desc)}`)
    else descs.set(desc, path)
    const g = guides.find(g => path === `/guides/${g.slug}`)
    if (g?.parent && !html.includes(`href="/guides/${g.parent}"`)) errors.push(`${path} : pas de lien vers sa page mère /guides/${g.parent}`)
    for (const p of products.filter(p => p.partner?.url)) for (const a of html.matchAll(/<a [^>]*>/g)) {
      if (!a[0].includes(`href="${p.partner.url.replaceAll('&', '&amp;')}"`)) continue
      if (path.endsWith(`/${p.slug}`)) partnerSeen.add(p.slug)
      if (!/rel="[^"]*sponsored/.test(a[0])) errors.push(`${path} : lien ${p.partner.name} sans rel=sponsored`)
    }
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const p = m[1]
      if (p !== path) { if (!inbound.has(p)) inbound.set(p, new Set()); inbound.get(p).add(path) }
      if (!p.startsWith('/_nuxt') && !/\.(svg|png|ico|xml|txt)$/.test(p) && !seen.has(p)) queue.push(p)
    }
  }
  for (const p of products.filter(p => p.partner?.url && !partnerSeen.has(p.slug))) errors.push(`${p.slug} : lien ${p.partner.name} absent de la fiche`)
  for (const p of sitemapPaths) if (p !== '/' && !inbound.get(p)?.size) errors.push(`${p} : page orpheline (aucun lien interne)`)
  console.log(`${seen.size} pages contrôlées.`)
} finally {
  server.kill()
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('SEO : OK')
