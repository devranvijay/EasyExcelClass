import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import FloatingSocial from "@/components/FloatingSocial";
import MobileTabBar from "@/components/MobileTabBar";
import "./globals.css";
import { DESCRIPTION, INSTAGRAM, SITE_NAME, SITE_URL, TITLE, YOUTUBE } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#107c41",
};

export const metadata: Metadata = {
  applicationName: SITE_NAME,
  appleWebApp: { capable: true, title: "EasyExcel", statusBarStyle: "default" },
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "learn Excel",
    "Excel tutorial",
    "Excel formulas",
    "VLOOKUP",
    "XLOOKUP",
    "pivot table tutorial",
    "Excel dashboard",
    "free Excel course",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  // Google Search Console ownership (meta tag method)
  verification: {
    google: ["4-K8P9YysB3VtD7iu4ElQJPepNZbpIXMXfJoAIbdNXI", "oDjm9y46nHlQS67WZ5gfiIcwd76AYitqcTm2-9qGNxI"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [INSTAGRAM, YOUTUBE].filter(Boolean),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <FloatingSocial />
        <MobileTabBar />
      </body>
    </html>
  );
}
