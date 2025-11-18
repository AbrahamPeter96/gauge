import { Metadata } from "next";
import WhyScale from "@/components/ScaleEvaluation/WhyScale";
import EvaluationChallenges from "@/components/ScaleEvaluation/EvaluationChallenges";
import HeroSection from "@/components/ScaleEvaluation/HeroSection";
import React from "react";
import Risk from "@/components/ScaleEvaluation/Risk";
import Experts from "@/components/ScaleEvaluation/Experts";
import QuotesSection from "@/components/ScaleEvaluation/QuotesSection";
import LastLLM from "@/components/ScaleEvaluation/LastLLM";
import Resources from "@/components/ScaleEvaluation/Resources";
import { generateProductSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Gauge Evaluation - AI Model Testing & LLM Evaluation Platform",
  description:
    "Comprehensive AI model evaluation and testing with Gauge Evaluation. Test LLMs, assess AI risks, and validate model performance with expert-driven evaluation framework. Ensure AI safety and reliability.",
  keywords:
    "AI evaluation, LLM testing, model evaluation, AI model testing, LLM benchmarks, AI safety testing, model validation, AI performance testing, LLM evaluation, AI risk assessment",
  openGraph: {
    title: "Gauge Evaluation - AI Model Testing & LLM Evaluation Platform",
    description:
      "Comprehensive AI model evaluation and testing platform. Test LLMs, assess risks, and validate performance with expert-driven evaluation.",
    url: "https://gauge.to/gauge-evaluation",
    type: "website",
    images: [
      {
        url: "/images/og-evaluation.png",
        width: 1200,
        height: 630,
        alt: "Gauge Evaluation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauge Evaluation - AI Model Testing & LLM Evaluation Platform",
    description:
      "Test LLMs and validate AI model performance with expert-driven evaluation framework.",
    images: ["/images/og-evaluation.png"],
  },
  alternates: {
    canonical: "https://gauge.to/gauge-evaluation",
  },
};

const evaluationProductSchema = generateProductSchema({
  name: "Gauge Evaluation",
  description:
    "AI model evaluation and testing platform featuring LLM benchmarks, risk assessment, expert-driven validation, and comprehensive performance testing to ensure AI safety and reliability.",
  image: "https://gauge.to/images/evaluation-product.png",
  brand: "Gauge",
  url: "https://gauge.to/gauge-evaluation",
});

function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(evaluationProductSchema),
        }}
      />
      <HeroSection />
      <EvaluationChallenges />
      <WhyScale />
      <Risk />
      <Experts />
      <QuotesSection />
      <Resources />
      <LastLLM />
    </>
  );
}

export default page;
