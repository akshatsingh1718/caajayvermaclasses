import type { ReactNode } from 'react';

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="bg-navy text-white">
      <div className="wrap py-12 sm:py-16">
        <h1 className="text-hero">{title}</h1>
        {children && <div className="mt-4 max-w-prose text-lg text-white/90">{children}</div>}
      </div>
    </div>
  );
}
