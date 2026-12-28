import type { MetadataRoute } from 'next';
import { courses } from '@/lib/batches';
import { blogs } from '@/lib/content';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '', '/about-us', '/gallery', '/contact-us', '/blogs',
    ...blogs.map((b) => `/blogs/${b.slug}`),
    ...courses.map((c) => `/batch/${c.slug}`),
  ].map((path) => ({ url: `${site.url}${path}/` }));
}
