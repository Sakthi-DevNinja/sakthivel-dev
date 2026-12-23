import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { pageMeta, PageMeta } from './components/usePageMeta';
import { LIBRARY } from './library/registry';
import { PRODUCTS } from './constants';
import ProductLabPage from './pages/ProductLabPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ComponentLibraryPage from './pages/ComponentLibraryPage';
import ComponentDetailPage from './pages/ComponentDetailPage';

/** Every page that gets its own HTML file at build time (scripts/prerender.mjs) */
export const ROUTES = [
  '/',
  '/product-lab/',
  ...PRODUCTS.filter(p => !p.teaser).map(p => `/product-lab/${p.id}/`),
  '/components/',
  ...LIBRARY.filter(e => !e.scheduled).map(e => `/components/${e.id}/`),
];

/** Pages that open on a later date (library/schedule.ts) */
export const SCHEDULED = LIBRARY.filter(e => e.scheduled).map(e => `/components/${e.id}/`);

const renderAt = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <AppRoutes pages={{ ProductLabPage, ProductDetailPage, ComponentLibraryPage, ComponentDetailPage }} />
    </StaticRouter>
  );

/** Any address outside ROUTES shows the not-found page */
export const renderNotFound = () => renderAt('/404');

/** The empty page that waits for the visitor's browser to check the date */
export const renderScheduled = (url: string) => renderAt(url);

export const render = (url: string): { html: string; meta: PageMeta } => {
  pageMeta.current = null;
  const html = renderAt(url);
  if (!pageMeta.current) throw new Error(`${url} does not call usePageMeta`);
  return { html, meta: pageMeta.current };
};
