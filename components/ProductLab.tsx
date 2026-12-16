import React from 'react';
import { Product } from '../types';
import { LabVisual } from './LabVisual';

interface ProductLabProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const track = (event: string, product: Product) => {
  if (window.gtag) {
    window.gtag('event', event, { event_category: 'engagement', event_label: product.name || product.id, value: 1 });
  }
};

export const StatusBadge: React.FC<{ status: Product['status'] }> = ({ status }) => {
  const styles: Record<Product['status'], string> = {
    'Live': 'bg-emerald-400/12 text-emerald-300 border-emerald-400/30',
    'Launching Soon': 'bg-amber-400/12 text-amber-300 border-amber-400/30',
    'In Production': 'bg-accent/12 text-accent-soft border-accent/30',
    'MVP / In Progress': 'bg-accent/12 text-accent-soft border-accent/30',
    'Internal Tool': 'bg-white/5 text-neutral-300 border-line',
    'Under Wraps': 'bg-white/5 text-neutral-200 border-white/20',
  };
  const label = status === 'Launching Soon' ? 'Launching soon' : status === 'Under Wraps' ? 'Under wraps' : status;
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border whitespace-nowrap ${styles[status]}`}>
      {status === 'Launching Soon' && <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse motion-reduce:animate-none" aria-hidden="true" />}
      {status === 'Under Wraps' && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>}
      {label}
    </span>
  );
};

export const AiBadge: React.FC = () => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border bg-accent/12 text-accent-soft border-accent/30 whitespace-nowrap">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /></svg>
    AI-assisted
  </span>
);

export const ProductLab: React.FC<ProductLabProps> = ({ products, onSelectProduct }) => {
  return (
    <div className="grid grid-cols-1 gap-8">
      {products.map((product) => (
        <article
          key={product.id}
          className="glass rounded-[2rem] overflow-hidden grid lg:grid-cols-2 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/35"
        >
          <div className="p-6 sm:p-10 grid place-items-center bg-[radial-gradient(80%_80%_at_50%_0%,rgba(59,130,246,0.18),transparent_70%)] bg-neutral-950">
            <LabVisual id={product.id} />
          </div>

          <div className="p-6 sm:p-10 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={product.status} />
              {product.aiAssisted && <AiBadge />}
              <span className="text-sm text-muted">{product.organization}</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">{product.name}</h3>
            <p className="text-lg text-neutral-300 leading-relaxed">{product.tagline}</p>
            <p className="text-muted leading-relaxed">{product.description}</p>

            {product.techStack.length > 0 && (
              <ul className="flex flex-wrap gap-2 mt-1" aria-label="Technologies">
                {product.techStack.map(t => (
                  <li key={t} className="px-2.5 py-1 rounded-md border border-line bg-surface text-xs mono text-neutral-300">{t}</li>
                ))}
              </ul>
            )}

            {product.teaser ? (
              <p className="mt-auto pt-4 text-muted">More at launch.</p>
            ) : (
            <div className="mt-auto pt-4 flex flex-wrap gap-3">
              <a
                href={`/product-lab/${product.id}/`}
                onClick={(e) => { e.preventDefault(); track('product_card_click', product); onSelectProduct(product); }}
                className="inline-flex items-center min-h-12 px-6 rounded-full bg-white text-black font-semibold hover:-translate-y-0.5 transition-transform"
              >
                Read the case study
              </a>
              {product.liveLink && (
                <a
                  href={product.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('project_live_view', product)}
                  className="glass inline-flex items-center gap-2 min-h-12 px-6 rounded-full font-semibold hover:-translate-y-0.5 hover:border-accent/50 transition-[translate,border-color]"
                >
                  {product.liveLabel ?? 'View live'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};
