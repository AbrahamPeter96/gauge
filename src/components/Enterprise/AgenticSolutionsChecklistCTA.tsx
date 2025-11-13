// components/AgenticSolutionsChecklistCTA.jsx

import React from 'react';
// If using Next.js Image component for performance:
// import Image from 'next/image'; 

const AgenticSolutionsChecklistCTA = ({
  bookImagePath = '/images/Enterprise/UseCase/books.webp', // Fixed typo
}) => {
  return (
    <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
      <div 
        className="w-full max-w-7xl p-8 md:p-12 rounded-2xl flex flex-col lg:flex-row items-center justify-between space-y-12 lg:space-y-0 lg:space-x-16"
        style={{ 
          background: '#1a1a1a',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)'
        }}
      >
        {/* Left Side */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-8 leading-tight">
            See What it Takes to Build Successful Agentic Solutions with Our 5-Step Checklist.
          </h2>
          
          <ul className="space-y-4 mb-8">
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
              <p className="text-lg text-gray-300">
                Understand what it takes to implement successful **Agentic solutions**
              </p>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
              <p className="text-lg text-gray-300">
                Optimize your agents to operate in your environments and collaborate with your employees
              </p>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
              <p className="text-lg text-gray-300">
                Gain insights from our experience working with the world's leading enterprises
              </p>
            </li>
          </ul>

          <a 
            href="#" 
            className="inline-flex items-center text-indigo-400 hover:text-indigo-300 transition-colors duration-200 text-lg font-semibold"
          >
            Download GenAI Checklist →
          </a>
        </div>

        {/* Right Side - Image */}
        <div className="flex-shrink-0 w-full lg:w-[600px] flex justify-center lg:justify-end">
          <img 
            src={bookImagePath} 
            alt="5-Step Checklist Books" 
            className="w-full max-w-sm lg:max-w-none h-auto object-contain" 
          />
        </div>
      </div>
    </section>
  );
};

export default AgenticSolutionsChecklistCTA;
