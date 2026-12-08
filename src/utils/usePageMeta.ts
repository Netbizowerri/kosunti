import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoForPath } from '../data/seoData';
import { buildMetaTags, canonicalHref, documentTitle } from './pageMeta';
import { buildSchema } from './seoSchema';

/** id used to mark the JSON-LD script this hook owns, so re-runs replace it. */
const SCHEMA_ID = 'page-jsonld';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.append(el);
  }
  if (el.content !== content) el.content = content;
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.append(el);
  }
  if (el.href !== href) el.href = href;
}

function upsertSchema(graph: object) {
  let el = document.getElementById(SCHEMA_ID) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = SCHEMA_ID;
    document.head.append(el);
  }
  el.type = 'application/ld+json';
  const next = JSON.stringify(graph);
  if (el.textContent !== next) el.textContent = next;
}

/**
 * Keeps document title, meta tags, canonical URL and JSON-LD in step with the
 * current route.
 *
 * The prerenderer has already written correct markup for the entry URL, so on
 * first paint this is a no-op diff; it only does real work after client-side
 * navigation, where nothing else would update the head.
 */
export function usePageMeta(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoForPath(pathname);

    document.title = documentTitle(seo);
    upsertCanonical(canonicalHref(seo));

    for (const tag of buildMetaTags(seo)) {
      upsertMeta(tag.attr, tag.key, tag.content);
    }

    upsertSchema(buildSchema(seo));
  }, [pathname]);
}