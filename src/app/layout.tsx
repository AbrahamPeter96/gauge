import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar3";
import { generateOrganizationSchema } from "@/lib/metadata";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// SEO Metadata
export const metadata: Metadata = {
  title: {
    default: "Gauge - AI-Powered Solutions for Enterprise",
    template: "%s | Gauge",
  },
  description:
    "Gauge delivers enterprise-grade AI solutions for data engineering, autonomous evaluation, and intelligent automation. Transform your business with cutting-edge artificial intelligence technology.",
  keywords: [
    "AI solutions",
    "enterprise AI",
    "data engineering",
    "AI automation",
    "machine learning",
    "artificial intelligence",
    "Gauge AI",
    "business intelligence",
    "AI evaluation",
    "autonomous AI",
  ].join(", "),
  authors: [{ name: "Gauge" }],
  creator: "Gauge",
  publisher: "Gauge",
  metadataBase: new URL("https://gauge.ai"), // Update with actual domain
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gauge.ai",
    siteName: "Gauge",
    title: "Gauge - AI-Powered Solutions for Enterprise",
    description:
      "Gauge delivers enterprise-grade AI solutions for data engineering, autonomous evaluation, and intelligent automation.",
    images: [
      {
        url: "/images/og-image.png", // Create this image (1200x630)
        width: 1200,
        height: 630,
        alt: "Gauge AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauge - AI-Powered Solutions for Enterprise",
    description:
      "Enterprise-grade AI solutions for data engineering, evaluation, and intelligent automation.",
    images: ["/images/og-image.png"],
    creator: "@gaugeai", // Update with actual Twitter handle
    site: "@gaugeai",
  },
  verification: {
    google: "your-google-verification-code", // Add actual verification code
    // yandex: "your-yandex-verification",
    // bing: "your-bing-verification",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Generate Organization Schema
const organizationSchema = generateOrganizationSchema({
  name: "Gauge",
  url: "https://gauge.ai",
  logo: "https://gauge.ai/images/logo.png", // Update with actual logo path
  description:
    "Gauge is a leading provider of enterprise AI solutions, specializing in data engineering, autonomous evaluation, and intelligent automation technologies.",
  sameAs: [
    "https://www.linkedin.com/company/gauge", // Update with actual social links
    "https://twitter.com/gaugeai",
    "https://github.com/gauge",
  ],
  contactPoint: {
    contactType: "Customer Service",
    email: "contact@gauge.ai",
  },
});

// NOTE: Since the AppHeader is fixed and takes up vertical space,
// we must add padding to the <body> or <main> element so the
// content doesn't get hidden underneath the header.
// The header is roughly 7rem (28 units) tall.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* JSON-LD Structured Data for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`bg-black`}>
        <Navbar />
        <main className="pt-[7rem] min-h-screen text-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
