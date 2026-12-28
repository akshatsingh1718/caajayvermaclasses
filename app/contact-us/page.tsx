import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { PageHeader } from '@/components/page-header';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact us',
  description: `Visit us at ${site.address.join(', ')} or call ${site.phones[0].label}.`,
};

const mapSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.499672589975!2d77.17053441195058!3d28.644753775556595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d02eb38cd987f%3A0xf81b90f6837fdb03!2sCA%20Ajay%20Verma%20Classes!5e0!3m2!1sen!2sin!4v1737831399404!5m2!1sen!2sin';

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us">
        <p>Ask about a batch, a fee or which course to take. We are here {site.hours}.</p>
      </PageHeader>
      <section className="wrap grid gap-12 py-section lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl">Send a message</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
        <div>
          <h2 className="text-2xl">Call or visit</h2>
          <address className="mt-6 not-italic">{site.address.join(', ')}</address>
          <ul className="mt-3">
            {site.phones.map((p) => (
              <li key={p.href}><a className="link inline-flex min-h-11 items-center" href={p.href}>{p.label}</a></li>
            ))}
            <li><a className="link inline-flex min-h-11 items-center break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <iframe
            src={mapSrc}
            title="Map showing CA Ajay Verma Classes in East Patel Nagar"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="mt-6 h-80 w-full rounded-card border-0 bg-mist"
          />
        </div>
      </section>
    </>
  );
}
