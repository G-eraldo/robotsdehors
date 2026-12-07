// IndexNow (guide, module 9) : prévient Bing et les moteurs compatibles des pages nouvelles ou modifiées.
// À lancer seulement APRÈS le garde-fou et la mise en ligne vérifiée : node scripts/indexnow.mjs /guides/a /robots-tondeuses/b
// La clé est publique par conception : elle est servie à https://lerobotideal.fr/fc248555cea7d54866407539ed7f4dcd.txt
const key = 'fc248555cea7d54866407539ed7f4dcd'
const host = 'lerobotideal.fr'
const paths = process.argv.slice(2)
if (!paths.length || paths.some(p => !p.startsWith('/'))) { console.error('Usage : node scripts/indexnow.mjs /chemin [/chemin…]'); process.exit(1) }
const keyRes = await fetch(`https://${host}/${key}.txt`)
if (!keyRes.ok || (await keyRes.text()).trim() !== key) { console.error('Clé IndexNow absente de la production : déployer avant d’envoyer.'); process.exit(1) }
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: paths.map(p => `https://${host}${p}`) })
})
console.log(`IndexNow : HTTP ${res.status} pour ${paths.length} URL`)
if (res.status >= 300) process.exit(1)
