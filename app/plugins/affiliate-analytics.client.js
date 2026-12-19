// Mesure des clics vers les marchands (liens rel="sponsored"), uniquement après
// consentement. Un clic = un événement GA4 `affiliate_click`. Les URL marchandes
// ne sont ni lues en entier ni modifiées : seul le domaine du marchand est envoyé.
import { readStoredConsent, useAnalyticsConsent, STORAGE_KEY, clearAnalyticsCookies } from '~/composables/useAnalyticsConsent.js'

// Liens Impact : domaine de redirection propre à chaque programme (Mammotion Europe : mammotiontech.pxf.io).
const MERCHANTS = { 'amazon.fr': 'amazon', 'mammotiontech.pxf.io': 'mammotion' }

function merchantOf(href) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, '')
    return MERCHANTS[host] || host
  } catch { return 'inconnu' }
}

function locationOf(link) {
  const tagged = link.closest('[data-link-location]')
  if (tagged) return tagged.dataset.linkLocation
  if (link.closest('table')) return 'tableau'
  if (link.closest('aside')) return 'encadre_lateral'
  if (link.closest('[aria-labelledby="en-bref"]')) return 'en_bref'
  if (link.closest('p')) return 'source'
  return 'bouton_fiche'
}

// Seuls des chemins de routes connues partent chez Google : forme des routes du site (1 à 3 segments en minuscules,
// chiffres et tirets) ET page rendue sans erreur (un slug inconnu donne une 404). Sinon : /404, titre générique.
const SAFE_PATH = /^\/(?:[a-z0-9-]{1,80}(?:\/[a-z0-9-]{1,80}){0,2})?$/
const GENERIC_PATH = '/404'
let pageError = null
// Barre oblique finale retirée (/guides/ sert la même page que /guides, dont l’URL canonique est sans slash).
const safePath = p => { const n = p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p; return SAFE_PATH.test(n) ? n : null }
const currentPath = () => pageError?.value ? null : safePath(location.pathname)
// Référent du chargement complet (document.referrer) : toujours réduit à son origine, interne comme externe.
// Le statut de la page précédente est inconnu ici : une 404 au slug bien formé (/fiche/jean-dupont-0612…)
// passerait le filtre de forme. Seule la navigation Nuxt donne un référent avec chemin (currentLocation, déjà assaini).
const originOf = url => { try { return new URL(url).origin } catch { return '' } }

// Page vue en cours (déjà nettoyée) : reprise par affiliate_click et comme référent de la navigation suivante.
let currentLocation = ''
let currentReferrer = ''

// Valeurs nettoyées posées au niveau global (`set`) : gtag.js les utilise pour `dl`, `dr` et `dt` de TOUS les hits.
// Sans ce `set`, gtag.js envoie l’URL brute du document (paramètres, slug de 404) et une page vue automatique,
// même avec `send_page_view: false` dans `config` (constaté en production le 09/12/2026).
function setPage(referrer) {
  const path = currentPath()
  currentLocation = location.origin + (path ?? GENERIC_PATH)
  currentReferrer = referrer
  const title = path ? document.title : 'Page introuvable'
  window.gtag('set', { send_page_view: false, page_location: currentLocation, page_referrer: currentReferrer, page_title: title })
  return title
}

// referrer : valeur déjà nettoyée (origine seule, ou currentLocation de la page précédente).
function sendPageView(referrer) {
  const title = setPage(referrer)
  window.gtag('event', 'page_view', { page_location: currentLocation, page_referrer: currentReferrer, page_title: title })
}

function loadGa4(id) {
  if (window.__robotGaLoaded) return
  window.__robotGaLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  // `set` AVANT `js` (et donc avant `config`) : la page vue automatique du conteneur part dès `js` avec ce qui est
  // posé à ce moment-là. Placé après `js`, le `set` ne l’empêche pas (vérifié avec le vrai gtag.js, scénario 17).
  setPage(originOf(document.referrer))
  window.gtag('js', new Date())
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false, send_page_view: false, page_location: currentLocation, page_referrer: currentReferrer })
  sendPageView(originOf(document.referrer))
  const script = document.createElement('script')
  script.async = true
  script.referrerPolicy = 'origin' // la requête vers gtag.js ne porte jamais le chemin de la page

  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

export default defineNuxtPlugin(nuxtApp => {
  const { enabled, choice, bannerOpen } = useAnalyticsConsent()
  if (!enabled) return
  const id = useRuntimeConfig().public.ga4Id
  pageError = useError()
  // Coupe la collecte d’abord, puis nettoie et recharge (seul moyen de décharger gtag.js).
  const cut = () => {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'denied' })
    clearAnalyticsCookies()
    if (window.__robotGaLoaded) location.reload()
  }
  // Accord relu au moment d’envoyer : expiré, effacé ou refusé (ici ou ailleurs) => on coupe, rien ne part.
  const granted = () => {
    const value = readStoredConsent()
    if (value === true && choice.value === true) return true
    if (choice.value === true || window.__robotGaLoaded) { choice.value = value; bannerOpen.value = value === null; cut() }
    return false
  }
  choice.value = readStoredConsent()
  bannerOpen.value = choice.value === null
  if (choice.value === true) loadGa4(id)
  watch(choice, value => { if (value === true) loadGa4(id) })
  // Navigation interne : page vue propre, référent = page précédente sans paramètres.
  let pendingReferrer = null
  useRouter().afterEach((to, from) => { if (from.matched.length && to.path !== from.path) pendingReferrer = currentLocation })
  // Après l’affichage de la nouvelle page (titre à jour), jamais pendant la transition.
  nuxtApp.hook('page:finish', () => {
    const referrer = pendingReferrer
    pendingReferrer = null
    if (referrer && window.__robotGaLoaded && choice.value === true) setTimeout(() => { if (granted()) sendPageView(referrer) }, 0)
  })
  // Retour arrière servi par le cache du navigateur (BFCache) : la page revient sans rechargement ni page:finish.
  // On compte la page vue et on remet page_location/page_referrer de cette page (sinon un clic marchand
  // porterait le référent de la page quittée).
  // Une page en cache ne reçoit pas les événements storage : un accord donné entre-temps dans un autre onglet
  // est relu ici (GA4 se charge alors et envoie la page vue), un refus ferme le bandeau ; un retrait est appliqué par granted().
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    if (window.__robotGaLoaded && choice.value === true) { if (granted()) sendPageView(originOf(document.referrer)); return }
    if (window.__robotGaLoaded) return
    const stored = readStoredConsent()
    if (stored === true) { choice.value = true; bannerOpen.value = false; loadGa4(id) }
    // Refus donné ailleurs pendant la mise en cache : on l'applique sans rien charger (bandeau fermé).
    else if (stored === false) { choice.value = false; bannerOpen.value = false }
  })
  // Choix fait dans un autre onglet : on l’applique ici aussi (retrait = arrêt de la mesure).
  // key === null : localStorage.clear() dans un autre onglet. Relecture seule, jamais de réécriture : pas de boucle.
  window.addEventListener('storage', event => {
    if (event.key !== STORAGE_KEY && event.key !== null) return
    const value = readStoredConsent()
    if (value === true) { if (choice.value !== true) { choice.value = true; bannerOpen.value = false } return }
    if (choice.value === value && !window.__robotGaLoaded) return
    choice.value = value
    bannerOpen.value = value === null
    cut()
  })

  // Un seul écouteur délégué pour tout le site (garde contre un double enregistrement).
  if (window.__robotAffiliateListener) return
  window.__robotAffiliateListener = true
  const track = event => {
    if (event.type === 'auxclick' && event.button !== 1) return // clic molette = ouverture dans un onglet
    const link = event.target instanceof Element ? event.target.closest('a[rel~="sponsored"]') : null
    if (!link || choice.value !== true || typeof window.gtag !== 'function' || !granted()) return
    const path = currentPath()
    const product = path && !path.startsWith('/guides/') ? path.match(/^\/[a-z0-9-]+\/([a-z0-9-]+)$/)?.[1] : undefined
    window.gtag('event', 'affiliate_click', {
      merchant: merchantOf(link.href),
      link_location: locationOf(link),
      page_path: path ?? GENERIC_PATH,
      page_location: location.origin + (path ?? GENERIC_PATH),
      page_referrer: currentReferrer,
      ...(product ? { product_slug: product } : {}),
      transport_type: 'beacon'
    })
  }
  document.addEventListener('click', track, { capture: true })
  document.addEventListener('auxclick', track, { capture: true })
})
