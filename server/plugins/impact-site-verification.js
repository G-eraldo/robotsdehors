// Vérification du site par Impact (programme d’affiliation) : balise exigée telle quelle dans le <head> de l’accueil.
// Injectée au rendu serveur, car useHead/app.head écarte une balise meta sans attribut content (unhead).
const TAG = '<meta name="impact-site-verification" value="5b257934-4715-483d-9551-f9f7fb6adc48">'

export default defineNitroPlugin(nitroApp => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    if (event.path.split('?')[0] === '/') html.head.push(TAG)
  })
})
