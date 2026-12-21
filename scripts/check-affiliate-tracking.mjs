// Contrôle de la mesure des clics marchands (sans réseau externe) :
//  - sans identifiant GA4 : ni bandeau ni script Google ;
//  - avec identifiant : rien n'est chargé avant le choix, rien après un refus ;
//  - après acceptation : un clic sur un lien sponsorisé = exactement un événement
//    `affiliate_click`, sans URL marchande ni donnée personnelle, et le lien est intact.
// Google et les marchands sont interceptés : aucun appel réel n'est émis.
// Usage : PLAYWRIGHT_PREFIX=<dossier où playwright est installé> pnpm check:tracking (après pnpm build)
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { createRequire } from 'node:module'

// Playwright est installé hors du projet (npm ne sait pas l’ajouter au node_modules de pnpm sans lockfile).
const { chromium } = createRequire(process.env.PLAYWRIGHT_PREFIX ? `${process.env.PLAYWRIGHT_PREFIX}/` : import.meta.url)('playwright')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const serverFile = resolve(root, '.output/server/index.mjs')
const freePort = () => new Promise((ok, ko) => { const s = createServer(); s.once('error', ko); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)) }) })

async function startServer(env) {
  const port = await freePort()
  const child = spawn(process.execPath, [serverFile], { cwd: root, env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', NUXT_PUBLIC_SITE_LIVE: 'true', NUXT_PUBLIC_AMAZON_TAG: 'test-21', ...env }, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) return { base: `http://127.0.0.1:${port}`, child } } catch { /* démarrage */ }
    await new Promise(r => setTimeout(r, 250))
  }
  child.kill(); throw new Error('serveur Nuxt indisponible')
}

// Faux gtag.js : enregistre ce que la page pousse dans dataLayer.
const fakeGtag = 'window.__gaLoads=(window.__gaLoads||0)+1;'

async function newPage(browser, base) {
  const context = await browser.newContext()
  const page = await context.newPage()
  const external = []
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => {
    const url = route.request().url()
    external.push(url)
    if (url.startsWith('https://www.googletagmanager.com/gtag/js')) return route.fulfill({ contentType: 'text/javascript', body: fakeGtag })
    return route.fulfill({ status: 204, body: '' }) // marchands, polices… : jamais contactés
  })
  context.on('page', p => { if (p !== page) p.close().catch(() => {}) }) // onglets marchands ouverts par target=_blank
  return { context, page, external, gaRequests: () => external.filter(u => u.includes('googletagmanager.com')) }
}

const events = page => page.evaluate(() => (window.dataLayer || []).map(a => Array.from(a)).filter(a => a[0] === 'event' && a[1] === 'affiliate_click').map(a => a[2]))

const product = process.env.CHECK_PRODUCT || '/robots-piscine/zodiac-cnx-20' // fiche dont la source est Amazon : le lien « source » est aussi mesuré
const rubric = `/${product.split('/')[1]}/`
// En CI : Chrome déjà installé sur le runner (PLAYWRIGHT_CHANNEL=chrome), sans téléchargement ni apt.
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {})
const servers = []
try {
  // 1. Sans identifiant GA4 : rien.
  const off = await startServer({ NUXT_PUBLIC_GA4_ID: '' }); servers.push(off.child)
  let s = await newPage(browser, off.base)
  await s.page.goto(off.base + product, { waitUntil: 'networkidle' })
  assert.equal(await s.page.locator('.consent-banner').count(), 0, 'sans GA4 : aucun bandeau')
  await s.page.locator('a[rel~="sponsored"]').first().click()
  assert.equal(s.gaRequests().length, 0, 'sans GA4 : aucun appel Google')
  console.log('Sans identifiant GA4 : ni bandeau ni appel Google — OK')
  await s.context.close()

  const on = await startServer({ NUXT_PUBLIC_GA4_ID: 'G-TEST000000' }); servers.push(on.child)

  // 2. Avant choix puis refus : rien n'est chargé, aucun événement, aucun cookie.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  assert.equal(await s.page.locator('.consent-banner').count(), 1, 'bandeau affiché au premier passage')
  assert.equal(s.gaRequests().length, 0, 'avant choix : aucun appel Google')
  await s.page.getByRole('button', { name: 'Refuser' }).click()
  await s.page.locator('a[rel~="sponsored"]').first().click()
  await s.page.reload({ waitUntil: 'networkidle' })
  assert.equal(await s.page.locator('.consent-banner').count(), 0, 'refus mémorisé')
  assert.equal(s.gaRequests().length, 0, 'après refus : aucun appel Google')
  assert.equal((await s.context.cookies()).filter(c => c.name.startsWith('_ga')).length, 0, 'après refus : aucun cookie _ga')
  console.log('Avant choix et après refus : aucun chargement, aucun cookie — OK')
  await s.context.close()

  // 3. Acceptation : un clic = un événement, lien inchangé, aucune donnée personnelle.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  await s.page.waitForFunction(() => window.__gaLoads === 1)
  const links = s.page.locator('a[rel~="sponsored"]')
  const count = await links.count()
  assert.ok(count >= 1, 'au moins un lien sponsorisé sur la fiche')
  const hrefsBefore = await links.evaluateAll(list => list.map(a => a.getAttribute('href')))
  for (let i = 0; i < count; i++) await links.nth(i).click()
  await links.first().click({ button: 'middle' })
  await links.first().click({ button: 'right' }) // menu contextuel : pas un clic de sortie
  const sent = await events(s.page)
  assert.equal(sent.length, count + 1, `un événement par clic gauche ou molette (${sent.length} pour ${count + 1})`)
  assert.deepEqual([...new Set(sent.map(e => e.merchant))], ['amazon'], 'marchand amazon')
  const allowed = new Set(['merchant', 'link_location', 'page_path', 'page_location', 'page_referrer', 'product_slug', 'transport_type'])
  for (const e of sent) {
    assert.deepEqual(Object.keys(e).filter(k => !allowed.has(k)), [], 'aucun paramètre hors liste')
    assert.equal(e.page_location, on.base + product, 'page_location = fiche courante, sans paramètres')
    assert.ok(!JSON.stringify({ ...e, page_location: '', page_referrer: '' }).includes('http'), 'aucune autre URL transmise')
    assert.ok(!/@|tag=|domid=/.test(JSON.stringify(e)), 'ni e-mail ni identifiant partenaire transmis')
  }
  assert.deepEqual(await links.evaluateAll(list => list.map(a => a.getAttribute('href'))), hrefsBefore, 'URL marchandes inchangées')
  // Nouveau chargement de la fiche : toujours un seul écouteur et un seul gtag.js.
  await s.page.goto(on.base + '/guides', { waitUntil: 'networkidle' })
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.locator('a[rel~="sponsored"]').first().click()
  const after = await events(s.page)
  assert.equal(after.length, 1, 'après rechargement : un seul événement pour un clic')
  assert.equal(await s.page.evaluate(() => window.__gaLoads), 1, 'gtag.js chargé une seule fois')
  console.log(`Après acceptation : ${count + 1} clics → ${sent.length} événements ; exemple ${JSON.stringify(sent[0])} — OK`)

  // 4. Retrait du consentement depuis la page Confidentialité.
  await s.page.goto(on.base + '/confidentialite', { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Modifier mon choix' }).click()
  await Promise.all([s.page.waitForEvent('load'), s.page.getByRole('button', { name: 'Refuser' }).click()])
  const before = s.gaRequests().length
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.locator('a[rel~="sponsored"]').first().click()
  assert.equal(s.gaRequests().length, before, 'après retrait : plus aucun chargement Google')
  assert.equal((await events(s.page)).length, 0, 'après retrait : aucun événement')
  console.log('Retrait du consentement : arrêt de la mesure — OK')
  await s.context.close()

  // 5. Ventilation exacte sur la fiche : 3 liens Amazon (bouton, source, encadré latéral) + molette sur le bouton ; clic droit 0.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  const all = s.page.locator('a[rel~="sponsored"]')
  const before5 = await all.evaluateAll(list => list.map(a => a.getAttribute('href')))
  for (let i = 0; i < await all.count(); i++) await all.nth(i).click()
  await all.first().click({ button: 'middle' })
  await all.first().click({ button: 'right' })
  const tally = {}
  for (const e of await events(s.page)) tally[`${e.merchant}/${e.link_location}`] = (tally[`${e.merchant}/${e.link_location}`] || 0) + 1
  assert.deepEqual(tally, { 'amazon/bouton_fiche': 2, 'amazon/source': 1, 'amazon/encadre_lateral': 1 }, `ventilation ${JSON.stringify(tally)}`)
  const after5 = await all.evaluateAll(list => list.map(a => a.getAttribute('href')))
  assert.deepEqual(after5, before5, 'liens marchands identiques')
  assert.ok(after5.length === 3 && after5.every(h => h.includes('?tag=test-21')), 'identifiants partenaires intacts')
  console.log(`Ventilation : ${JSON.stringify(tally)} (4 Amazon : bouton ×2 avec la molette, source, encadré ; clic droit 0) ; liens intacts — OK`)
  await s.context.close()

  // 5 ter. Guide : le bouton Amazon d’une carte part chez le marchand (pas vers la fiche) et se mesure à part.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + '/guides/quel-robot-piscine-choisir', { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  const card = s.page.locator('article article a[rel~="sponsored"]')
  assert.ok(await card.count() > 1, 'guide : un bouton Amazon par appareil cité')
  await card.first().click()
  const evG = await events(s.page)
  assert.deepEqual(evG.map(e => `${e.merchant}/${e.link_location}`), ['amazon/carte_guide'])
  assert.equal(new URL(s.page.url()).pathname, '/guides/quel-robot-piscine-choisir', 'guide : le clic n’ouvre pas la fiche')
  console.log('Guide : bouton Amazon des cartes mesuré (carte_guide) — OK')
  await s.context.close()

  // 6. URL envoyées à GA4 : ni paramètres, ni ancre, référent externe réduit à son origine, navigation interne propre.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + '/', { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  await s.page.goto(on.base + product + '?utm_source=test&email=a%40b.fr#offres', { waitUntil: 'networkidle', referer: 'https://www.google.com/search?q=secret' })
  const views = () => s.page.evaluate(() => (window.dataLayer || []).map(a => Array.from(a)).filter(a => a[1] === 'page_view' || a[0] === 'config').map(a => a[2] || {}))
  let pv = await views()
  for (const v of pv) assert.ok(!/[?#]|utm|email|secret/.test(JSON.stringify(v)), `paramètres ou ancre transmis : ${JSON.stringify(v)}`)
  const first = pv.find(v => v.page_location)
  assert.equal(first.page_location, on.base + product, 'page_location sans paramètres')
  assert.equal(first.page_referrer, 'https://www.google.com', 'référent externe réduit à son origine')
  assert.ok(pv.some(v => v.send_page_view === false), 'page vue automatique désactivée')
  const pageViews = () => s.page.evaluate(() => (window.dataLayer || []).filter(a => a[1] === 'page_view').length)
  const n6 = await pageViews()
  await s.page.locator('main a[href^="/"]:not([rel~="sponsored"])').first().click()
  await s.page.waitForFunction(n => (window.dataLayer || []).filter(a => a[1] === 'page_view').length > n, n6)
  await s.page.waitForTimeout(500)
  assert.equal(await pageViews(), n6 + 1, 'navigation interne : exactement une page vue de plus')
  pv = await views()
  const last = pv.filter(v => v.page_location).at(-1)
  assert.equal(last.page_referrer, on.base + product, 'navigation interne : référent = page précédente, sans paramètres')
  assert.ok(!/[?#]/.test(last.page_location), 'navigation interne : page_location propre')
  assert.equal(last.page_title, await s.page.title(), 'navigation interne : titre de la nouvelle page')
  console.log(`URL transmises : ${first.page_location} (réf. ${first.page_referrer}) puis ${last.page_location} (réf. ${last.page_referrer}) — OK`)
  await s.context.close()

  // 7. Deux onglets du même navigateur : un retrait dans A arrête la mesure dans B.
  const ctx = await browser.newContext()
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.request().url().startsWith('https://www.googletagmanager.com/gtag/js') ? route.fulfill({ contentType: 'text/javascript', body: fakeGtag }) : route.fulfill({ status: 204, body: '' }))
  const a = await ctx.newPage()
  await a.goto(on.base + product, { waitUntil: 'networkidle' })
  await a.getByRole('button', { name: 'Accepter' }).click()
  const b = await ctx.newPage()
  ctx.on('page', p => { if (p !== a && p !== b) p.close().catch(() => {}) })
  await b.goto(on.base + product, { waitUntil: 'networkidle' })
  assert.equal(await b.evaluate(() => window.__gaLoads), 1, 'onglet B : mesure active avant retrait')
  await a.goto(on.base + '/confidentialite', { waitUntil: 'networkidle' })
  await a.getByRole('button', { name: 'Modifier mon choix' }).click()
  await Promise.all([b.waitForEvent('load'), a.getByRole('button', { name: 'Refuser' }).click()])
  await b.waitForLoadState('networkidle')
  assert.equal(await b.evaluate(() => window.__gaLoads || 0), 0, 'onglet B : gtag.js non rechargé après retrait')
  await b.locator('a[rel~="sponsored"]').first().click()
  assert.equal((await events(b)).length, 0, 'onglet B : aucun événement après retrait')
  assert.equal((await ctx.cookies()).filter(c => c.name.startsWith('_ga')).length, 0, 'aucun cookie _ga')
  console.log('Deux onglets : retrait dans A → B rechargé sans mesure — OK')
  await ctx.close()

  // 8. Clic après navigation interne : l'événement porte la fiche courante et son référent, pas ceux du chargement.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  // Lien de navigation client (carte, encadré) : les liens insérés dans un paragraphe de texte (ContentBlocks) rechargent la page.
  const other = await s.page.locator(`main a[href^="${rubric}"]:not([rel~="sponsored"]):not(p a)`).evaluateAll(l => l.map(a => a.getAttribute('href')).find(h => h !== location.pathname))
  const n8 = await s.page.evaluate(() => (window.dataLayer || []).filter(a => a[1] === 'page_view').length)
  await s.page.locator(`main a[href="${other}"]`).first().click()
  await s.page.waitForFunction(n => (window.dataLayer || []).filter(a => a[1] === 'page_view').length > n, n8)
  await s.page.waitForTimeout(500)
  assert.equal(await s.page.evaluate(() => (window.dataLayer || []).filter(a => a[1] === 'page_view').length), n8 + 1, 'exactement une page vue de plus')
  await s.page.locator('a[rel~="sponsored"]').first().click()
  const ev8 = (await events(s.page)).at(-1)
  assert.equal(ev8.page_location, on.base + other, 'clic après navigation : page_location = nouvelle fiche')
  assert.equal(ev8.page_referrer, on.base + product, 'clic après navigation : référent = fiche précédente')
  assert.equal(ev8.page_path, other, 'clic après navigation : page_path cohérent')
  console.log(`Clic après navigation : ${ev8.page_location} (réf. ${ev8.page_referrer}) — OK`)
  await s.context.close()

  // 9. Refus avec écriture refusée (stockage plein) et accord préexistant : l'accord ne revient pas au rechargement.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  await s.page.goto(on.base + '/confidentialite', { waitUntil: 'networkidle' })
  assert.equal(await s.page.evaluate(() => window.__gaLoads), 1, 'accord préexistant actif')
  await s.page.evaluate(() => { Storage.prototype.setItem = function () { throw new DOMException('plein', 'QuotaExceededError') } })
  await s.page.getByRole('button', { name: 'Modifier mon choix' }).click()
  // Au déchargement, on relève si la collecte a été coupée (consent update denied) avant le rechargement.
  let cut = false
  s.page.on('console', m => { if (m.text() === 'collecte coupée') cut = true })
  await s.page.evaluate(() => addEventListener('beforeunload', () => { if (dataLayer.some(a => a[0] === 'consent' && a[1] === 'update' && a[2]?.analytics_storage === 'denied')) console.log('collecte coupée') }))
  await Promise.all([s.page.waitForEvent('load'), s.page.getByRole('button', { name: 'Refuser' }).click()])
  await s.page.waitForLoadState('networkidle')
  assert.ok(cut, 'collecte coupée (consent denied) avant le rechargement')
  assert.equal(await s.page.evaluate(() => localStorage.getItem('robot-consent')), null, 'ancien accord effacé malgré l’écriture refusée')
  assert.equal(await s.page.evaluate(() => window.__gaLoads || 0), 0, 'après rechargement : GA non réactivé')
  await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
  await s.page.locator('a[rel~="sponsored"]').first().click()
  assert.equal((await events(s.page)).length, 0, 'aucun événement après le refus')
  assert.equal((await s.context.cookies()).filter(c => c.name.startsWith('_ga')).length, 0, 'aucun cookie _ga')
  console.log('Refus avec écriture refusée et accord préexistant : accord effacé, GA non réactivé — OK')
  await s.context.close()

  // 10. Horodatages invalides : accord sans date, date non numérique, date future, accord de plus de 6 mois => refusés.
  for (const [label, at] of [['sans date', undefined], ['date non numérique', '"abc"'], ['date future', 'Date.now() + 86400000'], ['plus de 6 mois', 'Date.now() - 200 * 86400000']]) {
    s = await newPage(browser, on.base)
    await s.page.goto(on.base + product, { waitUntil: 'networkidle' })
    await s.page.evaluate(at => localStorage.setItem('robot-consent', at === undefined ? '{"analytics":true}' : `{"analytics":true,"at":${eval(at)}}`), at)
    await s.page.reload({ waitUntil: 'networkidle' })
    assert.equal(await s.page.evaluate(() => window.__gaLoads || 0), 0, `accord ${label} : GA non chargé`)
    assert.equal(await s.page.locator('.consent-banner').count(), 1, `accord ${label} : choix redemandé`)
    await s.context.close()
  }
  console.log('Horodatages invalides (absent, non numérique, futur, > 6 mois) : accord refusé, choix redemandé — OK')

  // Accord actif puis rendu invalide dans le même onglet (aucun événement storage dans cet onglet).
  async function acceptedThen(change) {
    const t = await newPage(browser, on.base)
    await t.page.goto(on.base + product, { waitUntil: 'networkidle' })
    await t.page.getByRole('button', { name: 'Accepter' }).click()
    await t.page.waitForFunction(() => window.__gaLoads === 1)
    let cut = false
    t.page.on('console', m => { if (m.text() === 'collecte coupée') cut = true })
    await t.page.evaluate(() => addEventListener('beforeunload', () => { if (dataLayer.some(a => a[0] === 'consent' && a[1] === 'update' && a[2]?.analytics_storage === 'denied')) console.log('collecte coupée') }))
    const before = (await events(t.page)).length
    const pvBefore = await t.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').length)
    let sentAtUnload = null
    t.page.on('console', m => { if (m.text().startsWith('envois:')) sentAtUnload = m.text() })
    await t.page.evaluate(([b, p]) => addEventListener('beforeunload', () => console.log(`envois:${dataLayer.filter(a => a[1] === 'affiliate_click').length - b}/${dataLayer.filter(a => a[1] === 'page_view').length - p}`)), [before, pvBefore])
    await Promise.all([t.page.waitForEvent('load'), change(t.page)])
    await t.page.waitForLoadState('networkidle')
    return { t, cut, sentAtUnload }
  }

  // 11. Accord expiré dans un onglet ouvert : le clic marchand ne part pas, la collecte est coupée.
  let r = await acceptedThen(async p => { await p.evaluate(() => localStorage.setItem('robot-consent', JSON.stringify({ analytics: true, at: Date.now() - 200 * 86400000 }))); await p.locator('a[rel~="sponsored"]').first().click() })
  assert.ok(r.cut, 'expiration : collecte coupée avant rechargement'); assert.equal(r.sentAtUnload, 'envois:0/0', 'expiration : aucun clic ni page vue envoyés')
  assert.equal(await r.t.page.evaluate(() => window.__gaLoads || 0), 0, 'expiration : GA non rechargé')
  console.log('Accord expiré dans un onglet ouvert : clic non envoyé, collecte coupée, GA non rechargé — OK')
  await r.t.context.close()

  // 12. Envoi différé revérifié : accord expiré entre la navigation et l'envoi de la page vue.
  r = await acceptedThen(async p => { await p.evaluate(() => localStorage.setItem('robot-consent', JSON.stringify({ analytics: true, at: Date.now() - 200 * 86400000 }))); await p.locator('main a[href^="/"]:not([rel~="sponsored"])').first().click() })
  assert.ok(r.cut, 'envoi différé : collecte coupée'); assert.equal(r.sentAtUnload, 'envois:0/0', 'envoi différé : aucune page vue envoyée')
  console.log('Envoi différé : accord revérifié, aucune page vue après expiration — OK')
  await r.t.context.close()

  // 13. localStorage.clear() dans un autre onglet (événement storage avec key = null) : la mesure s'arrête ici aussi.
  {
    const ctx = await browser.newContext()
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.request().url().startsWith('https://www.googletagmanager.com/gtag/js') ? route.fulfill({ contentType: 'text/javascript', body: fakeGtag }) : route.fulfill({ status: 204, body: '' }))
    const a = await ctx.newPage(); await a.goto(on.base + product, { waitUntil: 'networkidle' }); await a.getByRole('button', { name: 'Accepter' }).click()
    const b = await ctx.newPage(); await b.goto(on.base + '/', { waitUntil: 'networkidle' })
    await Promise.all([a.waitForEvent('load'), b.evaluate(() => localStorage.clear())])
    await a.waitForLoadState('networkidle')
    assert.equal(await a.evaluate(() => window.__gaLoads || 0), 0, 'clear() ailleurs : GA déchargé')
    assert.equal(await a.locator('.consent-banner').count(), 1, 'clear() ailleurs : choix redemandé')
    console.log('localStorage.clear() dans un autre onglet : mesure coupée, choix redemandé — OK')
    await ctx.close()
  }

  // 14. Chemins non éditoriaux : jamais transmis, ni comme page, ni comme référent, ni comme titre ; slash final normalisé.
  s = await newPage(browser, on.base)
  await s.page.goto(on.base + '/', { waitUntil: 'networkidle' })
  await s.page.getByRole('button', { name: 'Accepter' }).click()
  for (const path of ['/robots-tondeuses/Jean.Dupont@exemple.fr', '/robots-tondeuses/jean-dupont-0612345678']) {
    const resp = await s.page.goto(on.base + path, { waitUntil: 'networkidle' })
    // Slug bien formé mais inconnu : 404 (pageError). Chemin non conforme (majuscules, point, @) : rejeté par le filtre, quel que soit le statut.
    if (!/[A-Z@.]/.test(path)) assert.equal(resp.status(), 404, `${path} : 404`)
    const pv14 = (await s.page.evaluate(() => (window.dataLayer || []).filter(a => a[1] === 'page_view').map(a => a[2]))).at(-1)
    assert.equal(pv14.page_location, on.base + '/404', `${path} : chemin généralisé`)
    assert.equal(pv14.page_title, 'Page introuvable', `${path} : titre généralisé`)
    assert.ok(!/jean|dupont|0612|@/i.test(JSON.stringify(await s.page.evaluate(() => window.dataLayer))), `${path} : rien de personnel transmis`)
  }
  const n14 = await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').length)
  await s.page.locator('a[href="/"]').first().click()
  await s.page.waitForFunction(n => dataLayer.filter(a => a[1] === 'page_view').length > n, n14)
  const after14 = (await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').map(a => a[2]))).at(-1)
  assert.equal(after14.page_referrer, on.base + '/404', 'référent interne généralisé')
  // Barre oblique finale (/rubrique/ et /rubrique/fiche/ servent la vraie page) : chemin normalisé, pas /404.
  for (const path of [product, '/' + product.split('/')[1]]) {
    const resp = await s.page.goto(on.base + path + '/', { waitUntil: 'networkidle' })
    assert.equal(resp.status(), 200, `${path}/ : page servie`)
    const pv = (await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').map(a => a[2]))).at(-1)
    assert.equal(pv.page_location, on.base + path, `${path}/ : page_location sans slash final`)
    assert.notEqual(pv.page_title, 'Page introuvable', `${path}/ : vrai titre`)
  }
  await s.page.goto(on.base + product + '/', { waitUntil: 'networkidle' })
  const before14 = (await events(s.page)).length
  await s.page.locator('a[rel~="sponsored"]').first().click()
  const click14 = (await events(s.page)).slice(before14)
  assert.equal(click14.length, 1, 'clic depuis /fiche/ : un événement')
  assert.equal(click14[0].page_path, product, 'clic depuis /fiche/ : page_path sans slash final')
  assert.equal(click14[0].page_location, on.base + product, 'clic depuis /fiche/ : page_location sans slash final')
  assert.equal(click14[0].product_slug, product.split('/').pop(), 'clic depuis /fiche/ : fiche détectée')
  const n14b = await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').length)
  await s.page.locator('main a[href^="/"]:not([rel~="sponsored"])').first().click()
  await s.page.waitForFunction(n => dataLayer.filter(a => a[1] === 'page_view').length > n, n14b)
  const after14b = (await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').map(a => a[2]))).at(-1)
  assert.equal(after14b.page_referrer, on.base + product, 'référent interne depuis /fiche/ : sans slash final')
  console.log('Chemins non éditoriaux (e-mail, téléphone, 404) généralisés ; slash final normalisé, pas /404 — OK')
  await s.context.close()

  // 15. Retrait par removeItem dans un autre onglet (valeur null) : gtag.js et cookies déchargés ici aussi.
  {
    const ctx = await browser.newContext()
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.request().url().startsWith('https://www.googletagmanager.com/gtag/js') ? route.fulfill({ contentType: 'text/javascript', body: fakeGtag }) : route.fulfill({ status: 204, body: '' }))
    const a = await ctx.newPage(); await a.goto(on.base + product, { waitUntil: 'networkidle' }); await a.getByRole('button', { name: 'Accepter' }).click()
    await a.waitForFunction(() => window.__gaLoads === 1)
    const b = await ctx.newPage(); await b.goto(on.base + '/', { waitUntil: 'networkidle' })
    await Promise.all([a.waitForEvent('load'), b.evaluate(() => localStorage.removeItem('robot-consent'))])
    await a.waitForLoadState('networkidle')
    assert.equal(await a.evaluate(() => window.__gaLoads || 0), 0, 'removeItem ailleurs : gtag.js déchargé')
    assert.equal((await ctx.cookies()).filter(c => c.name.startsWith('_ga')).length, 0, 'removeItem ailleurs : aucun cookie _ga')
    console.log('Retrait par removeItem dans un autre onglet : gtag.js déchargé, cookies effacés — OK')
    await ctx.close()
  }

  // 16. Chargement complet depuis une 404 au slug bien formé (nom + téléphone) : le référent initial
  // (document.referrer, chemin complet) est réduit à l'origine ; la navigation Nuxt suivante garde un référent assaini.
  {
    s = await newPage(browser, on.base)
    await s.page.goto(on.base + '/', { waitUntil: 'networkidle' })
    await s.page.getByRole('button', { name: 'Accepter' }).click()
    const leak = '/robots-tondeuses/jean-dupont-0612345678'
    // Une 404 chargée directement porte `Referrer-Policy: no-referrer` (page d'erreur Nuxt). Atteinte par navigation
    // Nuxt, elle garde la politique de la page d'origine (aucune) : le chemin personnel devient document.referrer.
    const n16a = await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').length)
    await s.page.evaluate(p => document.querySelector('#__nuxt').__vue_app__.config.globalProperties.$router.push(p), leak)
    await s.page.waitForFunction(n => dataLayer.filter(a => a[1] === 'page_view').length > n, n16a)
    assert.equal(new URL(s.page.url()).pathname, leak, 'navigation Nuxt vers la 404 au slug personnel')
    assert.equal((await s.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').map(a => a[2]))).at(-1).page_location, on.base + '/404', '404 : chemin généralisé')
    // Chargement complet déclenché depuis cette page : le navigateur transmet le chemin complet (même origine).
    await Promise.all([s.page.waitForNavigation({ waitUntil: 'networkidle' }), s.page.evaluate(p => { location.href = p }, product)])
    assert.equal(await s.page.evaluate(() => document.referrer), on.base + leak, 'précondition : document.referrer contient le chemin de la 404')
    const dl16 = () => s.page.evaluate(() => (window.dataLayer || []).map(a => Array.from(a)))
    const pv16 = (await dl16()).filter(a => a[1] === 'page_view').map(a => a[2])
    assert.equal(pv16.length, 1, 'chargement complet : une page vue')
    assert.equal(pv16[0].page_location, on.base + product, 'chargement complet : page_location = fiche')
    assert.equal(pv16[0].page_referrer, on.base, 'chargement complet : référent interne réduit à l’origine')
    assert.equal((await dl16()).find(a => a[0] === 'config')[2].page_referrer, on.base, 'config : référent réduit à l’origine')
    await s.page.locator('a[rel~="sponsored"]').first().click()
    const ev16 = (await events(s.page)).at(-1)
    assert.equal(ev16.page_referrer, on.base, 'clic : référent réduit à l’origine')
    assert.ok(!/jean|dupont|0612/i.test(JSON.stringify(await dl16())), 'rien de personnel transmis (page vue, config, clic)')
    // Navigation Nuxt ensuite : référent = page précédente assainie (chemin éditorial conservé).
    const n16 = pv16.length
    await s.page.locator(`main a[href^="${rubric}"]:not([rel~="sponsored"]):not(p a)`).first().click()
    await s.page.waitForFunction(n => dataLayer.filter(a => a[1] === 'page_view').length > n, n16)
    const after16 = (await dl16()).filter(a => a[1] === 'page_view').map(a => a[2]).at(-1)
    assert.equal(after16.page_referrer, on.base + product, 'navigation Nuxt : référent assaini conservé')
    console.log(`Chargement complet depuis une 404 personnelle : référent ${pv16[0].page_referrer} (origine seule), puis navigation Nuxt réf. ${after16.page_referrer} — OK`)
    await s.context.close()
  }

  // 17. VRAI gtag.js (googletagmanager.com), hits g/collect interceptés : rien ne part chez Google.
  // Les scénarios précédents simulent gtag et ne voient que le dataLayer ; ici on contrôle ce que gtag.js enverrait
  // réellement : une seule page vue par page, et dl/dr toujours nettoyés (paramètres, ancre, slug de 404, référent).
  // L'ID doit être celui de la vraie propriété : le conteneur Google renvoyé dépend de sa configuration (avec un ID de
  // test, gtag.js n'envoie pas la page vue automatique qui a fait fuiter les URL brutes en production le 09/12/2026).
  // ID public ; aucun hit ne quitte la machine (tous interceptés ci-dessous).
  {
    // En CI, l'ID doit être fourni explicitement (CHECK_GA4_REAL_ID) : un changement de réglage côté GA4 peut alors
    // faire échouer ce scénario sans changement de code, et l'échec doit dire pourquoi.
    const realId = process.env.CHECK_GA4_REAL_ID || (process.env.CI ? '' : 'G-F5T90LE8VH')
    assert.ok(/^G-[A-Z0-9]{6,12}$/.test(realId), 'CHECK_GA4_REAL_ID requis en CI : ID public de la vraie propriété GA4 (contrôle du vrai gtag.js)')
    const gtagUrl = `https://www.googletagmanager.com/gtag/js?id=${realId}`
    const reachable = await fetch(gtagUrl).then(r => r.ok, () => false)
    assert.ok(reachable, `gtag.js injoignable (${gtagUrl}) : contrôle du vrai gtag.js impossible, relancer la CI`)
    const real = await startServer({ NUXT_PUBLIC_GA4_ID: realId }); servers.push(real.child)
    const ctx = await browser.newContext()
    const hits = []
    const unexpected = []
    // Liste blanche : gtag.js (chargé), hits */collect de google-analytics.com (lus puis 204) et pages marchandes
    // (204, aucune visite réelle). Toute autre requête externe, Google ou non, est un canal non prévu :
    // interrompue (abort, rien ne part) et signalée.
    const merchantHost = /(^|\.)(amazon\.fr|mammotiontech\.pxf\.io)$/
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => {
      const req = route.request()
      const url = new URL(req.url())
      if (url.hostname === 'www.googletagmanager.com' && url.pathname === '/gtag/js') return route.continue()
      if (/(^|\.)google-analytics\.com$/.test(url.hostname) && url.pathname.endsWith('/collect')) {
        const body = req.postData()
        for (const e of (body ? body.split(/\r?\n/).filter(Boolean).map(l => new URLSearchParams(l)) : [url.searchParams])) {
          const get = k => e.get(k) ?? url.searchParams.get(k)
          hits.push({ tid: url.searchParams.get('tid'), en: get('en'), dl: get('dl'), dr: get('dr'), dt: get('dt'), raw: req.url() + '\n' + (body || '') })
        }
        return route.fulfill({ status: 204, body: '' })
      }
      if (merchantHost.test(url.hostname)) return route.fulfill({ status: 204, body: '' })
      unexpected.push(req.url().slice(0, 200))
      return route.abort()
    })
    const p = await ctx.newPage()
    ctx.on('page', x => { if (x !== p) x.close().catch(() => {}) })
    const pageViews = () => hits.filter(h => h.en === 'page_view')
    const waitPageViews = async n => { const end = Date.now() + 20000; while (pageViews().length < n && Date.now() < end) await p.waitForTimeout(200) }
    const gtagReady = () => p.waitForFunction(() => typeof window.google_tag_manager === 'object', null, { timeout: 20000 })
    const leak = '/robots-tondeuses/jean-dupont-0612345678'
    await p.goto(real.base + product + '?utm_source=test&email=a%40b.fr#offres', { waitUntil: 'networkidle', referer: 'https://www.google.com/search?q=secret' })
    await p.getByRole('button', { name: 'Accepter' }).click()
    await gtagReady()
    await waitPageViews(1)
    // Navigation Nuxt vers une autre fiche, puis vers une 404 au slug personnel.
    const other = await p.locator(`main a[href^="${rubric}"]:not([rel~="sponsored"]):not(p a)`).evaluateAll(l => l.map(a => a.getAttribute('href')).find(h => h !== location.pathname))
    await p.locator(`main a[href="${other}"]`).first().click()
    await waitPageViews(2)
    await p.evaluate(x => document.querySelector('#__nuxt').__vue_app__.config.globalProperties.$router.push(x), leak)
    await waitPageViews(3)
    // Chargement complet depuis la 404 : nouveau gtag.js, référent document = chemin de la 404.
    await Promise.all([p.waitForNavigation({ waitUntil: 'networkidle' }), p.evaluate(x => { location.href = x + '?utm_campaign=test' }, product)])
    await gtagReady()
    await waitPageViews(4)
    await p.locator('a[rel~="sponsored"]').first().click()
    const clickInLayer = await p.evaluate(() => dataLayer.some(a => a[0] === 'event' && a[1] === 'affiliate_click'))
    // gtag.js groupe les événements et les envoie quelques secondes plus tard : on attend l'envoi du clic,
    // puis 5 s de plus pour qu'une page vue doublée envoyée en retard soit vue.
    { const end = Date.now() + 15000; while (!hits.some(h => h.en === 'affiliate_click') && Date.now() < end) await p.waitForTimeout(250) }
    await p.waitForTimeout(5000)
    assert.equal(pageViews().length, 4, `vrai gtag.js : une page vue par page (4 attendues), reçues ${pageViews().length} : ${JSON.stringify(pageViews().map(h => h.dl))}`)
    // Départ vers l'accueil puis retour arrière : une page vue par page affichée, y compris une page restaurée
    // depuis le cache du navigateur (BFCache, écouteur pageshow), avec un dl propre.
    await p.evaluate(() => { window.__persisted = false; addEventListener('pageshow', e => { if (e.persisted) window.__persisted = true }) })
    await p.goto(real.base + '/', { waitUntil: 'networkidle' })
    await gtagReady()
    await waitPageViews(5)
    await p.goBack({ waitUntil: 'networkidle' })
    await waitPageViews(6)
    const restored = await p.evaluate(() => window.__persisted === true).catch(() => false)
    // Chrome piloté par Playwright recharge souvent au lieu de servir le BFCache : on rejoue alors l'événement
    // de restauration (pageshow, persisted) pour contrôler l'écouteur : une page vue de plus, dl propre.
    let expected = 6
    if (!restored) {
      await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
      expected = 7
      await waitPageViews(7)
    }
    await p.waitForTimeout(5000)
    const pv = pageViews()
    assert.ok(hits.length && hits.every(h => h.tid === realId), 'vrai gtag.js : hits de la vraie propriété')
    assert.deepEqual(unexpected, [], 'vrai gtag.js : aucune requête externe hors liste blanche')
    const allowedEvents = new Set(['page_view', 'affiliate_click', 'user_engagement', 'first_visit', 'session_start'])
    assert.deepEqual(hits.map(h => h.en).filter(en => !allowedEvents.has(en)), [], 'vrai gtag.js : aucun événement hors liste (mesure améliorée désactivée)')
    assert.equal(pv.length, expected, `vrai gtag.js : une page vue par page affichée (${expected} attendues), reçues ${pv.length} : ${JSON.stringify(pv.map(h => h.dl))}`)
    assert.deepEqual(pv.map(h => h.dl), [real.base + product, real.base + other, real.base + '/404', real.base + product, real.base + '/', real.base + product, ...(restored ? [] : [real.base + product])], 'vrai gtag.js : dl nettoyés')
    assert.ok(clickInLayer, 'vrai gtag.js : affiliate_click dans le dataLayer')
    assert.ok(hits.some(h => h.en === 'affiliate_click' && h.dl === real.base + product), 'vrai gtag.js : affiliate_click envoyé avec dl propre')
    for (const h of hits) {
      assert.ok(!/[?#]|utm|email|secret|jean|dupont|0612|amazon\.|tag=/i.test(`${h.dl} ${h.dr ?? ''} ${h.dt ?? ''}`), `vrai gtag.js : donnée brute dans ${h.en} : ${h.dl} / ${h.dr}`)
      assert.ok(!/utm_|email|%40|jean|dupont|0612|secret|amazon\.|link_url|tag%3D/i.test(h.raw.replace(/[?&]dl=[^&\n]*|[?&]dr=[^&\n]*/g, '')), `vrai gtag.js : donnée brute ailleurs dans le hit ${h.en}`)
    }
    assert.ok(hits.every(h => h.dr === null || h.dr === '' || h.dr === 'https://www.google.com' || h.dr === real.base || h.dr.startsWith(real.base + '/')), 'vrai gtag.js : dr nettoyé')
    console.log(`Vrai gtag.js : ${pv.length} pages vues pour ${expected} pages affichées (retour arrière ${restored ? 'depuis le BFCache' : 'rechargé par ce navigateur, puis restauration BFCache rejouée par pageshow'}), dl ${pv.map(h => new URL(h.dl).pathname).join(' → ')}, événements ${[...new Set(hits.map(h => h.en))].join(', ')}, aucune requête hors liste blanche — OK`)
    await ctx.close()
  }
  // 18. Page mise en cache (BFCache) avant tout choix, accord donné ailleurs, puis page restaurée : une page en
  // cache ne reçoit pas l'événement storage ; pageshow relit l'accord, charge GA4 et envoie la page vue.
  {
    const t = await newPage(browser, on.base)
    await t.page.goto(on.base + product, { waitUntil: 'networkidle' })
    assert.equal(await t.page.locator('.consent-banner').count(), 1, 'BFCache : bandeau avant choix')
    // Écriture dans la même page : aucun événement storage ici, comme pour une page en cache.
    await t.page.evaluate(() => localStorage.setItem('robot-consent', JSON.stringify({ analytics: true, at: Date.now() })))
    assert.equal(await t.page.evaluate(() => window.__gaLoads || 0), 0, 'BFCache : GA non chargé avant restauration')
    await t.page.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
    await t.page.waitForFunction(() => window.__gaLoads === 1)
    const pv18 = await t.page.evaluate(() => dataLayer.filter(a => a[1] === 'page_view').map(a => a[2]))
    assert.equal(pv18.length, 1, 'BFCache : une page vue après restauration')
    assert.equal(pv18[0].page_location, on.base + product, 'BFCache : page_location propre')
    await t.page.waitForFunction(() => !document.querySelector('.consent-banner'))
    console.log('Page restaurée du BFCache après un accord donné ailleurs : GA4 chargé, une page vue, bandeau fermé — OK')
    await t.context.close()
  }
  // 19. Même situation avec un REFUS donné ailleurs : la page restaurée ferme le bandeau, ne charge rien, n'envoie rien.
  {
    const t = await newPage(browser, on.base)
    await t.page.goto(on.base + product, { waitUntil: 'networkidle' })
    assert.equal(await t.page.locator('.consent-banner').count(), 1, 'BFCache refus : bandeau avant choix')
    await t.page.evaluate(() => localStorage.setItem('robot-consent', JSON.stringify({ analytics: false, at: Date.now() })))
    await t.page.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
    await t.page.waitForFunction(() => !document.querySelector('.consent-banner'))
    await t.page.locator('a[rel~="sponsored"]').first().click()
    await t.page.waitForTimeout(300)
    assert.equal(await t.page.evaluate(() => window.__gaLoads || 0), 0, 'BFCache refus : GA non chargé')
    assert.equal(t.gaRequests().length, 0, 'BFCache refus : aucun appel Google')
    assert.equal(await t.page.evaluate(() => (window.dataLayer || []).filter(a => a[0] === 'event').length), 0, 'BFCache refus : aucun événement')
    console.log('Page restaurée du BFCache après un refus donné ailleurs : bandeau fermé, rien chargé ni envoyé — OK')
    await t.context.close()
  }
  console.log('Mesure des clics marchands : contrôles OK.')
} finally {
  await browser.close()
  for (const c of servers) c.kill()
}
