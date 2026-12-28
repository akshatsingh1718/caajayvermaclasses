'use client';

import { m } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';

// The first page paints immediately; only later navigations fade in.
let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div initial={hasNavigated ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {children}
    </m.div>
  );
}
