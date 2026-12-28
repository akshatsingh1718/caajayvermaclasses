import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HoverCard } from '@/components/motion';
import { PageHeader } from '@/components/page-header';
import { blogs } from '@/lib/content';

export const metadata: Metadata = { title: 'Blog', description: 'Advice on commerce careers and CA, CS and CMA exams from CA Ajay Verma Classes.' };

export default function Blogs() {
  return (
    <>
      <PageHeader title="Blog"><p>Advice on commerce careers and professional exams.</p></PageHeader>
      <ul className="wrap grid gap-8 py-section">
        {blogs.map((b) => (
          <li key={b.slug}>
            <HoverCard>
              <Link href={`/blogs/${b.slug}`} className="group grid items-center gap-6 overflow-hidden rounded-card bg-mist md:grid-cols-2">
                <Image src={b.image} width={1200} height={675} sizes="(min-width: 768px) 36rem, 100vw" priority alt="" className="h-auto w-full" />
                <div className="p-6 pt-0 md:p-8">
                  <h2 className="text-2xl group-hover:text-navy">{b.title}</h2>
                  <p className="mt-3">{b.summary}</p>
                  <p className="mt-4 text-sm text-muted">By {b.author}</p>
                </div>
              </Link>
            </HoverCard>
          </li>
        ))}
      </ul>
    </>
  );
}
