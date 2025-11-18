import { Metadata } from "next";
import AIFoundationSection from "@/components/ScaleDonovan/AIFoundationSection";
import DonovanHeroSection from "@/components/ScaleDonovan/DonovanHeroSection";
import FinalCTATrustSection from "@/components/ScaleDonovan/FinalCTA";
import ProductOverviewSection from "@/components/ScaleDonovan/ProductOverviewSection";
import SupportedEnvironments from "@/components/ScaleDonovan/SupportedEnvironments";
import TrustedBySection from "@/components/ScaleDonovan/TrustedBySection";
import WhyScaleSection from "@/components/ScaleDonovan/WhyScaleSection";
import React from "react";
import { generateProductSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Gauge Donovan - AI Agent Platform for Autonomous Operations",
  description:
    "Deploy intelligent AI agents with Gauge Donovan. Autonomous operations platform for building, deploying, and managing AI agents across multiple environments. Trusted AI foundation for enterprise automation.",
  keywords:
    "AI agents, autonomous AI, AI agent platform, intelligent automation, multi-agent systems, AI operations, agent deployment, autonomous operations, AI orchestration, agent framework",
  openGraph: {
    title: "Gauge Donovan - AI Agent Platform for Autonomous Operations",
    description:
      "Deploy intelligent AI agents for autonomous operations. Build, deploy, and manage AI agents across multiple environments.",
    url: "https://gauge.to/gauge-donovan",
    type: "website",
    images: [
      {
        url: "/images/og-donovan.png",
        width: 1200,
        height: 630,
        alt: "Gauge Donovan AI Agent Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauge Donovan - AI Agent Platform for Autonomous Operations",
    description:
      "Deploy intelligent AI agents for autonomous operations. Enterprise-grade agent platform.",
    images: ["/images/og-donovan.png"],
  },
  alternates: {
    canonical: "https://gauge.to/gauge-donovan",
  },
};

const donovanProductSchema = generateProductSchema({
  name: "Gauge Donovan",
  description:
    "AI agent platform for building, deploying, and managing autonomous AI agents across multiple environments. Features intelligent orchestration, trusted AI foundation, and enterprise-grade security.",
  image: "https://gauge.to/images/donovan-product.png",
  brand: "Gauge",
  url: "https://gauge.to/gauge-donovan",
});

function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(donovanProductSchema),
        }}
      />
      <DonovanHeroSection />
      <TrustedBySection />
      <ProductOverviewSection />
      <AIFoundationSection />
      <WhyScaleSection />
      <SupportedEnvironments />
      <FinalCTATrustSection />
    </>
  );
}

export default page;
