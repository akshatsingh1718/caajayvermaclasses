# CA Ajay Verma Classes

Next.js 14 (App Router), Tailwind CSS and Framer Motion. Every page is static: `npm run build` writes the site to `out/`,
which any static host can serve.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npx serve out    # preview the build
```

If the site moves to another domain, set `NEXT_PUBLIC_SITE_URL` before building. It is used for the sitemap and share links.

## Where things are

| To change | Edit |
| --- | --- |
| Timetables and fees | `content/batches/*.json` (same row format as the Django app) |
| Phone, email, address, hours, social links | `lib/site.ts` |
| FAQs, testimonials, blog list | `lib/content.ts` |
| Batch menu | `lib/batch-links.ts` |
| Colours, type sizes, spacing | `tailwind.config.ts` |
| Animations | `components/motion.tsx`, `app/template.tsx` |

Large photos ship in two WebP widths. Add new ones with `scripts/compress-images.sh photo.jpg`.
The font is a subset of Anek Latin (SIL Open Font License). It covers English text and ₹ only; Hindi text needs another font.

## Deploying to Hostinger

Add a Node.js web app from this repository, branch `main`. Hostinger detects Next.js and expects a server, so change:

- Framework preset: Other (or another static preset such as Vite), not Next.js
- Build command: `npm run build`
- Output directory: `out`
- Environment variable: `NEXT_PUBLIC_SITE_URL`, the full address of the site

## Why a static export

Next.js 14 no longer gets security fixes, and its known advisories affect the server and image optimizer. A static
export runs neither. Move to a supported Next.js version before adding API routes, server actions or `next/image` optimization.

## Timetable data

`content/batches/*.json` is byte-for-byte the Django app's data. Subjects, teachers, dates and times print exactly as
written there, and fees print as ₹ with the same amounts.

Outside the timetables, two things were corrected: a testimonial by Atul Gaur was labelled Pritika Nagi, and the landline
linked to a different number from the one displayed (011-7961-0736 is now used for both).

The Django version is kept at the `django-final` tag.
