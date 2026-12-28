import type { Metadata } from 'next';
import Image from 'next/image';
import { Faq } from '@/components/faq';
import { Reveal } from '@/components/motion';
import { PageHeader } from '@/components/page-header';

export const metadata: Metadata = {
  title: 'About us',
  description: 'CA Ajay Verma Classes was set up in 1987 by CA Ajay Kumar Verma to coach CA, CS and CMA students in Delhi.',
};

export default function About() {
  return (
    <>
      <PageHeader title="Teaching commerce since 1987">
        <p>One of the oldest institutes in India coaching students for CA, CS and CMA at all levels.</p>
      </PageHeader>

      <section className="wrap grid items-start gap-10 py-section lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-xs overflow-hidden rounded-card bg-amber px-6 pt-8 lg:max-w-none">
          <Image src="/images/ajay-verma.webp" unoptimized priority width={433} height={577} alt="CA Ajay Verma" className="mx-auto h-auto w-full" />
        </div>
        <div className="max-w-prose space-y-5">
          <h2 className="text-2xl">Our story</h2>
          <p>
            CA Ajay Verma Classes, popularly known as AVC, was set up in 1987 by CA Ajay Kumar Verma, a commerce graduate
            from Delhi University and a Chartered Accountant by profession. It began as the Institute of Commerce (IOC)
            and was later renamed.
          </p>
          <p>
            The institute has a history of producing rank holders, and thousands of students have passed their CA, CS and
            CMA exams with us. Students come to us from all over India.
          </p>
          <p>
            Our faculty is a blend of CAs, CSs, professors, academicians and other experts. They act as mentors, and they
            share one belief: success is not the exclusive domain of a chosen few. Every student has the potential to
            succeed, and it is brought out through sustained hard work and the right guidance.
          </p>
          <p>
            Every lecture is planned and documented, so that what we deliver is complete, to a consistent standard and on
            time. Our mission is to make the youth of India competent professionals who contribute to the growth of the
            nation.
          </p>
        </div>
      </section>

      <section className="bg-mist py-section">
        <div className="wrap">
          <Reveal>
            <h2 className="text-2xl">How to pass your exams</h2>
            <p className="mt-3 max-w-prose text-muted">
              Guidelines drawn from the experience of students like you. Shape them into a study plan that suits you.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {[
              ['Start early', 'Putting off study lets the work pile up until it is unmanageable. The sooner you start, the better your preparation. Do not waste even a single day.'],
              ['Do not cram', 'The real object is fundamental clarity of the subject. Cramming will not serve your purpose.'],
              ['Do not be selective', 'Cover 100% of the course contents of each subject, within the class itself.'],
              ['Ignore the myths', 'The course is not unmanageable, and baseless talk about restricted pass percentages will only reduce your confidence. Believe in yourself.'],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={(i % 2) * 0.08}>
                <h3 className="text-xl font-bold text-navy">{title}</h3>
                <p className="mt-2 max-w-prose">{text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 max-w-prose border-t-2 border-ink pt-6">
            <p className="text-xl font-semibold">Successful people are not born; they are made, shaped and moulded.</p>
            <p className="mt-3 text-muted">
              Becoming successful is a skill. You can learn about it from books, but you cannot have perfection without
              practice.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap grid gap-8 py-section lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="text-2xl">Questions students ask</h2>
        <Faq />
      </section>
    </>
  );
}
