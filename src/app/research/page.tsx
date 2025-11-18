import { Metadata } from "next";
import FinalCTATrustSection from "@/components/Enterprise/FinalCTA";
import CareersSection from "@/components/Research/CareersSection";
import LLMLeaderboardsSection from "@/components/Research/LLMLeaderboardsSection";
import NewsCarousel from "@/components/Research/NewsCarousel";
import ResearchGrid from "@/components/Research/ResearchGrid";
import ResearchSection from "@/components/Research/ResearchSection";
import React from "react";

export const metadata: Metadata = {
  title: "AI Research & Innovation - Gauge Labs",
  description:
    "Explore cutting-edge AI research from Gauge Labs. Discover LLM leaderboards, frontier research, publications, and breakthroughs in artificial intelligence and machine learning. Join our research team.",
  keywords:
    "AI research, machine learning research, LLM leaderboards, AI innovation, AI publications, research papers, AI breakthroughs, AI labs, frontier AI, AI careers research",
  openGraph: {
    title: "AI Research & Innovation - Gauge Labs",
    description:
      "Explore cutting-edge AI research from Gauge Labs. LLM leaderboards, frontier research, and AI breakthroughs.",
    url: "https://gauge.to/research",
    type: "website",
    images: [
      {
        url: "/images/og-research.png",
        width: 1200,
        height: 630,
        alt: "Gauge AI Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Research & Innovation - Gauge Labs",
    description:
      "Cutting-edge AI research, LLM leaderboards, and frontier AI breakthroughs from Gauge Labs.",
    images: ["/images/og-research.png"],
  },
  alternates: {
    canonical: "https://gauge.to/research",
  },
};

function page() {
  return (
    <>
      <ResearchSection />
      <ResearchGrid />
      <LLMLeaderboardsSection />
      <CareersSection />
      <NewsCarousel />
      <FinalCTATrustSection />
    </>
  );
}

export default page;
