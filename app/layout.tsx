import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import { OWNER, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: AI doorrekent beleid per belangengroep`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME}: AI doorrekent beleid per belangengroep`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 880,
        height: 229,
        alt: "Politiek Correct - AI Beleidsanalyse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: AI doorrekent beleid per belangengroep`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "nl-NL",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_TAGLINE,
      logo: `${SITE_URL}/og-image.png`,
      founder: { "@id": `${OWNER.url}/#jaap` },
    },
    {
      "@type": "Person",
      "@id": `${OWNER.url}/#jaap`,
      name: OWNER.name,
      url: OWNER.url,
      sameAs: [OWNER.github, OWNER.linkedin],
    },
  ],
};

const UMAMI_WEBSITE_ID = "61f24238-cf6e-4a13-baaf-555dd87481d5";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Zet de gekozen kleurstand voor het tekenen, zodat de pagina niet eerst licht oplicht. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("thema");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <SiteNav />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <Script
          src="https://politiekcorrect.com/u/script.js"
          strategy="afterInteractive"
          data-website-id={UMAMI_WEBSITE_ID}
          data-host-url="https://politiekcorrect.com/u"
        />
      </body>
    </html>
  );
}
