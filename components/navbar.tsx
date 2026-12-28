'use client';

import { AnimatePresence, m } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { batchLinks } from '@/lib/batch-links';
import { Button } from './motion';

const links = [
  { href: '/about-us', label: 'About' },
  { href: '/#fees', label: 'Fees' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blogs', label: 'Blog' },
];

/** The current path without its trailing slash, to compare with link hrefs. */
function useCurrentPath() {
  return usePathname().replace(/(.)\/$/, '$1');
}

function BatchLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = useCurrentPath();
  return batchLinks.map((group) => (
    <div key={group.programme}>
      <p className="text-sm text-muted">{group.name}</p>
      <ul className="mt-1">
        {group.items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="flex min-h-11 items-center font-semibold transition-colors hover:text-navy aria-[current=page]:text-navy aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export function Navbar() {
  const pathname = useCurrentPath();
  const [batchesOpen, setBatchesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const batchesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => {
    setBatchesOpen(false);
    setMenuOpen(false);
  };

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!batchesOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      (batchesOpen ? batchesButton : menuButton).current?.focus();
      close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [batchesOpen, menuOpen]);

  const linkClass =
    'flex min-h-11 items-center font-semibold transition-colors hover:text-navy aria-[current=page]:text-navy aria-[current=page]:underline aria-[current=page]:decoration-amber aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8';

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-line bg-white">
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" onClick={close}>
          <Image src="/images/logo.webp" unoptimized width={200} height={65} alt="CA Ajay Verma Classes home" priority className="h-[3.25rem] w-40" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <button
            ref={batchesButton}
            type="button"
            aria-expanded={batchesOpen}
            aria-controls="batches-panel"
            onClick={() => setBatchesOpen((o) => !o)}
            className="flex min-h-11 items-center gap-1.5 font-semibold transition-colors hover:text-navy"
          >
            Batches
            <m.svg animate={{ rotate: batchesOpen ? 180 : 0 }} viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m2 4 4 4 4-4" />
            </m.svg>
          </button>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <Button href="/contact-us" variant="navy" className="!min-h-11 !py-2">
            Contact us
          </Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="min-h-11 rounded-full px-5 font-semibold ring-2 ring-inset ring-line lg:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      <AnimatePresence>
        {batchesOpen && (
          <m.div
            id="batches-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-xl shadow-ink/10 lg:block"
          >
            <div className="wrap grid grid-cols-3 gap-8 py-8">
              <BatchLinks onNavigate={close} />
            </div>
          </m.div>
        )}
        {menuOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-xl shadow-ink/10 lg:hidden"
          >
            <div className="wrap py-6">
              <ul className="grid grid-cols-2 gap-x-6">
                {[...links, { href: '/contact-us', label: 'Contact us' }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} aria-current={pathname === l.href ? 'page' : undefined} className={`${linkClass} text-lg`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-3">
                <BatchLinks onNavigate={close} />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
