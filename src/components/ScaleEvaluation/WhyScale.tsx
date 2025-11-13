'use client';
import React, { JSX } from 'react';

type FeatureCardProps = {
  title: string;
  description: string;
  isLarge: boolean;
  imageUrl?: string;
  imageStyle?: 'small' | 'large';
  iconSvg?: () => JSX.Element;
};

const SOLUTIONS = [
  {
    id: 1,
    title: "Proprietary Evaluation Sets",
    description: "High-quality evaluation sets across domains and capabilities ensure accurate model assessments without overfitting.",
    isLarge: false,
    iconSvg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Product Experience",
    description: "User-friendly interface for analyzing and reporting on model performance across domains, capabilities, and versioning.",
    isLarge: true,
    imageUrl: "/images/ScaleEvaluation/dashboard.webp",
  },
  {
    id: 3,
    title: "Targeted Evaluations",
    description: "Custom evaluation sets focus on specific model concerns, enabling precise improvements via new training data.",
    isLarge: false,
    iconSvg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a1 1 0 110-2 1 1 0 010 2zm1-2v2" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Rater Quality",
    description: "Expert human raters provide reliable evaluations, backed by transparent metrics and quality assurance mechanisms.",
    isLarge: false,
    iconSvg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.27a7 7 0 00-4.708-2.312A6.983 6.983 0 0012 3c-3.66 0-6.721 2.87-7.48 6.477A6.974 6.974 0 004 12c0 3.866 3.134 7 7 7h.001a7 7 0 006.287-4.156 6.994 6.994 0 001.332-4.148z" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Reporting Consistency",
    description: "Enables standardized model evaluations for true apples-to-apples comparisons across models.",
    isLarge: false,
    iconSvg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 7-7m-7 0s-5 6-11 5" />
      </svg>
    )
  },
];

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, isLarge, imageUrl, iconSvg: Icon }) => {
  const baseCardClasses = "border border-gray-800 rounded-2xl shadow-2xl transition duration-300 hover:border-indigo-600 hover:shadow-indigo-900/40 p-6";

  if (isLarge) {
    return (
      <div className={`${baseCardClasses} flex flex-col items-center text-center justify-between row-span-2`}>
        <h4 className="text-2xl text-white mb-4">{title}</h4>
        <p className="text-gray-400 text-base mb-6">{description}</p>
        {imageUrl && (
          <img
            alt={title}
            loading="lazy"
            src={imageUrl}
            className="w-full h-auto object-contain rounded-xl border border-gray-700 shadow-xl"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://placehold.co/600x600/111827/9ca3af?text=Application+Screenshot"; }}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`${baseCardClasses} flex flex-col items-center text-center`}>
      {Icon && <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-xl border border-gray-700"><Icon /></div>}
      <h4 className="text-xl text-white mb-2">{title}</h4>
      <p className="text-gray-400 text-base">{description}</p>
    </div>
  );
};

const WhyScale = () => {
  return (
    <section className=" py-16 sm:py-24 lg:py-32 text-white">
      <div className="container mx-auto px-4 max-w-7xl">

        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-12 md:mb-20">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase">Why Gauge</div>
          <h2 className="leading-snug text-2xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            Reliable and Robust Performance Management
          </h2>
          <p className="mt-4 lg:mt-6 leading-relaxed text-base lg:text-xl text-gray-400 max-w-2xl">
            Gauge Evaluation is designed to enable frontier model developers to understand, analyze, and iterate on their models by providing detailed breakdowns of LLMs across multiple facets of performance and safety.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 auto-rows-fr">

          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <FeatureCard {...SOLUTIONS[0]} />
            <FeatureCard {...SOLUTIONS[3]} />
          </div>

          {/* Center Column (Large) */}
          <div className="flex flex-col gap-8">
            <FeatureCard {...SOLUTIONS[1]} />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            <FeatureCard {...SOLUTIONS[2]} />
            <FeatureCard {...SOLUTIONS[4]} />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyScale;
