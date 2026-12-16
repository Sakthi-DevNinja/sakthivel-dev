import React from 'react';
import { Product } from '../types';
import { useNavigate } from "react-router-dom";
import { LabVisual } from './LabVisual';
import { StatusBadge, AiBadge } from './ProductLab';

interface ProductDetailViewProps {
  product: Product;
}

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
    <div className="mt-3 mb-6 h-px w-full bg-linear-to-r from-accent/60 via-line to-transparent" aria-hidden="true"></div>
    {children}
  </section>
);

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product }) => {
  const navigate = useNavigate();

  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  const trackLive = () => {
    if (window.gtag) {
      window.gtag('event', 'project_live_view', { event_category: 'engagement', event_label: product.name || product.id, project_id: product.id });
    }
  };

  return (
    <div className="max-w-6xl mx-auto pt-36 pb-24 px-6">
      <a
        href="/product-lab/"
        onClick={(e) => { e.preventDefault(); navigate("/product-lab/"); }}
        className="inline-flex items-center gap-2 min-h-11 text-muted hover:text-ink transition-colors mb-10"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Back to Product Lab
      </a>

      {/* Hero */}
      <header className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-center mb-20">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <StatusBadge status={product.status} />
            {product.aiAssisted && <AiBadge />}
            {product.organization && <span className="text-sm text-muted">{product.organization}</span>}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight metallic-text leading-[1.05] pb-1">{product.name}</h1>
          <p className="mt-5 text-xl text-neutral-300 leading-relaxed max-w-[42ch]">{product.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {product.liveLink && (
              <a
                href={product.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackLive}
                className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-white text-black font-semibold hover:-translate-y-0.5 transition-transform"
              >
                {product.liveLabel ?? 'View live'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {product.githubLink && (
              <a href={product.githubLink} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center min-h-12 px-6 rounded-full font-semibold hover:border-accent/50 transition-colors">
                GitHub repo
              </a>
            )}
            {product.status === 'Launching Soon' && product.liveLink && (
              <span className="text-sm text-muted">The demo runs with sample data until launch.</span>
            )}
          </div>
        </div>
        <div className="glass rounded-[2rem] p-6 sm:p-10 grid place-items-center bg-[radial-gradient(80%_80%_at_50%_0%,rgba(59,130,246,0.18),transparent_70%)]! bg-neutral-950!">
          <LabVisual id={product.id} />
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-14">
        <div className="lg:col-span-2 space-y-16">
          {product.purpose && (
            <Block title="Project purpose">
              <p className="text-lg text-neutral-300 leading-relaxed">{product.purpose}</p>
            </Block>
          )}

          <Block title="Case study">
            <dl className="space-y-8">
              <div>
                <dt className="text-sm font-semibold text-muted mb-2">The problem</dt>
                <dd className="text-lg text-neutral-300 leading-relaxed">{product.problemStatement}</dd>
              </div>
              {product.solutionStatement && (
                <div>
                  <dt className="text-sm font-semibold text-accent-soft mb-2">What I built</dt>
                  <dd className="text-lg text-neutral-300 leading-relaxed">{product.solutionStatement}</dd>
                </div>
              )}
              {product.impactStatement && (
                <div>
                  <dt className="text-sm font-semibold text-emerald-300 mb-2">Where it stands</dt>
                  <dd className="text-lg text-neutral-300 leading-relaxed">{product.impactStatement}</dd>
                </div>
              )}
            </dl>
          </Block>

          {product.scope && product.scope.length > 0 && (
            <Block title="Scope of work">
              <ul className="grid sm:grid-cols-2 gap-3">
                {product.scope.map(item => (
                  <li key={item} className="glass rounded-2xl p-4 flex gap-3 text-neutral-300 leading-relaxed">
                    <svg className="mt-1 shrink-0 text-accent-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block title="My role">
            <p className="text-lg text-neutral-300 leading-relaxed">{product.developerContribution}</p>
          </Block>
        </div>

        <aside className="space-y-10 lg:sticky lg:top-32 self-start">
          <section>
            <h2 className="text-lg font-semibold mb-4">Tech stack</h2>
            <ul className="flex flex-wrap gap-2">
              {product.techStack.map(tech => (
                <li key={tech} className="px-2.5 py-1 rounded-md border border-line bg-surface text-sm mono text-neutral-300">{tech}</li>
              ))}
            </ul>
          </section>

          {product.features.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Key features</h2>
              <ul className="space-y-2.5">
                {product.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-neutral-300 leading-relaxed">
                    <span className="mt-3 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="glass rounded-2xl p-5">
            <h2 className="text-lg font-semibold mb-2">Status</h2>
            <StatusBadge status={product.status} />
            {product.liveLink && (
              <p className="mt-3 text-muted leading-relaxed">
                Demo:{' '}
                <a href={product.liveLink} target="_blank" rel="noopener noreferrer" onClick={trackLive} className="text-accent-soft underline underline-offset-4 hover:text-ink break-all">
                  {product.liveLink.replace(/^https?:\/\//, '')}
                </a>
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
};
