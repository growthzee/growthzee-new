import type { Metadata } from "next"; // Added Metadata type
import Script from "next/script";
import { OG_IMAGE, SITE_NAME, SITE_URL, pageSeo } from "@/lib/seo";
import "./fonts.css";
import "./globals.css";
import ZoomInfoTracking from "@/components/ZoomInfoTracking";

// Define your SEO Metadata here
export const metadata: Metadata = {
  // Defaults for any page without its own entry in src/lib/seo.ts
  metadataBase: new URL(SITE_URL),
  title: pageSeo.home.title,
  description: pageSeo.home.description,
  openGraph: { type: "website", siteName: SITE_NAME, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/google/manrope-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* Meta Pixel Code */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2062040567581835');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2062040567581835&ev=PageView&noscript=1"
          />
        </noscript>

        {/* Google Tag Manager (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-50YWN5LE7H"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-50YWN5LE7H');
          `}
        </Script>

        <ZoomInfoTracking />
        {children}
      </body>
    </html>
  );
}
