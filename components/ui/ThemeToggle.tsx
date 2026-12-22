import React from 'react';

type Theme = 'dark' | 'light';

const readTheme = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark');

// Two switches can be on screen (bar and phone menu): both follow the <html> class
const subscribe = (onChange: () => void) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
};

/** Round glass button that switches the whole site between dark (default) and light, and remembers the choice. */
export const ThemeToggle: React.FC<{ className?: string; withLabel?: boolean; tabIndex?: number }> = ({ className = '', withLabel = false, tabIndex }) => {
  const theme = React.useSyncExternalStore<Theme>(subscribe, readTheme, () => 'dark');

  React.useEffect(() => {
    // Browser bar colour matches a theme saved on an earlier visit
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', readTheme() === 'light' ? '#f4f6f9' : '#000000');
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;

    // Fade the colours across, then drop the transition so hovers stay snappy
    root.classList.add('theme-anim');
    root.classList.toggle('light', next === 'light');
    window.setTimeout(() => root.classList.remove('theme-anim'), 400);

    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f4f6f9' : '#000000');
    try { localStorage.setItem('theme', next); } catch { /* private mode: the choice just isn't kept */ }
  };

  const toLight = theme === 'dark';

  const icon = toLight ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
    </svg>
  );

  if (withLabel) {
    return (
      <button type="button" onClick={toggle} tabIndex={tabIndex} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-base text-muted hover:text-ink hover:bg-white/5 transition-colors ${className}`}>
        {icon}
        {toLight ? 'Light theme' : 'Dark theme'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      tabIndex={tabIndex}
      aria-label={toLight ? 'Switch to light theme' : 'Switch to dark theme'}
      title={toLight ? 'Light theme' : 'Dark theme'}
      className={`w-11 h-11 shrink-0 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-white/5 transition-colors ${className}`}
    >
      {icon}
    </button>
  );
};
