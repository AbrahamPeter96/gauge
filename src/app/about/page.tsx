import { Metadata } from "next";
import AboutHero from "@/components/About/AboutHero";
import CareersCTA from "@/components/About/CareersCTA";
import CoreValues from "@/components/About/CoreValues";
import NewsSection from "@/components/About/NewsSection";
import StatsSection from "@/components/About/StatsSection";
import React from "react";
import CareersSection from "@/components/About/CareerSection";
import FinalCTA from "@/components/Enterprise/FinalCTA";
import FinalCTAAbout from "@/components/About/FinalCTAAbout";
import OurTeamComponent from "@/components/About/OurTeam";

export const metadata: Metadata = {
  title: "About Gauge - Leading AI Innovation & Enterprise Solutions",
  description:
    "Discover Gauge's mission to transform businesses with cutting-edge AI technology. Meet our team of AI experts, explore our values, and join us in shaping the future of enterprise artificial intelligence.",
  keywords:
    "about Gauge, AI company, AI team, artificial intelligence careers, AI innovation, enterprise AI leadership, AI mission, tech company culture, AI experts",
  openGraph: {
    title: "About Gauge - Leading AI Innovation & Enterprise Solutions",
    description:
      "Meet the team behind Gauge and discover how we're transforming enterprise AI. Join us in shaping the future of artificial intelligence.",
    url: "https://gauge.to/about",
    type: "website",
    images: [
      {
        url: "/images/og-about.png",
        width: 1200,
        height: 630,
        alt: "About Gauge AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Gauge - Leading AI Innovation & Enterprise Solutions",
    description:
      "Meet the team transforming enterprise AI. Join us in shaping the future of artificial intelligence.",
    images: ["/images/og-about.png"],
  },
  alternates: {
    canonical: "https://gauge.to/about",
  },
};

function page() {
  return (
    <>
      <AboutHero />
      <OurTeamComponent />
      <StatsSection />
      <CoreValues />
      <NewsSection />
      <CareersSection />
      <FinalCTAAbout />
    </>
  );
}

export default page;
