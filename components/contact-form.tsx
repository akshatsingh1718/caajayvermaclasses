'use client';

import { m } from 'framer-motion';
import type { FormEvent } from 'react';
import { batchLinks } from '@/lib/batch-links';
import { whatsapp } from '@/lib/site';

const field = 'mt-1.5 block w-full rounded-lg border-2 border-line bg-white px-4 py-3 text-ink transition-colors hover:border-muted focus:border-navy';

export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const course = String(data.get('course'));
    const lines = [`Hi, I am ${String(data.get('name')).trim()}.`, course && `Course: ${course}`, String(data.get('message')).trim()];
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block font-semibold">
        Your name
        <input name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" className={`${field} font-normal`} />
      </label>
      <label className="block font-semibold">
        Course
        <select name="course" className={`${field} min-h-[3.25rem] font-normal`} defaultValue="">
          <option value="">Not sure yet</option>
          {batchLinks.map((g) => (
            <optgroup key={g.programme} label={g.name}>
              {g.items.map((i) => <option key={i.href}>{i.label}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="block font-semibold">
        Message
        <textarea name="message" rows={4} required className={`${field} font-normal`} />
      </label>
      <m.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ y: 0, scale: 0.97 }}
        className="min-h-12 rounded-full bg-navy px-6 py-3 font-semibold leading-tight text-white"
      >
        Continue in WhatsApp
      </m.button>
      <p className="text-sm text-muted">WhatsApp opens with your message filled in. Nothing is sent until you press send there.</p>
    </form>
  );
}
