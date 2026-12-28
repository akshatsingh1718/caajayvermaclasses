import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/motion';
import { PageHeader } from '@/components/page-header';
import { courses, getModules, rupees } from '@/lib/batches';
import { site, whatsapp } from '@/lib/site';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));

const find = (slug: string) => courses.find((c) => c.slug === slug)!;

export function generateMetadata({ params }: Props): Metadata {
  const { name } = find(params.slug);
  return { title: `${name} timetable and fees`, description: `Subjects, teachers, class times and fees for ${name} at ${site.name}, Delhi.` };
}

export default function Batch({ params }: Props) {
  const course = find(params.slug);
  const related = courses.filter((c) => c.programme === course.programme && c.slug !== course.slug);
  return (
    <>
      <PageHeader title={course.name}>
        <p>Subjects, teachers, class times and fees.</p>
      </PageHeader>
      <div className="wrap space-y-16 py-section">
        <p className="max-w-prose border-l-4 border-amber pl-4">
          This is the last published timetable. Call <a className="link whitespace-nowrap" href={site.phones[0].href}>{site.phones[0].label}</a> or{' '}
          <a className="link" href={whatsapp(`Hi, when does the next ${course.name} batch start?`)} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>{' '}
          to confirm the next start date.
        </p>
        {getModules(course).map((mod) => (
          <section key={mod.title} aria-labelledby={mod.title.replace(/\s/g, '-')}>
            <h2 id={mod.title.replace(/\s/g, '-')} className="text-2xl">{mod.title}</h2>
            {mod.subjects.length === 0 ? (
              <p className="mt-4 text-muted">The timetable for this module has not been published yet. Contact us for dates and fees.</p>
            ) : (
              <>
                {/* Stacks into labelled rows on phones, a normal table from md up. */}
                <table className="mt-6 block w-full md:table">
                  <thead className="hidden border-b-2 border-ink text-left md:table-header-group">
                    <tr>
                      {['Subject', 'Teacher’s name', 'Start date', 'Days/Time', 'Fees'].map((h) => (
                        <th key={h} scope="col" className="pb-3 pr-6 font-semibold last:pr-0 last:text-right">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="block border-t-2 border-ink md:table-row-group md:border-0">
                    {mod.subjects.map((s) => (
                      <tr key={s.name} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line py-4 align-top md:table-row md:py-0">
                        <th scope="row" className="text-left font-semibold leading-snug md:max-w-[20rem] md:py-4 md:pr-6">{s.name}</th>
                        <td className="order-last col-span-2 text-muted empty:hidden md:py-4 md:pr-6 md:empty:table-cell">{s.faculty}</td>
                        <td className="order-last col-span-2 text-muted empty:hidden md:whitespace-nowrap md:py-4 md:pr-6 md:empty:table-cell">{s.starts}</td>
                        <td className="order-last col-span-2 empty:hidden md:whitespace-nowrap md:py-4 md:pr-6 md:empty:table-cell">
                          {s.time}
                        </td>
                        <td className="whitespace-nowrap text-right tabular-nums md:py-4">{s.fee && rupees(s.fee)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {mod.netFee && mod.moduleFee && mod.concession ? (
                  <dl className="ml-auto mt-6 grid max-w-xs grid-cols-[1fr_auto] gap-y-1 text-right tabular-nums">
                    <dt className="text-left">Module fee</dt><dd>{rupees(mod.moduleFee)}</dd>
                    <dt className="text-left">Less concession</dt><dd>({rupees(mod.concession)})</dd>
                    <dt className="border-t-2 border-ink pt-3 text-left text-lg font-bold">You pay</dt>
                    <dd className="border-t-2 border-ink pt-3 text-xl font-bold">
                      <span className="inline-block border-b-[9px] border-double border-red pb-1">{rupees(mod.netFee)}</span>
                    </dd>
                  </dl>
                ) : (
                  <p className="mt-6 text-muted">Contact us for the fee for this batch.</p>
                )}
              </>
            )}
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          <Button href={whatsapp(`Hi, I would like to join ${course.name}. When does the next batch start?`)} variant="navy">Ask about this batch</Button>
          {related.map((c) => <Link key={c.slug} href={`/batch/${c.slug}`} className="link">{c.name}</Link>)}
        </div>
      </div>
    </>
  );
}
