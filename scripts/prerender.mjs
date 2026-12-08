/**
 * Build-time prerenderer.
 *
 * Reads `dist/index.html`, renders every route to static markup, and writes
 * `dist/<route>/index.html` with a per-route <head>. Without this, crawlers
 * that do not execute JavaScript — X, Facebook, LinkedIn, WhatsApp, most AI
 * crawlers — would see one shared title and description for the whole site.
 *
 * Run via `npm run build`, which does `vite build && node scripts/prerender.mjs`.
 */

import { pathToFileURL } from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve(import.meta.dirname, '..', 'dist');

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  // The SSR bundle is built by `vite build --ssr` into .ssr-build/, deliberately
  // outside dist/ so it is never published alongside the static site.
  const bundlePath = path.resolve(import.meta.dirname, '..', '.ssr-build', 'entry-server.js');
  const {
    render,
    seoForPath,
    sitemapPaths,
    PAGE_SEO,
    SITE_ORIGIN,
    SITE_NAME,
    buildMetaTags,
    canonicalHref,
    documentTitle,
    buildSchema,
  } = await import(pathToFileURL(bundlePath).href);

  const written = [];

  for (const seo of PAGE_SEO) {
    if (seo.noindex) continue;

    const { body } = render(seo.path);
    const html = assembleDocument(template, {
      title: documentTitle(seo),
      meta: buildMetaTags(seo),
      canonical: canonicalHref(seo),
      schema: buildSchema(seo),
      body,
    });

    await writeRoute(seo.path, html);
    written.push(seo.path);
  }

  // The catch-all page exists so an unknown URL still renders something useful,
  // but it is served from a real 404 file rather than listed in the sitemap.
  const notFound = seoForPath('/404');
  const { body: notFoundBody } = render('/404');
  const notFoundHtml = assembleDocument(template, {
    title: documentTitle(notFound),
    meta: buildMetaTags(notFound),
    canonical: `${SITE_ORIGIN}/404`,
    schema: buildSchema(notFound),
    body: notFoundBody,
  });

  await writeRoute('/404', notFoundHtml);
  // Netlify (and most static hosts) serve `404.html` for unmatched paths with a
  // real 404 status, so the error page keeps its own noindex head.
  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  await writeSitemap(sitemapPaths(), SITE_ORIGIN);
  await writeRobots(SITE_ORIGIN);

  // Hard-refresh routing for Netlify and cPanel. Imported lazily so a failure
  // here is reported separately from a rendering failure.
  const { writeHostConfigs, verifyRewriteTargets } = await import(
    pathToFileURL(path.resolve(import.meta.dirname, 'hosting.mjs')).href
  );
  await writeHostConfigs(distDir, PAGE_SEO, notFoundHtml);

  // Fail loudly rather than shipping a rewrite that points at nothing.
  const verified = await verifyRewriteTargets(distDir, PAGE_SEO);

  report(written, verified.length);
}

/**
 * Substitutes the `seo:start`…`seo:end` region of the shell with this route's
 * head, then fills `<div id="root">` with the rendered markup.
 *
 * Marker-based rather than a series of tag-matching regexes: the shell's own
 * font preconnects, theme colours and hashed asset tags all pass through
 * untouched, so nothing can be duplicated or silently dropped.
 */
function assembleDocument(template, { title, meta, canonical, schema, body }) {
  const block = [
    '    <!-- seo:start -->',
    `    <title>${escapeText(title)}</title>`,
    ...meta.map(
      (tag) =>
        `    <meta ${tag.attr}="${escapeAttr(tag.key)}" content="${escapeAttr(tag.content)}" />`,
    ),
    `    <link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    `    <meta name="referrer" content="strict-origin-when-cross-origin" />`,
    `    <meta name="theme-color" content="#FBF9F5" />`,
    `    <meta name="color-scheme" content="light" />`,
    '    <!-- seo:end -->',
  ].join('\n');

  // Swallow the markers' own leading indentation, or the replacement inherits it
  // and the block ends up double-indented.
  const region = /[ \t]*<!--\s*seo:start\s*-->[\s\S]*?<!--\s*seo:end\s*-->/;
  if (!region.test(template)) {
    throw new Error(
      'index.html is missing the <!-- seo:start --> / <!-- seo:end --> markers',
    );
  }

  return template
    .replace(region, block)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

async function writeRoute(routePath, html) {
  const target =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\//, ''), 'index.html');

  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html, 'utf8');
}

function writeSitemap(paths, siteOrigin) {
  const urls = paths
    .map(
      (p) => `  <url>
    <loc>${siteOrigin}${p === '/' ? '/' : p}</loc>
    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p.startsWith('/programmes/') ? '0.8' : '0.7'}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return fs.writeFile(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
}

/**
 * AI crawlers are explicitly allowed. GEO depends on being citable by ChatGPT,
 * Perplexity, Claude and Copilot, so blocking them would forfeit that channel.
 */
function writeRobots(siteOrigin) {
  const robots = `User-agent: *
Allow: /

# Search
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# AI answer engines — being cited is the goal, so these are permitted
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`;

  return fs.writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8');
}

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function escapeText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function report(written, verifiedTargets) {
  const lines = [
    `prerendered ${written.length + 1} route(s)`,
    ...written.map((p) => `  ${p}`),
    '  /404 (noindex, not in sitemap)',
    'wrote sitemap.xml, robots.txt',
    `wrote netlify.toml, _redirects, .htaccess (hard-refresh routing)`,
    `verified ${verifiedTargets} rewrite targets exist`,
  ];
  process.stdout.write(lines.join('\n') + '\n');
}

main().catch((error) => {
  process.stderr.write(`prerender failed: ${error instanceof Error ? error.stack : String(error)}\n`);
  process.exitCode = 1;
});