import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-27',
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      siteUrl: 'https://lerobotideal.fr',
      siteLive: false,
      amazonTag: '',
      // Identifiant de flux GA4 (G-XXXXXXXXXX), propriété propre au site. Vide : aucun bandeau, aucun chargement Google.
      ga4Id: ''
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#f4f7f4' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  // Guide absorbé par sa rubrique (décision du 29/11/2026) : redirection permanente.
  routeRules: {
    // Politique explicite (revue Victor, PR #16) : vers un autre site, seule l'origine part dans le Referer,
    // même pour un navigateur dont le réglage par défaut serait plus large.
    '/**': { headers: { 'referrer-policy': 'strict-origin-when-cross-origin' } },
    '/guides/quel-robot-tondeuse-choisir': { redirect: { to: '/robots-tondeuses', statusCode: 301 } },
    '/robots-tondeuses/dreame-a1-pro': { redirect: { to: '/robots-tondeuses/dreame-a2-1200', statusCode: 301 } }
  },
  nitro: { compressPublicAssets: true }
})
