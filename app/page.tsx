import Image from 'next/image';
import Link from 'next/link';
import { BatchPicker } from '@/components/batch-picker';
import { Faq } from '@/components/faq';
import { FeeStatement, type Statement } from '@/components/fee-statement';
import { Doodle, HeroArt } from '@/components/hero-art';
import { HoverCard, Reveal } from '@/components/motion';
import { batchLinks } from '@/lib/batch-links';
import { courses, getModules, programmes, rupees } from '@/lib/batches';
import { testimonials } from '@/lib/content';
import { site, whatsapp } from '@/lib/site';

const statements: Statement[] = courses.flatMap((course) =>
  getModules(course).flatMap((mod, i, all) =>
    mod.moduleFee && mod.concession && mod.netFee
      ? [{
          id: `${course.slug}-${i}`,
          programme: course.programme,
          label: all.length > 1 ? `${course.name}, ${mod.label.toLowerCase()}` : course.name,
          href: `/batch/${course.slug}`,
          rows: mod.subjects.map((s) => ({
            name: s.name,
            faculty: s.faculty,
            fee: s.fee ? rupees(s.fee) : null,
          })),
          moduleFee: rupees(mod.moduleFee),
          concession: rupees(mod.concession),
          netFee: rupees(mod.netFee),
        }]
      : [],
  ),
);

const faculty = [
  ['CA Ajay Kumar Verma', 'Accounting, costing and tax'],
  ['CS Manpreet Singh', 'Law and governance'],
  ['CMA JS Malhotra', 'Indirect tax and securities law'],
  ['CA Saurabh Jain', 'Business data analytics'],
];

export default function Home() {
  const [lead, ...others] = testimonials;
  return (
    <>
      <section className="overflow-hidden bg-mist">
        <div className="wrap grid items-center gap-x-10 gap-y-8 pb-12 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pb-14">
          <div className="relative">
            <Doodle viewBox="0 0 90 24" className="-top-3 left-0 w-20 text-navy" d="M3 20C8 20 8 4 13 4s5 16 10 16S28 4 33 4s5 16 10 16S48 4 53 4s5 16 10 16S68 4 73 4s5 16 12 16" />
            <h1 className="pt-8 text-hero">
              Pass CA, CS or CMA with{' '}
              <span className="inline-block -rotate-1 bg-navy px-3 pb-2.5 pt-2 text-white">concepts,</span> not cramming
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-muted">
              CA Ajay Verma has taught commerce students in East Patel Nagar, Delhi since 1987. Join in the classroom or
              live online, with a video backup of every class.
            </p>
            <div className="mt-8"><BatchPicker /></div>
            <p className="mt-5">
              Not sure which one?{' '}
              <a className="link" href={whatsapp('Hi, I need help choosing between CA, CS and CMA.')} target="_blank" rel="noopener noreferrer">
                Ask us on WhatsApp
              </a>
            </p>
            <dl className="mt-10 flex max-w-lg divide-x-2 divide-navy">
              {[
                ['Years of teaching', '35+'],
                ['Expert faculty', '10+'],
                ['Regular batches', '10+'],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-1 flex-col justify-between px-4 first:pl-0 last:pr-0 sm:px-6">
                  <dt className="text-sm leading-tight text-muted">{label}</dt>
                  <dd className="mt-2 text-2xl font-bold text-navy [font-stretch:88%]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="wrap py-section" aria-labelledby="batches">
        <Reveal>
          <h2 id="batches" className="text-2xl">Find your batch</h2>
        </Reveal>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {programmes.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <p className="text-hero font-bold text-navy [font-stretch:88%]">{p.id}</p>
              <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
              <p className="text-muted">{p.focus}</p>
              <ul className="mt-4 border-t border-line">
                {batchLinks[i].items.map((b) => (
                  <li key={b.href} className="border-b border-line">
                    <Link href={b.href} className="flex min-h-12 items-center font-semibold transition-colors hover:bg-mist hover:text-navy">
                      {b.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pb-section" aria-labelledby="how">
        <Reveal>
          <h2 id="how" className="max-w-prose text-2xl">How we teach</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <Reveal className="h-full">
            <HoverCard className="flex h-full flex-col rounded-card bg-navy p-7 text-white">
              <h3 className="text-xl font-bold">Concepts first</h3>
              <p className="mt-2 text-white/90">Every lecture is planned and documented, so the full syllabus is covered in class and on time.</p>
              <div className="mt-auto pt-8" role="img" aria-label="A balanced T-account: assets of 5 lakh equal capital of 3 lakh plus a loan of 2 lakh">
                <div className="grid grid-cols-2 border-t-2 border-white tabular-nums" aria-hidden="true">
                  <dl className="space-y-1 border-r-2 border-white py-3 pr-4">
                    <div className="flex justify-between gap-2"><dt>Assets</dt><dd>5,00,000</dd></div>
                  </dl>
                  <dl className="space-y-1 py-3 pl-4">
                    <div className="flex justify-between gap-2"><dt>Capital</dt><dd>3,00,000</dd></div>
                    <div className="flex justify-between gap-2"><dt>Loan</dt><dd>2,00,000</dd></div>
                  </dl>
                </div>
              </div>
            </HoverCard>
          </Reveal>
          <Reveal className="h-full" delay={0.08}>
            <HoverCard className="flex h-full flex-col rounded-card bg-amber p-7">
              <h3 className="text-xl font-bold">Classroom or live online</h3>
              <p className="mt-2">Sit in with us at Patel Nagar or join the same teachers from home. Missed one? Watch the recording.</p>
              <ul className="mt-auto space-y-2 pt-8 font-semibold">
                {['Face to face classes', 'Live online classes', 'Video backup of every class'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <svg viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="m3 10.5 4.5 4.5L17 5.5" /></svg>
                    {t}
                  </li>
                ))}
              </ul>
            </HoverCard>
          </Reveal>
          <Reveal className="h-full" delay={0.16}>
            <HoverCard className="flex h-full flex-col rounded-card bg-mist p-7">
              <h3 className="text-xl font-bold">Taught by the qualified</h3>
              <p className="mt-2 text-muted">Your teachers have sat these exams themselves and mentor you through yours.</p>
              <ul className="mt-auto space-y-2 pt-8">
                {faculty.map(([name, subject]) => (
                  <li key={name} className="leading-snug">
                    <span className="font-semibold">{name}</span>
                    <span className="block text-sm text-muted">{subject}</span>
                  </li>
                ))}
              </ul>
            </HoverCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep py-section text-white" aria-labelledby="students">
        <div className="wrap">
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="students" className="text-2xl">What our students say</h2>
              <blockquote className="mt-6">
                <p className="text-lg text-white/90">“{lead.quote}”</p>
                <footer className="mt-5 flex items-center gap-3 font-semibold">
                  <Image src={lead.image} unoptimized width={48} height={48} alt="" className="size-12 rounded-full object-cover" />
                  {lead.name}
                </footer>
              </blockquote>
            </div>
            <Image
              src="/images/gallery-9.webp"
              width={1000}
              height={667}
              sizes="(min-width: 1024px) 36rem, 100vw"
              alt="CA Ajay Verma with a student wearing her medal at the 2017 award ceremony"
              className="h-auto w-full rounded-card"
            />
          </Reveal>
          <div className="mt-14 grid gap-10 border-t border-white/25 pt-10 md:grid-cols-3">
            {others.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <blockquote>
                  <p className="text-white/90">“{t.quote}”</p>
                  <footer className="mt-4 flex items-center gap-3 font-semibold">
                    <Image src={t.image} unoptimized width={44} height={44} alt="" className="size-11 rounded-full object-cover" />
                    {t.name}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="fees" className="bg-mist py-section" aria-labelledby="fees-title">
        <div className="wrap">
          <Reveal>
            <h2 id="fees-title" className="text-2xl">What it costs</h2>
            <p className="mt-3 max-w-prose text-muted">
              Take the full module and the concession comes off the total. These are the last published fees, so please
              confirm them with the office before you enrol.
            </p>
          </Reveal>
          <Reveal className="mt-10"><FeeStatement statements={statements} /></Reveal>
        </div>
      </section>

      <section className="wrap grid gap-8 py-section lg:grid-cols-[1fr_1.6fr] lg:gap-16" aria-labelledby="faq">
        <Reveal>
          <h2 id="faq" className="text-2xl">Questions students ask</h2>
          <p className="mt-3 text-muted">
            Something else on your mind? Call <a className="link whitespace-nowrap" href={site.phones[0].href}>{site.phones[0].label}</a>.
          </p>
        </Reveal>
        <Reveal><Faq /></Reveal>
      </section>
    </>
  );
}
