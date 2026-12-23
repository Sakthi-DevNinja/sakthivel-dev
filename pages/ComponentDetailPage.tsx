import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PERSON_NAME } from "../constants";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import NotFoundPage from "./NotFoundPage";
import { usePageMeta } from "../components/usePageMeta";
import { useHydrated } from "../components/useHydrated";
import { LIBRARY, LIBRARY_GROUPS, USAGE_LABEL } from "../library/registry";
import { useOpenEntries } from "../library/schedule";
import { DOCS, SETUP_NOTE } from "../library/docs";
import { CodeBlock } from "../library/CodeBlock";
import { ButtonLink } from "../components/ui/Button";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Whole sentences only, up to the 160 characters a search result shows */
const shortDescription = (text: string) =>
  text.split(/(?<=\.) /).reduce((out, s) => (out && `${out} ${s}`.length > 160 ? out : `${out} ${s}`.trim()), "");

const SectionTitle: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2 id={id} className="scroll-mt-28 text-2xl md:text-3xl font-semibold tracking-tight mb-5">{children}</h2>
);

/** One component: live preview, how to use it, props, tips and its full source. */
const ComponentDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const open = useOpenEntries(LIBRARY);
  const entry = open.find(e => e.id === id);
  const docs = entry ? DOCS[entry.id] : undefined;

  usePageMeta(entry ? {
    title: `Sakthivel S | ${entry.name}: code and usage`,
    description: shortDescription(`${entry.description} ${entry.download ? "Live demo, props, tips and a free download." : "Live preview, props, tips and full React source."}`),
    path: `/components/${entry.id}/`,
  } : null);

  React.useEffect(() => { window.scrollTo(0, 0); }, [id]);

  // A scheduled page stays empty for the moment it takes to check the date
  if (!entry && !hydrated && LIBRARY.some(e => e.id === id)) return <div className="min-h-screen bg-black" />;
  if (!entry) return <NotFoundPage />;

  const group = LIBRARY_GROUPS.find(g => g.id === entry.group)!;
  const siblings = open.filter(e => e.group === entry.group);
  const at = siblings.findIndex(e => e.id === entry.id);
  const prev = siblings[at - 1];
  const next = siblings[at + 1];

  const toc = [
    { id: "preview", label: "Preview" },
    docs && { id: "usage", label: "How to use" },
    docs && docs.props.length > 0 && { id: "props", label: "Props" },
    docs && { id: "tips", label: "Tips" },
    entry.files?.length && { id: "source", label: "Full source" },
  ].filter(Boolean) as { id: string; label: string }[];

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-black">
      <Navbar
        scrolled={true}
        name={PERSON_NAME}
        onHomeClick={() => navigate("/")}
        onLabClick={() => { window.location.href = "/product-lab/"; }}
      />

      <main id="main" className="w-full max-w-6xl mx-auto pt-36 md:pt-40 pb-24 px-6 grow">
        <Link
          to={`/components/#${entry.group}`}
          className="inline-flex items-center gap-2 min-h-11 text-sm text-muted hover:text-ink transition-colors mb-6"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          {group.name}
        </Link>

        <header className="max-w-3xl mb-10">
          <p className="mono text-accent-soft text-sm mb-4">Component Library</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight metallic-text leading-[1.05] mb-5">{entry.name}</h1>
          <p className="text-lg md:text-xl text-muted leading-relaxed">{entry.description}</p>
          <p className="text-sm text-muted mt-4">
            {USAGE_LABEL[entry.usage]} · {entry.updated ? "Updated" : "Added"} {formatDate(entry.updated ?? entry.added)}
          </p>
          {entry.download && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href={entry.download.href} download>
                <svg className="mr-2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
                Download zip
              </ButtonLink>
              {entry.github && (
                <ButtonLink variant="glass" href={entry.github} target="_blank" rel="noopener noreferrer">
                  <svg className="mr-2" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34a2.65 2.65 0 00-1.11-1.46c-.9-.62.07-.6.07-.6a2.1 2.1 0 011.53 1.03 2.13 2.13 0 002.9.83 2.13 2.13 0 01.63-1.34c-2.22-.25-4.55-1.11-4.55-4.95a3.87 3.87 0 011.03-2.69 3.6 3.6 0 01.1-2.65s.84-.27 2.75 1.02a9.5 9.5 0 015 0c1.9-1.29 2.74-1.02 2.74-1.02a3.6 3.6 0 01.1 2.65 3.87 3.87 0 011.02 2.69c0 3.85-2.34 4.7-4.57 4.94a2.38 2.38 0 01.67 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z" /></svg>
                  View on GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
              )}
              <p className="basis-full text-sm text-muted">{entry.download.note}</p>
            </div>
          )}
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-14 items-start">
          <div className="min-w-0 space-y-16">

            {/* Live preview */}
            <section aria-labelledby="preview">
              <SectionTitle id="preview">Preview</SectionTitle>
              <div className={`glass rounded-3xl min-h-64 grid place-items-center p-6 sm:p-10 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(59,130,246,0.14),transparent_70%)] ${entry.overflowVisible ? "relative z-10" : "overflow-hidden"}`}>
                {entry.preview}
              </div>
            </section>

            {docs && (
              <section aria-labelledby="usage">
                <SectionTitle id="usage">How to use</SectionTitle>
                <div className="glass rounded-2xl p-5 mb-6 flex gap-3 text-muted leading-relaxed">
                  <svg className="shrink-0 mt-1 text-accent-soft" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
                  <p><b className="text-ink font-semibold">Before you start. </b>{docs.setup ?? SETUP_NOTE}</p>
                </div>
                <ol className="space-y-6">
                  <li>
                    <h3 className="font-semibold mb-3">1. Import it</h3>
                    <CodeBlock path="Import" source={docs.importLine} />
                  </li>
                  <li>
                    <h3 className="font-semibold mb-3">2. Use it</h3>
                    <CodeBlock path="Example" source={docs.example} />
                  </li>
                </ol>
              </section>
            )}

            {docs && docs.props.length > 0 && (
              <section aria-labelledby="props">
                <SectionTitle id="props">Props</SectionTitle>
                {/* Phones: one card per prop */}
                <ul className="md:hidden space-y-3">
                  {docs.props.map(p => (
                    <li key={p.name} className="glass rounded-2xl p-4">
                      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="mono text-accent-soft">{p.name}</span>
                        <span className="mono text-sm text-neutral-300">{p.type}</span>
                      </p>
                      <p className="mono text-xs text-muted mt-1">Default: {p.default ?? "—"}</p>
                      <p className="text-sm text-muted leading-relaxed mt-2">{p.note}</p>
                    </li>
                  ))}
                </ul>
                <div className="hidden md:block glass rounded-2xl overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead className="text-muted border-b border-line">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Prop</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Type</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Default</th>
                        <th scope="col" className="px-5 py-3 font-semibold">What it does</th>
                      </tr>
                    </thead>
                    <tbody>
                      {docs.props.map(p => (
                        <tr key={p.name} className="border-b border-line last:border-0 align-top">
                          <td className="px-5 py-4 mono text-accent-soft whitespace-nowrap">{p.name}</td>
                          <td className="px-5 py-4 mono text-neutral-300 whitespace-nowrap">{p.type}</td>
                          <td className="px-5 py-4 mono text-muted whitespace-nowrap">{p.default ?? "—"}</td>
                          <td className="px-5 py-4 text-muted leading-relaxed">{p.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {docs && (
              <section aria-labelledby="tips">
                <SectionTitle id="tips">Tips</SectionTitle>
                <ul className="space-y-3">
                  {docs.tips.map(t => (
                    <li key={t} className="flex gap-3 text-muted leading-relaxed">
                      <svg className="shrink-0 mt-1 text-accent-soft" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {entry.files && entry.files.length > 0 && (
              <section aria-labelledby="source">
                <SectionTitle id="source">Full source</SectionTitle>
                <p className="text-muted mb-5">The exact file this website uses, read straight from the project.</p>
                <div className="space-y-4">
                  {entry.files.map(f => <CodeBlock key={f.path} path={f.path} source={f.source} />)}
                </div>
              </section>
            )}

            {/* Previous / next in the same category */}
            {(prev || next) && (
              <nav aria-label="More components" className="grid gap-4 sm:grid-cols-2 pt-4">
                {prev ? (
                  <Link to={`/components/${prev.id}/`} className="glass rounded-2xl p-5 min-h-11 hover:-translate-y-0.5 hover:border-accent/40 transition-[translate,border-color]">
                    <span className="block text-sm text-muted mb-1">Previous</span>
                    <span className="font-semibold">{prev.name}</span>
                  </Link>
                ) : <span className="hidden sm:block" />}
                {next && (
                  <Link to={`/components/${next.id}/`} className="glass rounded-2xl p-5 min-h-11 text-right hover:-translate-y-0.5 hover:border-accent/40 transition-[translate,border-color]">
                    <span className="block text-sm text-muted mb-1">Next</span>
                    <span className="font-semibold">{next.name}</span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          {/* On this page (desktop) */}
          <aside className="hidden lg:block sticky top-32" aria-label="On this page">
            <p className="text-sm font-semibold mb-3">On this page</p>
            <ul className="space-y-1 border-l border-line">
              {toc.map(t => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="block -ml-px border-l border-transparent hover:border-accent pl-4 py-1.5 text-sm text-muted hover:text-ink transition-colors">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ComponentDetailPage;
