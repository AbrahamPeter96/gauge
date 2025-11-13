import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Success Stories - Gauge AI Case Studies",
  description:
    "Discover how leading organizations use Gauge AI solutions to drive innovation. Read customer success stories, case studies, and testimonials from Fortune 500 companies and AI teams transforming their businesses.",
  keywords:
    "customer stories, case studies, success stories, testimonials, customer testimonials, AI case studies, enterprise customers, client success, customer reviews, AI implementation",
  openGraph: {
    title: "Customer Success Stories - Gauge AI Case Studies",
    description:
      "See how leading organizations use Gauge AI to drive innovation. Customer success stories and testimonials.",
    url: "https://gauge.ai/customers",
    type: "website",
    images: [
      {
        url: "/images/og-customers.png",
        width: 1200,
        height: 630,
        alt: "Gauge Customer Success Stories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Success Stories - Gauge AI Case Studies",
    description:
      "Leading organizations transforming their businesses with Gauge AI solutions.",
    images: ["/images/og-customers.png"],
  },
  alternates: {
    canonical: "https://gauge.ai/customers",
  },
};

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
