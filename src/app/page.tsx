import { Metadata } from "next";
import AgenticSolutionsSection from "@/components/Home/AgenticSolutionsSection";
import AiEngineStack from "@/components/Home/AiEngineStack";
import AiPartners from "@/components/Home/AiPartners";
import CaseStudiesSlider from "@/components/Home/CaseStudiesSlider";
import CustomerQuoteCard from "@/components/Home/CustomerQuoteCard";
import CustomerTestimonialHeader from "@/components/Home/CustomerTestimonialHeader";
import FinalCTATrustSection from "@/components/Home/FinalCTATrustSection";
import FrontierResearchSlider from "@/components/Home/FrontierResearchSlider";
import FullStackHero from "@/components/Home/FullStackHero";
import HeroSection from "@/components/Home/HeroSection";
import PoweringFrontierAI from "@/components/Home/PoweringFrontierAI";

export const metadata: Metadata = {
  title: "Gauge AI: Accelerate the Development of AI Applications",
  description:
    "Trusted by world class companies. Gauge AI delivers high quality training data for AI applications such as driving cars,mapping, AR/AV and many more. From data engineering to autonomous evaluation, we power the next generation of intelligent automation and AI innovation.",
  keywords:
    "AI platform, enterprise AI solutions, data engineering, machine learning platform, AI automation, intelligent automation, AI infrastructure, data labeling, model evaluation, AI tools",
  openGraph: {
    title: "Gauge - Enterprise AI Solutions & Data Engineering Platform",
    description:
      "Transform your business with Gauge's enterprise-grade AI solutions. Power the next generation of intelligent automation.",
    url: "https://gauge.to",
    type: "website",
    images: [
      {
        url: "/images/og-home.png",
        width: 1200,
        height: 630,
        alt: "Gauge AI Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauge - Enterprise AI Solutions & Data Engineering Platform",
    description:
      "Transform your business with enterprise-grade AI solutions. Power the next generation of intelligent automation.",
    images: ["/images/og-home.png"],
  },
  alternates: {
    canonical: "https://gauge.to",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FullStackHero />
      <AiEngineStack />
      <AiPartners />
      <AgenticSolutionsSection />
      <FrontierResearchSlider />
      <PoweringFrontierAI />
      <CustomerTestimonialHeader />
      <CustomerQuoteCard />
      <CaseStudiesSlider />
      <FinalCTATrustSection />
    </>
  );
}
