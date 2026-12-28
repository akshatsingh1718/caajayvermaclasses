import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/motion';
import { PageHeader } from '@/components/page-header';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from the CA Ajay Verma Classes award ceremony for Foundation students.',
};

const photos = [
  'A student receiving her prize cheque and trophy',
  'A student holding her trophy beside CA Ajay Verma',
  'CA Ajay Verma presenting a trophy to a student',
  'A student and CA Ajay Verma holding a prize cheque',
  'CA Ajay Verma congratulating a student on stage',
  'CA Ajay Verma placing a medal around a student’s neck',
  'A student in a checked shirt receiving her medal',
  'CA Ajay Verma speaking with a student after presenting her medal',
  'A student wearing her medal beside CA Ajay Verma',
];

export default function Gallery() {
  return (
    <>
      <PageHeader title="Gallery">
        <p>Our award ceremony for students who passed the 2017 Foundation exams.</p>
      </PageHeader>
      <ul className="wrap grid gap-5 py-section sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((alt, i) => (
          <li key={alt}>
            <Reveal delay={(i % 3) * 0.06}>
              <Image
                src={`/images/gallery-${i + 1}.webp`}
                width={1000}
                height={667}
                priority={i === 0}
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                alt={alt}
                className="h-auto w-full rounded-card bg-mist"
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
