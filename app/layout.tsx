import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "./components/SiteNav";

export const metadata: Metadata = {
  title: "PolitiekCorrect.com",
  description:
    "Onpartijdig AI-beleidsadviesplatform dat politieke maatregelen doorrekent op impact per belangengroep.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        {/* Zet de gekozen kleurstand voor het tekenen, zodat de pagina niet eerst licht oplicht. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("thema");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <SiteNav />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
