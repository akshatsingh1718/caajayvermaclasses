'use client';

import { LazyMotion, MotionConfig, m, useInView, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';

const loadFeatures = () => import('./motion-features').then((mod) => mod.default);
const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/**
 * Scroll reveal. The server renders content visible, and only elements that start
 * below the fold are hidden, so nothing depends on JavaScript to be readable.
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    // Framer ignores the hidden state if it is set before its features have loaded.
    loadFeatures().then(() => {
      frame = requestAnimationFrame(() => {
        if (ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) setArmed(true);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const hidden = armed && !inView;
  return (
    <m.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y: 28 } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.6, delay, ease }}
    >
      {children}
    </m.div>
  );
}

const MLink = m.create(Link);

const buttonStyles = {
  amber: 'bg-amber text-ink',
  navy: 'bg-navy text-white',
  outline: 'text-white ring-2 ring-inset ring-white/50',
};

export function Button({
  variant = 'amber',
  className = '',
  ...props
}: ComponentProps<typeof MLink> & { variant?: keyof typeof buttonStyles }) {
  const external = String(props.href).startsWith('http');
  return (
    <MLink
      {...props}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center font-semibold leading-tight ${buttonStyles[variant]} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    />
  );
}

/** Lifts a card slightly while the pointer is over it. */
export function HoverCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 400, damping: 28 }}>
      {children}
    </m.div>
  );
}
