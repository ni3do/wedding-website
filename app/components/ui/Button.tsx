// Deprecated — buttons are styled with utility classes directly in sections.
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export default function Button({
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      {...rest}
      className={`bg-olive text-cream hover:bg-olive-soft px-5 py-3 text-xs tracking-[0.22em] uppercase ${className}`}
    >
      {children}
    </button>
  );
}
