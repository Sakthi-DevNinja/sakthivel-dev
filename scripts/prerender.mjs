// Runs after `vite build`: writes one real HTML file per route into dist/,
// each with its own text, title, description, canonical and share tags.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://iamsakthi.in';

const { ROUTES, SCHEDULED, render, renderNotFound, renderScheduled } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replaces exactly one match, and stops the build if index.html no longer has it
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => value);
};
const setMeta = (html, key, value) =>
  swap(html, new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*/?>`),
    `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}" />`);
const dropHomeOnly = html => html.replace(/\s*<!-- home-only:start -->[\s\S]*?<!-- home-only:end -->/g, '');

for (const route of ROUTES) {
  const { html: body, meta } = render(route);
  if (meta.path !== route) throw new Error(`prerender: ${route} rendered as ${meta.path}`);
  if (meta.description.length > 160) throw new Error(`prerender: description of ${route} is over 160 characters`);

  let html = route === '/' ? template : dropHomeOnly(template);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${SITE}${route}" />`);
  html = setMeta(html, 'og:url', SITE + route);
  for (const key of ['og:title', 'twitter:title']) html = setMeta(html, key, meta.title);
  for (const key of ['description', 'og:description', 'twitter:description']) html = setMeta(html, key, meta.description);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);

  const file = path.join(dist, route, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Scheduled pages: an address that works on its date, says nothing before it, and stays out of search results
for (const route of SCHEDULED) {
  let html = dropHomeOnly(template);
  html = swap(html, /<link rel="canonical"[^>]*>\s*/, '');
  html = swap(html, /<meta property="og:url"[^>]*>\s*/, '');
  html = swap(html, /<title>[^<]*<\/title>/, '<title>Sakthivel S | Component Library</title>');
  for (const key of ['og:title', 'twitter:title']) html = setMeta(html, key, 'Sakthivel S | Component Library');
  for (const key of ['robots', 'googlebot']) html = setMeta(html, key, 'noindex');
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${renderScheduled(route)}</div>`);
  await mkdir(path.join(dist, route), { recursive: true });
  await writeFile(path.join(dist, route, 'index.html'), html);
}

// Unknown addresses: Netlify serves 404.html with a real 404 status
let notFound = dropHomeOnly(template);
notFound = swap(notFound, /<link rel="canonical"[^>]*>\s*/, '');
notFound = swap(notFound, /<meta property="og:url"[^>]*>\s*/, '');
notFound = swap(notFound, /<title>[^<]*<\/title>/, '<title>Page not found | Sakthivel S</title>');
for (const key of ['og:title', 'twitter:title']) notFound = setMeta(notFound, key, 'Page not found | Sakthivel S');
notFound = swap(notFound, /<div id="root"><\/div>/, `<div id="root">${renderNotFound()}</div>`);
for (const key of ['robots', 'googlebot']) notFound = setMeta(notFound, key, 'noindex');
await writeFile(path.join(dist, '404.html'), notFound);

// The sitemap is written by hand: stop the build if it misses a page or lists one that is gone
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE, '')).sort();
if (listed.join() !== [...ROUTES].sort().join()) throw new Error('prerender: public/sitemap.xml does not match the routes');

await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`pre-rendered ${ROUTES.length} pages, ${SCHEDULED.length} scheduled + 404.html`);
