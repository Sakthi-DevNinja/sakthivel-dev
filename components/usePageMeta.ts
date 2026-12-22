import { useEffect } from 'react';

const SITE = 'https://iamsakthi.in';

const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
};

export interface PageMeta { title: string; description: string; path: string }

/** Filled while a page is pre-rendered, so the build can write its head tags (entry-server.tsx) */
export const pageMeta: { current: PageMeta | null } = { current: null };

/**
 * Per-page SEO for this single-page app: title, description, canonical and share tags.
 * Pass null when the address has no page (the not-found page sets its own title).
 * `path` is the page's own URL path, e.g. "/components/".
 */
export const usePageMeta = (meta: PageMeta | null) => {
  const { title, description, path } = meta ?? { title: '', description: '', path: '' };
  if (meta && typeof window === 'undefined') pageMeta.current = { title, description, path };

  useEffect(() => {
    if (!path) return;
    const url = `${SITE}${path}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path]);
};
