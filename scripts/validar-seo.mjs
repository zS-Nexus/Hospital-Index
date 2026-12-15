import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const base = 'https://zs-nexus.github.io/Hospital-Index/';
const paginas = ['', 'seguridad.html', 'estandares.html', 'entrega-local.html', 'integracion.html'];
const sitemap = readFileSync('docs/sitemap.xml', 'utf8');
assert.match(sitemap, /xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0\.9"/);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1]);
assert.equal(new Set(urls).size, paginas.length, 'Sitemap incompleto o duplicado');
for (const pagina of paginas) {
  const archivo = 'docs/' + (pagina || 'index.html');
  assert.ok(existsSync(archivo), 'Falta ' + archivo);
  const html = readFileSync(archivo, 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/i, archivo + ': falta título');
  assert.match(html, /<meta[^>]+name="description"[^>]+content="[^"]+"/i, archivo + ': falta descripción');
  assert.ok(html.includes('rel="canonical" href="' + base + pagina + '"'), archivo + ': canonical incorrecto');
  for (const meta of html.match(/<meta\b[^>]*>/gi) || []) {
    if (/name=["'](?:robots|googlebot)["']/i.test(meta)) assert.doesNotMatch(meta, /\bnoindex\b/i);
  }
  assert.ok(urls.includes(base + pagina), archivo + ': URL ausente del sitemap');
}
const robots = readFileSync('docs/robots.txt', 'utf8');
assert.doesNotMatch(robots, /^Disallow:\s*\/(?:\s|$)/im, 'Bloqueo del sitio público');
assert.ok(robots.includes('Sitemap: ' + base + 'sitemap.xml'));
console.log(`SEO público: ${paginas.length} páginas, títulos, descripciones, canonical y sitemap comprobados. Esto no garantiza indexación en Google.`);
