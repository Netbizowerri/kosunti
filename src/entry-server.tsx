/**
 * Server entry for build-time prerendering.
 *
 * `scripts/prerender.mjs` builds this module and calls `render()` once per
 * route, writing the returned body into `dist/<route>/index.html` alongside a
 * head assembled from the same metadata table the runtime hook reads.
 *
 * Nothing here touches browser globals at render time — the app already keeps
 * every `window`/`document` access inside effects and event handlers, which is
 * what makes static rendering possible without a DOM shim.
 */

import { StrictMode, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export interface RenderResult {
  /** Markup for everything inside `<div id="root">`. */
  body: string;
}

/** Strips React's SSR hydration markers, which are noise in static HTML. */
function stripSsrComments(markup: string): string {
  return markup.replace(/<!--\$-->|<!--\/-->/g, '');
}

/**
 * Renders one route.
 *
 * @param path Route path, e.g. `/` or `/donate`.
 */
export function render(path: string): RenderResult {
  const element: ReactElement = (
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  );

  return { body: stripSsrComments(renderToStaticMarkup(element)) };
}

// Re-exported so the prerenderer builds per-route heads from the same table the
// runtime reads, rather than duplicating the metadata.
export { seoForPath, sitemapPaths, PAGE_SEO, SITE_ORIGIN, SITE_NAME } from './data/seoData';
export type { PageSeo } from './data/seoData';
export { buildMetaTags, canonicalHref, documentTitle } from './utils/pageMeta';
export { buildSchema } from './utils/seoSchema';