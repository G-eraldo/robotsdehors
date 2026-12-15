// Cohérence du catalogue : slugs uniques, ASIN au bon format, références croisées valides.
import { products } from '../shared/data/products.js'
import { guides, hubs } from '../shared/data/guides.js'
import { categories } from '../shared/data/site.js'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'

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
// Garde-fou marchand (07/12/2026). Règles des guides publiés depuis cette date (les anciens restent à reprendre) :
// 1. visuel utile : un schéma tiré du catalogue (bloc chart) ou une image aux droits confirmés (bloc image) ;
// 2. cohérence chiffrée : chaque valeur chiffrée avec unité (surface, pente, autonomie, bruit, dimensions, durée)
//    doit figurer dans la ligne de catalogue d’un produit du guide (dans la colonne de ce produit pour les tableaux),
//    ou dans editorialFigures avec sa justification (marge éditoriale déclarée). « 400 m² » sans explication échoue.
const RULES_SINCE = '2026-12-07'
const UNIT = String.raw`m²\/h|m²|%|°|dB(?:\(A\))?|min|mm|cm|m|h|ans?`
const NUM = String.raw`\d{1,3}(?:[\s  ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?`
const figRe = new RegExp(String.raw`(?<![\w,.§/-])(${NUM})(?:\s*(?:à|–|-|et)\s*(${NUM}))?[\s  ]*(${UNIT})(?![\wÀ-ÿ²])`, 'g')
const normNum = n => n.replace(/[\s  ]/g, '')
const normUnit = u => u.replace('(A)', '').replace(/^ans?$/, 'an')
function figures (text) {
  const out = new Set()
  const t = String(text).replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/\S+/g, '')
  for (const m of t.matchAll(figRe)) for (const n of [m[1], m[2]].filter(Boolean)) out.add(`${normNum(n)} ${normUnit(m[3])}`)
  return out
}
// Auto-test de l’extracteur (plages, espaces fines, dB(A), liens ignorés).
assert.deepEqual([...figures('1 000 m², 20 à 30 %, 59 dB(A), 1 an, [notice](https://x.fr/500-m²)')], ['1000 m²', '20 %', '30 %', '59 dB', '1 an'])
const textOf = v => typeof v === 'string' ? v : Array.isArray(v) ? v.map(textOf).join('\n') : v && typeof v === 'object' ? Object.values(v).map(textOf).join('\n') : ''
const productFigures = new Map(products.map(p => [p.slug, figures(textOf(p))]))
for (const g of guides.filter(g => g.publishedAt >= RULES_SINCE)) {
  const body = g.body || []
  // Le visuel n’est exigé que pour les guides qui portent un encadré produit (bloc offer) : un guide d’entretien sans lien marchand dans le corps en est dispensé.
  if (body.some(b => b.offer) && !body.some(b => b.chart || b.image)) errors.push(`guide ${g.slug} : aucun visuel utile (schéma du catalogue ou image aux droits confirmés)`)
  const editorial = g.editorialFigures || {}
  for (const [k, why] of Object.entries(editorial)) if (!why || why.length < 20) errors.push(`guide ${g.slug} : chiffre éditorial ${k} sans justification`)
  const allowedEditorial = new Set(Object.keys(editorial).flatMap(k => [...figures(k)]))
  const slugsOfGuide = [...new Set([...(g.products || []), ...body.filter(b => b.offer).map(b => b.offer), ...body.flatMap(b => b.products || [])])]
  const union = new Set(slugsOfGuide.flatMap(s => [...(productFigures.get(s) || [])]))
  const check = (text, allowed, where) => {
    for (const f of figures(text)) if (!allowed.has(f) && !allowedEditorial.has(f)) errors.push(`guide ${g.slug} : « ${f} » (${where}) absent du catalogue des produits cités et non déclaré dans editorialFigures`)
  }
  for (const k of ['title', 'metaTitle', 'description', 'answer']) check(g[k] || '', union, k)
  for (const b of body) {
    if (b.table) {
      // Colonne d’un produit (en-tête = nom du produit) : ses chiffres doivent être les siens.
      const cols = b.table.head.map(h => products.find(p => slugsOfGuide.includes(p.slug) && h.includes(p.name)))
      for (const row of b.table.rows) row.forEach((cell, c) => check(cell, cols[c] ? productFigures.get(cols[c].slug) : union, cols[c] ? `tableau, colonne ${cols[c].name}` : 'tableau'))
    // shortcut: hors tableau, un chiffre est comparé à tous les produits du guide, pas au modèle nommé ; à affiner si une page en cite plus de deux.
    } else check(textOf({ ...b, products: undefined, offer: undefined, chart: undefined }), union, 'texte')
  }
}
for (const c of categories) {
  if (!hubs[c.key]) errors.push(`hub manquant : ${c.key}`)
  if (c.pillarGuide && !guides.some(g => g.slug === c.pillarGuide)) errors.push(`guide pilier introuvable : ${c.pillarGuide}`)
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Contenu : OK (${products.length} produits, ${guides.length} guides)`)
