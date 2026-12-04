import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahadiuls-portfolio.netlify.app"),
  title: "Mahadiul Hasan — Full-Stack Developer",
  description:
    "Full-Stack Developer (Next.js · Node.js · TypeScript · Laravel) — I build e-commerce platforms, CRMs and microservice platforms for businesses in Bangladesh & worldwide.",
  keywords: [
    "Mahadiul Hasan",
    "Full-Stack Developer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Laravel",
    "E-commerce Developer",
    "CRM Developer",
    "Bangladesh",
  ],
  authors: [{ name: "Mahadiul Hasan" }],
  openGraph: {
    type: "website",
    url: "https://mahadiuls-portfolio.netlify.app/",
    siteName: "Mahadiul Hasan — Portfolio",
    title: "Mahadiul Hasan — Full-Stack Developer",
    description:
      "I build scalable web products — e-commerce platforms, CRMs and microservices — for businesses in Bangladesh & worldwide.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Mahadiul Hasan — Full-Stack Developer",
    description:
      "I build scalable web products — e-commerce platforms, CRMs and microservices — for businesses in Bangladesh & worldwide.",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
