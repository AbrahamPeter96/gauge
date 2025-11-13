"use client";

import React from "react";
import Image from "next/image";

// --- 1. Sub-Component: UseCaseCard ---
interface UseCaseCardProps {
    title: string;
    description: string;
    imagePath: string;
    altText: string;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({
    title,
    description,
    imagePath,
    altText,
}) => {
    return (
        <div className="flex flex-col">
            {/* Fixed-size Image Container */}
            <div
                className="mb-6 rounded-xl overflow-hidden w-full h-64 shadow-xl bg-gray-800 flex-shrink-0"
                style={{
                    boxShadow:
                        "0 0 0 1px rgba(255, 255, 255, 0.05), 0 10px 20px rgba(0, 0, 0, 0.5)",
                }}
            >
                <Image
                    src={imagePath}
                    alt={altText}
                    width={400} // Used for Next.js optimization
                    height={256} // Maintain same aspect ratio
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Text Content */}
            <div className="text-left flex flex-col">
                <h3 className="text-2xl font-semibold mb-3">{title}</h3>
                <p className="text-gray-300 mb-4 flex-grow">{description}</p>
            </div>

            {/* Learn More Link */}
            <a
                href="#"
                className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200 text-base font-semibold w-fit"
            >
                Learn More →
            </a>
        </div>
    );
};

// --- 2. MAIN COMPONENT: UseCasesSection ---
interface ImagePaths {
    agent?: string;
    legal?: string;
    diligence?: string;
}

interface UseCasesSectionProps {
    imagePaths?: ImagePaths;
}

const UseCasesSection: React.FC<UseCasesSectionProps> = ({ imagePaths }) => {
    const cases = [
        {
            title: "AI Customer Service Agent",
            description:
                "Agents automate complex customer service interactions with omnichannel support.",
            imagePath: imagePaths?.agent || "/mockups/ai-agent.jpg",
            altText: "AI Customer Service Agent Mockup",
        },
        {
            title: "Agentic Legal Document Review",
            description:
                "Streamline your legal document review process with advanced reasoning agents.",
            imagePath: imagePaths?.legal || "/mockups/legal-review.jpg",
            altText: "Agentic Legal Document Review Mockup",
        },
        {
            title: "Investment Due Diligence",
            description:
                "Accelerate due diligence for equity investments, M&A, and VC investment.",
            imagePath: imagePaths?.diligence || "/mockups/due-diligence.jpg",
            altText: "Investment Due Diligence Mockup",
        },
    ];

    return (
        <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
                {/* Header */}
                <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-8">
                    Use Cases
                </h2>

                {/* CTA Button */}
                <a
                    href="#"
                    className="inline-block px-6 py-2 mb-16 text-base font-semibold text-black bg-white border rounded-xl hover:bg-gray-800 transition duration-300 ease-in-out"
                >
                    View all applications →
                </a>

                {/* Use Case Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                    {cases.map((useCase, index) => (
                        <UseCaseCard
                            key={index}
                            title={useCase.title}
                            description={useCase.description}
                            imagePath={useCase.imagePath}
                            altText={useCase.altText}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCasesSection;
