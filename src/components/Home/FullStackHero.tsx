import React from 'react';

// This component recreates the centered hero section shown in the image:
// "AI FOR THE ENTERPRISE" -> "Full-Stack AI Solutions" -> description -> button
const FullStackHero = () => {
  return (
    // Outer container for black background and centering the content
    <div className="bg-black text-white min-h-[50vh] flex items-center justify-center py-10 px-4">
      
      {/* Centered Content Block */}
      <div className="max-w-4xl text-center">
        
        {/* Subtitle / Label */}
        <p className="text-xs tracking-widest uppercase text-gray-400 font-medium mb-4">
          AI FOR THE ENTERPRISE
        </p>

        {/* Main Title */}
        {/* Using a subtle white-to-gray gradient for a premium look */}
        <h1 
          className="text-4xl sm:text-6xl lg:text-7xl font-700 leading-tight mb-6"
          style={{
            background: 'linear-gradient(90deg, #F0F0F0 0%, #FFFFFF 50%, #F0F0F0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent', 
          }}
        >
          Full-Stack AI Solutions
        </h1>

        {/* Description */}
        <p className="text-base sm:text-2xl text-gray-300 max-w-5xl mx-auto mb-10">
          Outcomes delivered with world-class data, models, agents, and deployment.
        </p>

        {/* Action Button */}
        <a
          href="/demo"
          className="bg-white text-black py-3 px-8 rounded-lg text-lg font-semibold transition duration-300 hover:bg-gray-200 shadow-xl"
        >
          Book a Demo &rarr;
        </a>
      </div>
    </div>
  );
};

export default FullStackHero;
