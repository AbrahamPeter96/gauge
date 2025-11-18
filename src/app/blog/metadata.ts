import { Metadata } from "next";

export const blogMetadata: Metadata = {
  title: "AI Blog - Insights, Updates & Technology Articles | Gauge",
  description:
    "Stay updated with Gauge's AI blog featuring latest insights on artificial intelligence, machine learning, data engineering, and enterprise AI solutions. Company updates, technology articles, and industry trends.",
  keywords:
    "AI blog, machine learning blog, AI insights, AI news, AI updates, technology articles, AI trends, data engineering blog, enterprise AI, AI research blog",
  openGraph: {
    title: "AI Blog - Insights, Updates & Technology Articles | Gauge",
    description:
      "Latest AI insights, company updates, and technology articles from Gauge. Machine learning trends and enterprise AI solutions.",
    url: "https://gauge.to/blog",
    type: "website",
    images: [
      {
        url: "/images/og-blog.png",
        width: 1200,
        height: 630,
        alt: "Gauge AI Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Blog - Insights, Updates & Technology Articles | Gauge",
    description:
      "Latest AI insights, company updates, and technology articles from Gauge.",
    images: ["/images/og-blog.png"],
  },
  alternates: {
    canonical: "https://gauge.to/blog",
  },
};
