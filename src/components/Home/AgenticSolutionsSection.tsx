// components/AgenticSolutionsSection.tsx
import React from "react";

interface SolutionCard {
  title: string;
  subtitle: string;
  description: string;
  sectorClass: "public" | "enterprise";
}

const solutions: SolutionCard[] = [
  {
    title: "PUBLIC SECTOR",
    subtitle: "Agentic Solutions for Defense and Intelligence",
    description: "Orchestrate agent workflows for decision advantage.",
    sectorClass: "public",
  },
  {
    title: "ENTERPRISE",
    subtitle: "Agentic Solutions for Enterprise AI Transformation",
    description: "Deeply personalize products and automate knowledge work.",
    sectorClass: "enterprise",
  },
];

interface Partner {
  name: string;
  altText: string;
}

const aiPartners: Partner[] = [
  { name: "Adept", altText: "Adept AI Logo" },
  { name: "Meta", altText: "Meta AI Logo" },
  { name: "Cohere", altText: "Cohere AI Logo" },
  { name: "Anthropic", altText: "Anthropic AI Logo" },
];

const AgenticSolutionsSection: React.FC = () => {
  const images = [
    "/images/AgenticSolution/donovan.webp",
    "/images/AgenticSolution/gen-ai_002.webp",
  ];

  const ScreenshotPlaceholder: React.FC<{ src: string }> = ({ src }) => (
    <div className="absolute inset-x-0 bottom-0 pt-16 h-2/3 md:h-3/4 pl-6 md:pl-16 overflow-hidden">
      <div className="w-full h-full bg-black rounded-tl-xl overflow-hidden flex items-start justify-start">
        <img
          src={src}
          alt="UI Preview"
          className="w-full h-full object-cover object-left-top"
        />
      </div>
    </div>
  );

  return (
    <section className="bg-black text-white min-h-screen pt-16 pb-12 md:pt-24 md:pb-20">
      {/* Header */}
      <header className="text-center mb-12 md:mb-24 px-4">
        <p className="text-xs md:text-sm tracking-widest uppercase text-gray-500 mb-2">
          APPLY AI
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold mb-6">
          Agentic Solutions
        </h1>
        <p className="text-sm sm:text-base md:text-xl text-gray-400 max-w-3xl mx-auto">
          Transform your data and expertise into{" "}
          <strong>agentic solutions</strong> that continuously improve with
          human interaction.
        </p>
      </header>

      {/* Solution Cards */}
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-8 md:gap-12 px-4 sm:px-8 md:px-24">
        {solutions.map((card, index) => (
          <div
            key={index}
            className="relative w-full md:w-[45%] bg-stone-300 text-black rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 min-h-[400px] sm:min-h-[500px] md:min-h-[600px] overflow-hidden"
          >
            <p className="text-xs sm:text-sm tracking-widest uppercase text-black mb-2">
              {card.title}
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl mb-4 font-semibold">
              {card.subtitle}
            </h2>
            <p className="text-sm sm:text-base text-black mb-8">
              {card.description}
            </p>

            <ScreenshotPlaceholder src={images[index]} />
          </div>
        ))}
      </div>

    
    </section>
  );
};

export default AgenticSolutionsSection;
