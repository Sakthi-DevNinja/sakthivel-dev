import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False in the pre-rendered HTML and on the very first client render, true right after.
 * Use it for values that can differ between build time and the visitor's browser
 * (today's date, the URL hash), so React can take over the HTML without a mismatch.
 */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
