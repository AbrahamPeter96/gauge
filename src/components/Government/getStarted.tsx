// src/app/Components/Government/CallToActionSection.tsx
import React from 'react';
import Link from 'next/link'; // Assuming internal links for buttons
import { ArrowRight } from 'lucide-react'; // For the 'Build AI' button arrow

const CallToActionSection: React.FC = () => {
  return (
    <div className="bg-black text-white pb-50 flex flex-col items-center justify-center text-center">
      <h2 className="text-5xl md:text-7xl font-medium mb-8 leading-tight">
        Get started<br />today!
      </h2>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Book a Demo Button */}
        <Link 
          href="/demo" // Adjust this link to your demo booking page
          className="px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-md hover:bg-gray-200 transition-colors duration-300"
        >
          Book a Demo
        </Link>
        
        {/* Build AI Button */}
        <Link 
          href="/solutions" // Adjust this link to your AI solutions or build page
          className="px-8 py-3 border border-gray-600 text-white font-semibold rounded-lg shadow-md flex items-center justify-center hover:bg-gray-800 transition-colors duration-300"
        >
          Build AI 
          <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default CallToActionSection;