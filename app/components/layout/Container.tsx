// Deprecated — replaced by Tailwind utilities directly in each section.
import type { ReactNode } from 'react';
export default function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-md px-6">{children}</div>;
}
