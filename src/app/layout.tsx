import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import Script from "next/script";

import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site-url";

import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const metadataBase = new URL(siteUrl);

const titleDefault = "Kaell Ferreira | Músico ao vivo em Florianópolis";
const description =
  "Kaell Ferreira — músico em Florianópolis (SC). Música ao vivo para restaurantes, bares, eventos corporativos e privados: voz e violão, duo ou banda. Espetáculos Brasilidades, Forró da Cacaiada e Nutrir e Florescer.";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: titleDefault,
    template: "%s | Kaell Ferreira",
  },
  description,
  applicationName: "Kaell Ferreira",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Kaell Ferreira",
    title: titleDefault,
    description,
    images: [
      {
        url: "/images/Kaell Ferreira.png",
        width: 1200,
        height: 1200,
        alt: "Kaell Ferreira — músico",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description,
    images: ["/images/Kaell Ferreira.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-24 md:pb-0">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T2RWDDHK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T2RWDDHK');`}
        </Script>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2397405061113354');
fbq('track', 'PageView');`}
        </Script>
        <Script id="meta-pixel-contact" strategy="afterInteractive">
          {`document.addEventListener('click',function(event){
var link=event.target&&event.target.closest?event.target.closest('a'):null;
if(!link)return;
var href=link.getAttribute('href')||'';
if(href.indexOf('api.whatsapp.com')===-1&&href.indexOf('wa.me')===-1&&href.indexOf('mailto:')!==0)return;
if(typeof fbq==='function')fbq('track','Contact');
});`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2397405061113354&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
