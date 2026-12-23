/// <reference types="vite/client" />
import { useHydrated } from '../components/useHydrated';
import type { LibraryEntry } from './registry';

/**
 * Components that wait for their Instagram reel.
 *
 * In registry.tsx, set `added` to the reel's date and add `scheduled: true`.
 * Until that day starts in India, the component is not listed and its address shows "Page not found".
 * On the day it opens by itself, but search engines are still told to skip it.
 *
 * After posting the reel: delete `scheduled: true`, add the page to public/sitemap.xml and publish the site.
 * From then on it is a normal page that search engines can list.
 */
export const isOpen = (entry: LibraryEntry, now = Date.now()) =>
  !entry.scheduled || import.meta.env.DEV || now >= Date.parse(`${entry.added}T00:00:00+05:30`);

/** The date is checked in the visitor's browser: the built HTML is made days earlier and leaves these out. */
export const useOpenEntries = (entries: LibraryEntry[]) => {
  const hydrated = useHydrated();
  return entries.filter(e => (hydrated ? isOpen(e) : !e.scheduled));
};
