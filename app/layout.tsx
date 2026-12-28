import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/footer';
import { MotionProvider } from '@/components/motion';
import { Navbar } from '@/components/navbar';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { site } from '@/lib/site';
import './globals.css';

// Subset to English text, weights 400-700 and widths 88-100% (182 KB down to about 40 KB).
const anek = localFont({
  src: '../fonts/anek-latin.woff2',
  weight: '400 700',
  variable: '--font-anek',
  declarations: [{ prop: 'font-stretch', value: '88% 100%' }],
});
const rupee = localFont({
  src: '../fonts/anek-rupee.woff2',
  weight: '400 700',
  variable: '--font-rupee',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-stretch', value: '88% 100%' },
    { prop: 'unicode-range', value: 'U+20B9' },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | CA, CS and CMA coaching in Delhi`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN' },
};

export const viewport: Viewport = { themeColor: '#0B3F86' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${rupee.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
