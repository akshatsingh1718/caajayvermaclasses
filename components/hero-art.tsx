'use client';

import { m } from 'framer-motion';
import Image from 'next/image';
import { testimonials } from '@/lib/content';

const blob =
  'M60 250C100 160 190 192 260 172C350 146 450 190 475 300C500 410 430 538 290 546C160 553 50 500 30 400C20 345 35 300 60 250Z';

/** A pen stroke that draws itself once on load. */
export function Doodle({ d, viewBox, className, delay = 0 }: { d: string; viewBox: string; className: string; delay?: number }) {
  return (
    <svg viewBox={viewBox} className={`pointer-events-none absolute ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <m.path d={d} pathLength={1} strokeDasharray="1 1" initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 1.1, delay, ease: 'easeInOut' }} />
    </svg>
  );
}

export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[500/560] w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[33rem]">
      <svg viewBox="0 0 500 560" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <defs>
          {/* Lets the head rise above the shape while the shape trims the figure below. */}
          <clipPath id="hero-clip" clipPathUnits="objectBoundingBox">
            <path transform="scale(0.002 0.0017857)" d={`M0 0H500V330H0Z${blob}`} />
          </clipPath>
        </defs>
        <path d={blob} className="fill-amber" />
        <path d={blob} transform="rotate(-7 250 360) translate(6 -6)" className="fill-none stroke-navy" strokeWidth="2" />
      </svg>
      <div className="absolute inset-0" style={{ clipPath: 'url(#hero-clip)' }}>
        <Image
          src="/images/ajay-verma.webp"
          unoptimized
          priority
          width={433}
          height={577}
          alt="CA Ajay Verma, founder and lead teacher"
          className="absolute left-[4%] top-[-7%] h-auto w-full max-w-none"
        />
      </div>
      <Doodle viewBox="0 0 60 60" className="-left-1 top-[16%] w-10 text-red sm:w-12" delay={0.5} d="M31 31c-3-4 3-8 7-4 5 6-1 14-9 13C18 38 15 26 22 18c9-10 26-7 31 5 5 14-4 29-20 31" />
      <Doodle viewBox="0 0 70 24" className="right-0 top-[12%] w-14 -rotate-45 text-navy sm:w-16" delay={0.7} d="M3 18 11 5l7 14 8-14 7 14 8-14 7 14 8-14 8 13" />
      <m.div
        initial={{ scale: 0.85 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.3 }}
        className="absolute bottom-[12%] left-0 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl shadow-ink/15 lg:-left-8"
      >
        <span className="flex -space-x-3">
          {testimonials.slice(0, 3).map((t) => (
            <Image key={t.name} src={t.image} unoptimized width={40} height={40} alt="" className="size-10 rounded-full object-cover ring-2 ring-white" />
          ))}
        </span>
        <span className="leading-tight">
          <span className="block text-lg font-bold">25,000+</span>
          <span className="block text-sm text-muted">students taught</span>
        </span>
      </m.div>
    </div>
  );
}
