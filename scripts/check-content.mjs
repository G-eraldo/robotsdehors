// Cohérence du catalogue : slugs uniques, ASIN au bon format, références croisées valides.
import { products } from '../shared/data/products.js'
import { guides, hubs } from '../shared/data/guides.js'
import { categories } from '../shared/data/site.js'
import { existsSync } from 'node:fs'

const errors = []
const slugs = new Set()
for (const p of products) {
  if (slugs.has(p.slug)) errors.push(`slug en double : ${p.slug}`)
  slugs.add(p.slug)
  if (!/^B0[A-Z0-9]{8}$/.test(p.asin)) errors.push(`${p.slug} : ASIN invalide ${p.asin}`)
  if (!categories.some(c => c.key === p.category)) errors.push(`${p.slug} : catégorie inconnue`)
  for (const k of ['bestFor', 'type', 'sourceUrl', 'checkedAt']) if (!p[k]) errors.push(`${p.slug} : ${k} manquant`)
  if (!p.strengths?.length || !p.limits?.length) errors.push(`${p.slug} : points forts/limites manquants`)
  if (p.partner && (!p.partner.name || (p.partner.url && !/^https:\/\/(?!www\.amazon\.)[^/\s]+\/\S+$/.test(p.partner.url)))) errors.push(`${p.slug} : lien partenaire invalide`)
  if (p.image && (!p.image.alt || !p.image.caption || !p.image.credit || !p.image.src?.startsWith('/images/') || !existsSync(`public${p.image.src}`))) errors.push(`${p.slug} : image sans fichier, alt, légende ou crédit`)
}
for (const g of guides) for (const s of g.products || []) if (!slugs.has(s)) errors.push(`guide ${g.slug} : produit inconnu ${s}`)
// Garde-fou (guide, module 6) : encadrés produit hors catalogue, page mère inexistante, titres et descriptions en double.
const guideSlugs = new Set(guides.map(g => g.slug))
for (const g of guides) {
  for (const b of g.body || []) if (b.offer && !slugs.has(b.offer)) errors.push(`guide ${g.slug} : encadré produit hors catalogue ${b.offer}`)
  if (g.parent && !guideSlugs.has(g.parent)) errors.push(`guide ${g.slug} : page mère inconnue ${g.parent}`)
}
for (const p of products) if (p.guide && !guideSlugs.has(p.guide)) errors.push(`${p.slug} : guide inconnu ${p.guide}`)
for (const key of ['title', 'metaTitle', 'description']) {
  const seen = new Map()
  for (const g of guides) if (g[key]) { if (seen.has(g[key])) errors.push(`${key} en double : ${seen.get(g[key])} et ${g.slug}`); seen.set(g[key], g.slug) }
}
for (const c of categories) {
  if (!hubs[c.key]) errors.push(`hub manquant : ${c.key}`)
  if (c.pillarGuide && !guides.some(g => g.slug === c.pillarGuide)) errors.push(`guide pilier introuvable : ${c.pillarGuide}`)
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Contenu : OK (${products.length} produits, ${guides.length} guides)`)
