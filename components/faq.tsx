'use client';

import { m } from 'framer-motion';
import { useState } from 'react';
import { faqs } from '@/lib/content';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-navy"
              >
                {f.q}
                <m.svg initial={false} animate={{ rotate: isOpen ? 45 : 0 }} viewBox="0 0 16 16" className="size-5 shrink-0 text-navy" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M8 1v14M1 8h14" />
                </m.svg>
              </button>
            </h3>
            <m.div
              id={`faq-${i}`}
              initial={false}
              animate={
                isOpen
                  ? { height: 'auto', opacity: 1, visibility: 'visible' }
                  : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], visibility: { duration: 0 } }}
              className="overflow-hidden"
            >
              <p className="max-w-prose pb-6 text-muted">{f.a}</p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
