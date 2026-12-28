'use client';

import { m } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { batchLinks } from '@/lib/batch-links';

export function BatchPicker() {
  const router = useRouter();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(String(new FormData(e.currentTarget).get('batch')));
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-lg flex-col gap-2 rounded-card bg-white p-2 shadow-lg shadow-navy/10 sm:flex-row sm:rounded-full">
      <label className="sr-only" htmlFor="batch-picker">Course</label>
      <select id="batch-picker" name="batch" required defaultValue="" className="min-h-12 min-w-0 flex-1 rounded-full border-r-[1rem] border-transparent bg-transparent pl-4 font-medium">
        <option value="" disabled>Choose your course</option>
        {batchLinks.map((g) => (
          <optgroup key={g.programme} label={g.name}>
            {g.items.map((i) => <option key={i.href} value={i.href}>{i.label}</option>)}
          </optgroup>
        ))}
      </select>
      <m.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="min-h-12 rounded-full bg-amber px-6 font-semibold">
        See timetable and fees
      </m.button>
    </form>
  );
}
