import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import type { Metadata, Viewport } from 'next';
import { Archivo, Space_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { ChatLauncher } from '@/components/chat/ChatLauncher';
import { Analytics } from '@/components/layout/Analytics';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageTurn } from '@/components/layout/PageTurn';
import { Pointer } from '@/components/layout/Pointer';
import { Providers } from '@/components/layout/Providers';
import { ToTop } from '@/components/layout/ToTop';
import { Wake, WAKE_EARLY } from '@/components/layout/Wake';
import { JsonLd } from '@/components/seo/JsonLd';
import { MODULES } from '@/content/modules';
import { SITE } from '@/lib/site';
import { COLOR } from '@/lib/tokens';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });

const mono = Space_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: GST billing and client management`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  // Let Google and AI answers quote full passages and show large previews.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: COLOR.ink };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: WAKE_EARLY }} />
        <InitColorSchemeScript defaultMode="light" />
        <AppRouterCacheProvider>
          <Providers>
            <a className="skip" href="#main">
              Skip to content
            </a>
            <Header />
            <main id="main">
              <PageTurn>{children}</PageTurn>
            </main>
            <Footer />
            <Analytics />
            <ToTop />
            <ChatLauncher />
            <Pointer />
            <Wake />
          </Providers>
        </AppRouterCacheProvider>
        <JsonLd
          data={{
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${SITE.url}/#org`,
                name: SITE.company,
                url: SITE.companyUrl,
                logo: `${SITE.url}/logo-full.png`,
                email: SITE.email,
                areaServed: 'IN',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'customer support',
                  email: SITE.email,
                  areaServed: 'IN',
                },
              },
              {
                '@type': 'WebSite',
                '@id': `${SITE.url}/#site`,
                name: SITE.name,
                url: SITE.url,
                inLanguage: 'en-IN',
                publisher: { '@id': `${SITE.url}/#org` },
              },
              {
                '@type': 'SoftwareApplication',
                '@id': `${SITE.url}/#app`,
                name: SITE.name,
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: SITE.description,
                url: SITE.url,
                featureList: MODULES.map((m) => m.summary),
                publisher: { '@id': `${SITE.url}/#org` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
