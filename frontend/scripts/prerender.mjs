import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { SITE_URL, routeMeta, structuredData } from '../src/data/seo.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const server = await createServer({ root, server: { middlewareMode: true }, appType: 'custom' });

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  for (const [path, meta] of Object.entries(routeMeta)) {
    const url = `${SITE_URL}${path}`;
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(meta.title)}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*/, `$1${escape(meta.description)}`)
      .replace(/(<link\s+rel="canonical"\s+href=")[^"]*/, `$1${url}`);
    for (const [key, value] of Object.entries({ 'og:title': meta.title, 'og:description': meta.description, 'og:url': url, 'twitter:title': meta.title, 'twitter:description': meta.description })) {
      html = html.replace(new RegExp(`(<meta\\s+(?:property|name)="${key}"\\s+content=")[^"]*`), `$1${escape(value)}`);
    }
    html = html.replace(/(<script id="structured-data" type="application\/ld\+json">)[\s\S]*?<\/script>/, `$1${JSON.stringify(structuredData(path)).replaceAll('<', '\\u003c')}</script>`);
    html = html.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
    const directory = new URL(path === '/' ? './' : './about/', dist);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), html);
    console.log(`Prerendered ${path}`);
  }
  // Unknown URLs must remain actual, non-indexable 404s on GitHub Pages.
  const notFound = template
    .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Hassaan Mughal</title>')
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, follow" />')
    .replace(/<link\s+rel="canonical"[^>]*>/, '')
    .replace(/<script id="structured-data"[\s\S]*?<\/script>/, '')
    .replace(/<script type="module"[^>]*><\/script>/g, '')
    .replace('<div id="root"></div>', '<main class="not-found"><h1>Page not found</h1><p>This page could not be found.</p><p><a href="/">Visit Hassaan Mughal’s portfolio</a> or <a href="/about/">learn more about Hassaan</a>.</p></main>');
  await writeFile(new URL('404.html', dist), notFound);
  await writeFile(new URL('.nojekyll', dist), '');
} finally {
  await server.close();
}
