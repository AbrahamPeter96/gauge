import { Metadata } from 'next'
import AgenticSolutionsChecklistCTA from '@/components/Enterprise/AgenticSolutionsChecklistCTA'
import AIPlatformCTA from '@/components/Enterprise/AIPlatformCTA'
import AITransformationGuide from '@/components/Enterprise/AITransformationGuide'
import ClientLogoGrid from '@/components/Enterprise/ClientLogoGrid'
import CustomerTestimonials from '@/components/Enterprise/CustomerTestimonials'
import AgenticEnterpriseSolution from '@/components/Enterprise/Hero'
import KnowledgeWorkAccelerator from '@/components/Enterprise/KnowledgeWorkAccelerator'
import ResourceSlider from '@/components/Enterprise/ResourceSlider'
import ScaleValueDeliverer from '@/components/Enterprise/ScaleValueDeliverer'
import UseCasesSection from '@/components/Enterprise/UseCasesSection'
import FinalCTA from '@/components/Enterprise/FinalCTA'
import React from 'react'
import { generateProductSchema } from '@/lib/metadata'

export const metadata: Metadata = {
  title: "Enterprise AI Solutions - Scale Your Business with Gauge",
  description:
    "Empower your enterprise with Gauge's agentic AI solutions. Accelerate knowledge work, automate complex processes, and drive digital transformation with our AI platform trusted by Fortune 500 companies.",
  keywords:
    "enterprise AI, business AI solutions, AI transformation, knowledge work automation, enterprise automation, AI platform, Fortune 500 AI, corporate AI, business intelligence, enterprise ML",
  openGraph: {
    title: "Enterprise AI Solutions - Scale Your Business with Gauge",
    description:
      "Empower your enterprise with agentic AI solutions. Accelerate knowledge work and drive transformation with our trusted AI platform.",
    url: "https://gauge.ai/enterprise",
    type: "website",
    images: [
      {
        url: "/images/og-enterprise.png",
        width: 1200,
        height: 630,
        alt: "Gauge Enterprise AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise AI Solutions - Scale Your Business with Gauge",
    description:
      "Accelerate knowledge work and drive transformation with our enterprise AI platform.",
    images: ["/images/og-enterprise.png"],
  },
  alternates: {
    canonical: "https://gauge.ai/enterprise",
  },
};

const enterpriseProductSchema = generateProductSchema({
  name: "Gauge Enterprise AI Solutions",
  description:
    "Comprehensive AI platform for enterprise knowledge work automation, featuring agentic solutions, AI transformation tools, and scalable infrastructure.",
  image: "https://gauge.ai/images/enterprise-product.png",
  brand: "Gauge",
  url: "https://gauge.ai/enterprise",
});

function page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(enterpriseProductSchema),
                }}
            />
            <AgenticEnterpriseSolution />
            <ClientLogoGrid />
            <KnowledgeWorkAccelerator />
            <AITransformationGuide />
            <AIPlatformCTA />
            <UseCasesSection imagePaths={{
                agent: "/images/Enterprise/UseCase/ai_powered.webp",
                legal: "/images/Enterprise/UseCase/past-gent.webp",
                diligence: "/images/Enterprise/UseCase/copilot.webp",
            }} />
            <CustomerTestimonials/>
            <AgenticSolutionsChecklistCTA/>
            <ScaleValueDeliverer/>
            <ResourceSlider/>
            <FinalCTA/>
        </>
    )
}

export default page