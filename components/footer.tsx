import Link from 'next/link';
import { batchLinks } from '@/lib/batch-links';
import { site } from '@/lib/site';

const item = 'inline-flex min-h-8 items-center underline-offset-4 hover:underline';

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">{site.name}</p>
          <address className="mt-3 not-italic text-white/85">
            {site.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <p className="mt-3 text-white/85">{site.hours}</p>
        </div>
        <div>
          <h2 className="text-base font-semibold tracking-normal [font-stretch:100%]">Contact</h2>
          <ul className="mt-2 text-white/85">
            {site.phones.map((p) => (
              <li key={p.href}><a className={item} href={p.href}>{p.label}</a></li>
            ))}
            <li><a className={`${item} break-all`} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold tracking-normal [font-stretch:100%]">Batches</h2>
          <ul className="mt-2 text-white/85">
            {batchLinks.flatMap((g) => g.items).map((l) => (
              <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold tracking-normal [font-stretch:100%]">More</h2>
          <ul className="mt-2 text-white/85">
            <li><Link className={item} href="/about-us">About</Link></li>
            <li><Link className={item} href="/gallery">Gallery</Link></li>
            <li><Link className={item} href="/blogs">Blog</Link></li>
            <li><Link className={item} href="/contact-us">Contact us</Link></li>
            {site.social.map((s) => (
              <li key={s.href}><a className={item} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className="wrap py-6 pr-24 text-sm text-white/85">
          © {new Date().getFullYear()} {site.name}. Website by Akshat Singh.
        </p>
      </div>
    </footer>
  );
}
