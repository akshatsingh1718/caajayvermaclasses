'use client';

import { m } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { whatsapp } from '@/lib/site';
import { Button } from './motion';

export type Statement = {
  id: string;
  programme: 'CA' | 'CS' | 'CMA';
  label: string;
  href: string;
  rows: { name: string; faculty: string; fee: string | null }[];
  moduleFee: string;
  concession: string;
  netFee: string;
};

const programmes = ['CA', 'CS', 'CMA'] as const;

export function FeeStatement({ statements }: { statements: Statement[] }) {
  const [id, setId] = useState(statements[0].id);
  const current = statements.find((s) => s.id === id)!;
  const options = statements.filter((s) => s.programme === current.programme);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[17rem_1fr] lg:gap-14">
      <div>
        <div role="group" aria-label="Qualification" className="grid grid-cols-3 rounded-full bg-white p-1 ring-1 ring-line">
          {programmes.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={current.programme === p}
              onClick={() => setId(statements.find((s) => s.programme === p)!.id)}
              className="min-h-11 rounded-full font-semibold transition-colors hover:text-navy aria-pressed:bg-navy aria-pressed:text-white"
            >
              {p}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Batch" className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {options.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === id}
              onClick={() => setId(s.id)}
              className="min-h-11 rounded-full px-4 text-left font-semibold ring-1 ring-inset ring-line transition-colors hover:text-navy aria-pressed:bg-amber aria-pressed:text-ink aria-pressed:ring-amber lg:ring-transparent"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Laid out as an account statement: one rule above a total, two beneath the final figure. */}
      <div className="bg-white p-5 shadow-xl shadow-navy/10 sm:p-9" aria-live="polite">
        <m.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
          <h3 className="text-xl font-bold">{current.label}</h3>
          <table className="mt-5 w-full">
            <thead className="sr-only">
              <tr><th scope="col">Subject</th><th scope="col">Fee</th></tr>
            </thead>
            <tbody>
              {current.rows.map((r) => (
                <tr key={r.name} className="border-t border-line align-top">
                  <th scope="row" className="py-3 pr-4 text-left font-medium leading-snug">
                    {r.name}
                    {r.faculty && <span className="block text-sm font-normal text-muted">{r.faculty}</span>}
                  </th>
                  <td className="whitespace-nowrap py-3 text-right tabular-nums">{r.fee}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="tabular-nums">
              <tr className="border-t-2 border-ink">
                <th scope="row" className="pt-3 text-left font-medium">Module fee</th>
                <td className="pt-3 text-right">{current.moduleFee}</td>
              </tr>
              <tr>
                <th scope="row" className="pb-3 pt-1 text-left font-medium">Less concession</th>
                <td className="pb-3 pt-1 text-right">({current.concession})</td>
              </tr>
              <tr className="border-t-2 border-ink">
                <th scope="row" className="pt-4 text-left text-lg font-bold">You pay</th>
                <td className="pt-4 text-right">
                  <span className="inline-block text-2xl font-bold">
                    {current.netFee}
                    {[0, 1].map((n) => (
                      <m.span
                        key={n}
                        className="mt-1 block h-[3px] origin-left bg-red"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.15 + n * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ))}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={whatsapp(`Hi, I would like to join the ${current.label} batch. When does the next one start?`)} variant="navy">
              Ask about this batch
            </Button>
            <Link href={current.href} className="link">See the timetable</Link>
          </div>
        </m.div>
      </div>
    </div>
  );
}
