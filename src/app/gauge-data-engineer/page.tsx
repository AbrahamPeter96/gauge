import { Metadata } from "next";
import CustomerData from "@/components/ScaleDataEngineer/CustomerData";
import DataEngineerHero from "@/components/ScaleDataEngineer/DataEngineerHero";
import DataEngineResources from "@/components/ScaleDataEngineer/DataEngineResources";
import DataEngineShowcase from "@/components/ScaleDataEngineer/DataEngineShowcase";
import FeaturesShowcase from "@/components/ScaleDataEngineer/FeaturesShowcase";
import GenerativeAIShowcase from "@/components/ScaleDataEngineer/GenerativeAIShowcase";
import LogoCloud from "@/components/ScaleDataEngineer/LogoCloud";
import SupportedAnnotationTypes from "@/components/ScaleDataEngineer/SupportedAnnotationTypes";
import React from "react";
import { generateProductSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Gauge Data Engineer - AI Data Labeling & Annotation Platform",
  description:
    "Build better AI models with Gauge Data Engineer. Professional data labeling, annotation, and data curation platform supporting computer vision, NLP, and generative AI. Trusted by leading AI teams.",
  keywords:
    "data labeling, data annotation, AI training data, machine learning data, computer vision annotation, NLP labeling, image annotation, video annotation, data curation, training datasets",
  openGraph: {
    title: "Gauge Data Engineer - AI Data Labeling & Annotation Platform",
    description:
      "Professional data labeling and annotation platform for AI. Support for computer vision, NLP, and generative AI training data.",
    url: "https://gauge.to/gauge-data-engineer",
    type: "website",
    images: [
      {
        url: "/images/og-data-engineer.png",
        width: 1200,
        height: 630,
        alt: "Gauge Data Engineer Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauge Data Engineer - AI Data Labeling & Annotation Platform",
    description:
      "Professional data labeling platform for AI. Build better models with high-quality training data.",
    images: ["/images/og-data-engineer.png"],
  },
  alternates: {
    canonical: "https://gauge.to/gauge-data-engineer",
  },
};

const dataEngineerProductSchema = generateProductSchema({
  name: "Gauge Data Engineer",
  description:
    "Comprehensive data labeling and annotation platform for AI training. Features include computer vision annotation, NLP labeling, generative AI support, and quality-assured data curation.",
  image: "https://gauge.to/images/data-engineer-product.png",
  brand: "Gauge",
  url: "https://gauge.to/gauge-data-engineer",
});

function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dataEngineerProductSchema),
        }}
      />
      <DataEngineerHero />
      <LogoCloud />
      <FeaturesShowcase />
      <GenerativeAIShowcase />
      <DataEngineShowcase />
      <SupportedAnnotationTypes />
      <DataEngineResources />
      <CustomerData />
    </>
  );
}

export default page;
