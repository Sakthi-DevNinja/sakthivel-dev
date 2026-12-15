import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { PERSON_NAME } from "../constants";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { LIBRARY, LIBRARY_GROUPS, LibraryEntry, LibraryGroup } from "../library/registry";
import { CodeBlock } from "../library/CodeBlock";
import { usePageMeta } from "../components/usePageMeta";

const isNew = (iso: string) => Date.now() - new Date(iso).getTime() < 30 * 24 * 60 * 60 * 1000;
const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Full source in a modal window: the card never changes size, the code scrolls inside the window. */
const CodeDialog: React.FC<{ entry: LibraryEntry; open: boolean; onClose: () => void }> = ({ entry, open, onClose }) => {
  const ref = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Keep the page behind still while the window is open
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-labelledby={`${entry.id}-dialog-title`}
      className="m-auto w-[min(64rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] rounded-3xl border border-line bg-neutral-950 text-ink p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm overflow-hidden"
    >
      {open && (
        <div className="flex flex-col max-h-[calc(100dvh-1.5rem)]">
          <div className="flex items-center justify-between gap-4 pl-5 pr-2 py-2 border-b border-line shrink-0">
            <h2 id={`${entry.id}-dialog-title`} className="text-lg font-semibold truncate">{entry.name} · code</h2>
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 min-w-11 px-3 rounded-full text-muted hover:text-ink hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              <span className="text-sm font-semibold">Close</span>
            </button>
          </div>
          <div className="p-3 sm:p-4 space-y-4 overflow-y-auto min-h-0">
            {entry.files!.map(f => <CodeBlock key={f.path} path={f.path} source={f.source} />)}
          </div>
        </div>
      )}
    </dialog>
  );
};

const EntryCard: React.FC<{ entry: LibraryEntry }> = ({ entry }) => {
  const [showCode, setShowCode] = React.useState(false);
  const opener = React.useRef<HTMLButtonElement>(null);
  const stamp = entry.updated ?? entry.added;
  const closeCode = () => { setShowCode(false); opener.current?.focus(); };

  return (
    <article
      id={entry.id}
      className={`glass rounded-3xl flex flex-col min-w-0 ${entry.overflowVisible ? "relative z-10" : "overflow-hidden"} ${entry.wide ? "md:col-span-2" : ""}`}
    >
      <div className="min-h-56 grid place-items-center p-8 rounded-t-3xl bg-[radial-gradient(70%_80%_at_50%_0%,rgba(59,130,246,0.14),transparent_70%)] border-b border-line">
        {entry.preview}
      </div>
      <div className="p-6 flex flex-col gap-3 grow">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-semibold text-ink">{entry.name}</h3>
          {isNew(stamp) && (
            <span className="rounded-full bg-accent/15 text-accent-soft px-2.5 py-0.5 text-xs font-semibold">
              {entry.updated ? "Updated" : "New"}
            </span>
          )}
        </div>
        <p className="text-muted leading-relaxed">{entry.description}</p>
        <p className="text-sm text-muted mt-auto">
          {entry.usage === "real-work" ? "Used in real work" : "Experiment"} · {formatDate(stamp)}
        </p>
        {entry.files && entry.files.length > 0 && (
          <>
            <button
              ref={opener}
              type="button"
              onClick={() => setShowCode(true)}
              aria-haspopup="dialog"
              className="self-start min-h-11 inline-flex items-center gap-2 text-accent-soft font-semibold hover:text-ink transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>
              Show code
            </button>
            <CodeDialog entry={entry} open={showCode} onClose={closeCode} />
          </>
        )}
      </div>
    </article>
  );
};

const ComponentLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  usePageMeta({
    title: "Component Library | Sakthivel S",
    description: "Live UI components by Sakthivel S: the components behind this portfolio, glassmorphism, experiments and more, each with its full React and Tailwind source code.",
    path: "/components/",
  });

  const counts = Object.fromEntries(LIBRARY_GROUPS.map(g => [g.id, LIBRARY.filter(e => e.group === g.id).length])) as Record<LibraryGroup, number>;
  const fromHash = location.hash.slice(1) as LibraryGroup;
  const firstFilled = LIBRARY_GROUPS.find(g => counts[g.id] > 0)?.id ?? LIBRARY_GROUPS[0].id;
  const active = LIBRARY_GROUPS.some(g => g.id === fromHash) ? fromHash : firstFilled;
  const group = LIBRARY_GROUPS.find(g => g.id === active)!;
  const items = LIBRARY.filter(e => e.group === active);

  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  const pick = (id: LibraryGroup) => {
    navigate({ hash: id }, { replace: true });
    document.getElementById("library-components")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="component-library">
      <div className="relative z-10 min-h-screen flex flex-col bg-black">
        <Navbar
          scrolled={true}
          name={PERSON_NAME}
          onHomeClick={() => navigate("/")}
          onLabClick={() => { window.location.href = "/product-lab/"; }}
        />

        <main id="main" className="w-full max-w-6xl mx-auto pt-40 pb-24 px-6 grow">
          <header className="mb-14 max-w-3xl">
            <p className="mono text-accent-soft text-sm mb-6">Component Library</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight metallic-text leading-[1.05] mb-6">
              UI components I design and build
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed">
              A growing set of components: the ones behind this website, everyday UI, glassmorphism, new ideas, and pieces
              from my own product. Pick a category, try each one live, and open its full code.
            </p>
          </header>

          {/* 1. Categories */}
          <section aria-labelledby="categories-title" className="mb-20">
            <h2 id="categories-title" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">Categories</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LIBRARY_GROUPS.map(g => {
                const on = g.id === active;
                return (
                  <li key={g.id}>
                    <button
                      type="button"
                      onClick={() => pick(g.id)}
                      aria-pressed={on}
                      className={`w-full h-full text-left glass rounded-3xl p-5 flex flex-col gap-2 transition-[border-color,translate] hover:-translate-y-0.5 ${on ? "border-accent/60! bg-accent/10!" : "hover:border-accent/35"}`}
                    >
                      <span className="text-lg font-semibold text-ink leading-snug">{g.name}</span>
                      <span className="text-sm text-muted leading-relaxed grow">{g.about}</span>
                      <span className={`text-sm font-semibold ${counts[g.id] ? "text-accent-soft" : "text-muted"}`}>
                        {counts[g.id] ? `${counts[g.id]} components` : "Coming soon"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 2. Components in the chosen category */}
          <section id="library-components" aria-labelledby="components-title" className="scroll-mt-28">
            <h2 id="components-title" className="text-3xl md:text-4xl font-semibold tracking-tight">{group.name}</h2>
            <p className="text-muted mt-2 mb-8">{group.about}</p>

            {items.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {items.map(e => <EntryCard key={e.id} entry={e} />)}
              </div>
            ) : (
              <div className="glass p-10 md:p-14 rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent to-transparent" aria-hidden="true"></div>
                <span className="inline-block rounded-full bg-accent/15 text-accent-soft px-3 py-1 text-sm font-semibold mb-5">Coming soon</span>
                <p className="text-lg text-muted leading-relaxed max-w-2xl">
                  I am building the first components in this category. Each one will be live here, with its states and its full code.
                </p>
              </div>
            )}
          </section>
        </main>
      </div>
      <Footer />
    </section>
  );
};

export default ComponentLibraryPage;
