import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Demo - See Gauge AI Solutions in Action",
  description:
    "Book a personalized demo of Gauge's AI solutions. See how enterprise-grade AI can transform your business. Schedule a 1:1 demo with our AI experts and discover data engineering, evaluation, and automation tools.",
  keywords:
    "book demo, AI demo, schedule demo, product demo, AI consultation, enterprise AI demo, see gauge in action, request demo, AI solutions demo",
  openGraph: {
    title: "Book a Demo - See Gauge AI Solutions in Action",
    description:
      "Schedule a personalized demo with our AI experts. See how Gauge can transform your business.",
    url: "https://gauge.ai/demo",
    type: "website",
    images: [
      {
        url: "/images/og-demo.png",
        width: 1200,
        height: 630,
        alt: "Book a Gauge Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo - See Gauge AI Solutions in Action",
    description:
      "Schedule a personalized demo. See how enterprise AI can transform your business.",
    images: ["/images/og-demo.png"],
  },
  alternates: {
    canonical: "https://gauge.ai/demo",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
