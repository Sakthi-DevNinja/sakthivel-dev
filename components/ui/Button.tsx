import React from 'react';

type Variant = 'primary' | 'glass';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-white text-black hover:-translate-y-0.5 transition-transform',
  glass: 'glass hover:-translate-y-0.5 hover:border-accent/50 transition-[translate,border-color]',
};

/** A link styled as a button: white primary or glass secondary, 48px tall. */
export const ButtonLink: React.FC<{ variant?: Variant } & React.AnchorHTMLAttributes<HTMLAnchorElement>> = ({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) => (
  <a className={`inline-flex items-center min-h-12 px-6 rounded-full font-semibold active:scale-[0.98] ${VARIANTS[variant]} ${className}`} {...rest}>
    {children}
  </a>
);
