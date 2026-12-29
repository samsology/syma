import type { Metadata } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://symatechs.com';

export const metadata: Metadata = {
  title: {
    default: 'Syma Tech Solutions | Health & Research Intelligence',
    template: '%s | Syma Tech Solutions',
  },
  description:
    'Syma Tech Solutions delivers healthcare analytics, research analytics, business intelligence, dashboard development, and data analytics training in Nigeria.',
  keywords: ['Healthcare Analytics Nigeria', 'Health Data Analytics', 'Healthcare Business Intelligence', 'Research Analytics', 'Power BI Healthcare', 'Healthcare Dashboards', 'Business Intelligence Nigeria', 'Research Consulting', 'Healthcare Technology', 'Bioinformatics', 'Data Analytics Training Nigeria'],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo/logo.png',
    shortcut: '/logo/logo.png',
    apple: '/logo/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Syma Tech Solutions',
    title: 'Syma Tech Solutions | Health & Research Intelligence',
    description:
      'Healthcare analytics, research intelligence, business intelligence, technology solutions, and professional data education for organizations and professionals.',
    images: [
      {
        url: '/logo/logoo.png',
        width: 1200,
        height: 630,
        alt: 'Syma Tech Solutions - Health and Research Intelligence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Syma Tech Solutions | Health & Research Intelligence',
    description:
      'Healthcare analytics, research intelligence, business intelligence, dashboard development, and professional data education in Nigeria.',
    images: ['/logo/logoo.png'],
    creator: '@Symatech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Syma Tech Solutions',
    url: siteUrl,
    logo: `${siteUrl}/logo/logo.png`,
    description:
      'Syma Tech Solutions is a Health & Research Intelligence company advancing healthcare, research, business intelligence, and professional education across Africa.',
    sameAs: ['https://twitter.com/Symatech', 'https://www.linkedin.com/company/syma-tech/'],
    offers: {
      '@type': 'Offer',
      category: 'Healthcare Analytics, Research Intelligence, Business Intelligence, and Data Education',
    },
  };

  return (
    <html lang="en" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <head>
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`
            !function(f,b,e,v,n,t,s){
              if(f.fbq)return;
              n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
              t=b.createElement(e);t.async=!0;t.src=v;
              s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)
            }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init','1158081110189782');
            fbq('track','PageView');
          `}
        </Script>
      </head>
      <body
        className={`${plusJakartaSans.variable} flex min-h-full flex-col bg-white font-sans text-slate-900 antialiased selection:bg-secondary/20 selection:text-primary`}
        suppressHydrationWarning
      >
        <noscript>
          {/* Meta's image fallback requires a plain image element. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=1158081110189782&ev=PageView&noscript=1" />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window,document,"clarity","script","${process.env.NEXT_PUBLIC_CLARITY_ID}");
            `}
          </Script>
        )}

        {children}
      </body>
    </html>
  );
}

