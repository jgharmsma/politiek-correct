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
    <html lang="nl">
      <body className="min-h-screen flex flex-col">
        <SiteNav />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
