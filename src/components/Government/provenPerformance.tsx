import React from 'react';
// Import the data structure from the JSON file
import contentData from '../../data/government/provenPerformance.json';

// --- Type Definitions for Data ---

interface Feature {
  icon: string;
  title: string;
  details: string;
}

interface ProvenPerformanceContent {
  subheading: string;
  title: string;
  description: string;
  features: Feature[];
}

// Type assertion for the imported data
const data: ProvenPerformanceContent = contentData.provenPerformance as ProvenPerformanceContent;

// --- Component ---

const ProvenPerformanceSection: React.FC = () => {
  const { subheading, title, description, features } = data;

  return (
    <div className="bg-black text-white py-20 md:py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header/Title Area */}
        <div className="text-center mb-16">
          {/* Subheading */}
          <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
            {subheading}
          </p>
          {/* Main Title */}
          <h2 className="text-4xl md:text-6xl font-semibold max-w-4xl mx-auto mb-6">
            {title}
          </h2>
          {/* Description */}
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {features.map((feature, index) => (
            <div key={index} className="space-y-4 text-center">
              
              {/* Icon Container (The circular outline effect from the image) */}
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-gray-900 border border-gray-800 p-3 mb-6">
                {/* Note: In a real app, replace the placeholder SVG with an actual icon component or <img> tag */}
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>

              {/* Feature Title */}
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              
              {/* Feature Details */}
              <p className="text-gray-400 leading-relaxed">
                {feature.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProvenPerformanceSection;