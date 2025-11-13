import React from 'react';
import { Database } from 'lucide-react';
// Assuming the JSON file is in the same directory or accessible path
import contentData from '../../data/government/computerVision.json';

// --- Type Definitions for Data (Best Practice in TSX) ---

interface Feature {
  title: string;
  description: string;
}

interface ComputerVisionContent {
  title: string;
  features: Feature[];
}

// Type assertion to treat the imported JSON as the defined structure
const data: ComputerVisionContent = contentData.computerVision as ComputerVisionContent;

// --- Component ---

const ComputerVisionSection: React.FC = () => {
  const { title, features } = data;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side - Title and Features */}
          <div className="space-y-8">
            {/* Title from JSON */}
            <h1 className="text-5xl font-bold mb-8">{title}</h1>

            <div className="space-y-6">
              {/* Features mapped from JSON */}
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <div className="text-green-400 mt-1 flex-shrink-0">
                    {/* SVG Checkmark Icon */}
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    {/* Feature Title from JSON */}
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    {/* Feature Description from JSON */}
                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="text-white hover:text-gray-300 transition-colors flex items-center gap-2 mt-8">
              Learn more →
            </button>
          </div>
          
          {/* Right Side - Data Engine Dashboard Image */}
          <div className="relative">
            <div className="rounded-lg overflow-hidden shadow-2xl border border-gray-800">
              <img
                src="/government/computer-vision/image.png"
                alt="Data Engine Dashboard showing datasets"
                className="w-full h-auto"
              />
            </div>

            {/* Optional: Add a subtle glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur-xl opacity-20 -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComputerVisionSection;