import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Gauge - Get in Touch with Our AI Team",
  description:
    "Contact Gauge for AI solutions, support, partnerships, or press inquiries. Reach our expert team for enterprise AI consultation, product information, and business inquiries. We're here to help.",
  keywords:
    "contact Gauge, contact us, get in touch, AI support, customer service, sales inquiry, partnership inquiry, press contact, business inquiry, AI consultation",
  openGraph: {
    title: "Contact Gauge - Get in Touch with Our AI Team",
    description:
      "Contact Gauge for AI solutions, support, partnerships, or press inquiries. Our expert team is here to help.",
    url: "https://gauge.ai/contact",
    type: "website",
    images: [
      {
        url: "/images/og-contact.png",
        width: 1200,
        height: 630,
        alt: "Contact Gauge",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Contact Gauge - Get in Touch with Our AI Team",
    description:
      "Contact our expert team for AI solutions, support, and business inquiries.",
    images: ["/images/og-contact.png"],
  },
  alternates: {
    canonical: "https://gauge.ai/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
