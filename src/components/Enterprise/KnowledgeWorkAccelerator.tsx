// components/KnowledgeWorkAccelerator.jsx

import React from 'react';

const KnowledgeWorkAccelerator = () => {
  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-4">
          Accelerate Knowledge Work
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
          Our adaptive learning agents can continuously improve the more employees interact with them.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left Visual/Mockup Area */}
        <div className="flex justify-center lg:justify-end">
          {/* Mockup Container (Mimicking the glowing, rounded frame) */}
          <div className="w-full max-w-md p-0.5 rounded-2xl" 
               style={{ 
                 background: 'linear-gradient(135deg, #a78bfa, #6366f1, #3b82f6)', 
                 boxShadow: '0 0 40px rgba(100, 100, 255, 0.5)' 
               }}
          >
            {/* Inner Mockup Content */}
            <div className="bg-gray-900 rounded-[calc(1.5rem-2px)] p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-6">
                Evaluating Docs and Updating Records
              </h3>
              
              {/* Progress Bar */}
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-1">In-Progress</p>
                <div className="h-2 w-full bg-gray-700 rounded-full">
                  <div className="h-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: '80%' }}></div>
                </div>
                <p className="text-right text-sm text-gray-400 mt-1">80%</p>
              </div>

              {/* Research Steps/List */}
              <p className="text-sm text-gray-400 mb-3">Research Steps</p>
              
              {/* Step Item - Complete */}
              <div className="flex items-center space-x-3 py-2">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300">Analyzing Report PDF</p>
              </div>

              {/* Step Item - Complete */}
              <div className="flex items-center space-x-3 py-2">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300">Identifying missing information</p>
              </div>

              {/* Step Item - In Progress / Active */}
              <div className="py-2">
                <div className="flex items-center space-x-3 mb-1">
                    <span className="text-purple-400 animate-pulse">↻</span>
                    <p className="font-semibold text-white">Updating Records</p>
                </div>
                {/* Sub-steps */}
                <div className="ml-6 space-y-1">
                    <div className="flex items-center space-x-3 py-1 bg-gray-800 rounded-lg px-3">
                        <span className="text-sm text-purple-400">⊙</span>
                        <p className="text-sm text-gray-200">Adding Missing data</p>
                    </div>
                    <div className="flex items-center space-x-3 py-1">
                        <span className="text-sm text-gray-500">○</span>
                        <p className="text-sm text-gray-400">Updating Records in ERP</p>
                    </div>
                </div>
              </div>

              <p className="text-gray-400 mt-8 pt-4 border-t border-gray-700 text-sm">
                Providing summary of actions
              </p>
            </div>
          </div>
        </div>

        {/* Right Content Area (Features and Benefits) */}
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl sm:text-4xl mb-8 mt-8 lg:mt-0">
            Augment Knowledge Work
          </h3>
          
          <ul className="space-y-6">
            <li className="flex items-start space-x-3">
              <span className="text-indigo-400 flex-shrink-0 mt-1">✓</span>
              <p className="text-lg text-gray-300">
                Amplify employee productivity by automating and augmenting time-consuming tasks like legal document review, financial due diligence, invoice processing, claims management, supply chain logistics coordination, and more.
              </p>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-indigo-400 flex-shrink-0 mt-1">✓</span>
              <p className="text-lg text-gray-300">
                Convert your employee knowledge into training datafor your agents that can continuously improve over time.
              </p>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-indigo-400 flex-shrink-0 mt-1">✓</span>
              <p className="text-lg text-gray-300">
                **Make decisions with agents** that can reason across all your enterprise data.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeWorkAccelerator;