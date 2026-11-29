import type { Metadata, Viewport } from 'next';
import { Playfair_Display } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/shared/providers';
import { ScrollToTop, SiteFooter } from '@/components';
import { SITE_DESCRIPTION, SITE_NAME, SITE_OPEN_GRAPH, SITE_ORIGIN } from '@/shared/constants';
import { asset, BASE_PATH, cn, OG_SIZE } from '@/shared/lib';

const playfair = Playfair_Display({ weight: '700', subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_ORIGIN}${BASE_PATH}/`),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: './' },
  icons: { icon: asset('/logo.png') },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og/site.png', width: OG_SIZE.width, height: OG_SIZE.height, alt: SITE_NAME }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdf9f3' },
    { media: '(prefers-color-scheme: dark)', color: '#17151a' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='ko' className={cn('h-full antialiased', playfair.variable)} suppressHydrationWarning>
      <body className='flex min-h-full flex-col bg-bg text-text'>
        <ThemeProvider>
          {children}
          <SiteFooter />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
