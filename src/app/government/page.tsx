import { Metadata } from "next";
import AIAgents from "@/components/Government/AIagents";
import ComputerVisionSection from "@/components/Government/computerVison";
import CallToActionSection from "@/components/Government/getStarted";
import HeroSection from "@/components/Government/hero";
import ProvenPerformanceSection from "@/components/Government/provenPerformance";
import PublicSector from "@/components/Government/public";
import ResourcesSection from "@/components/Government/ResourceSection";
import StLouisHeroSection from "@/components/Government/StLouisHeroSection";
import React from "react";
import { generateProductSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Government AI Solutions - Secure & Compliant AI for Public Sector",
  description:
    "Transform government operations with Gauge's secure AI solutions. Purpose-built for public sector needs with proven performance, compliance, and data security for federal, state, and local agencies.",
  keywords:
    "government AI, public sector AI, federal AI solutions, state government technology, AI for government, secure AI, compliant AI, government automation, public sector innovation, GovTech AI",
  openGraph: {
    title: "Government AI Solutions - Secure & Compliant AI for Public Sector",
    description:
      "Transform government operations with secure AI solutions built for public sector compliance and data security.",
    url: "https://gauge.to/government",
    type: "website",
    images: [
      {
        url: "/images/og-government.png",
        width: 1200,
        height: 630,
        alt: "Gauge Government AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Government AI Solutions - Secure & Compliant AI for Public Sector",
    description:
      "Secure AI solutions built for public sector compliance and proven government performance.",
    images: ["/images/og-government.png"],
  },
  alternates: {
    canonical: "https://gauge.to/government",
  },
};

const governmentProductSchema = generateProductSchema({
  name: "Gauge Government AI Solutions",
  description:
    "Secure and compliant AI platform designed for government and public sector agencies, featuring AI agents, computer vision, and proven performance for federal, state, and local operations.",
  image: "https://gauge.to/images/government-product.png",
  brand: "Gauge",
  url: "https://gauge.to/government",
});

function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(governmentProductSchema),
        }}
      />
      <HeroSection />
      <PublicSector />
      <AIAgents />
      <ComputerVisionSection />
      <ProvenPerformanceSection />
      <StLouisHeroSection />
      <ResourcesSection />
      <CallToActionSection />
    </>
  );
}

export default page;
