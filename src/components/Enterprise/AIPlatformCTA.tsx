// components/GenerativeAIPlatformCTA.jsx
import Image from "next/image";
import React from 'react';
// If using Next.js Image component for performance:
// import Image from 'next/image'; 

const AIPlatformCTA = ({
  iconSrc = '/images/Enterprise/3-layers.webp', // Default placeholder icon path
}) => {
  return (
    <section className="bg-black text-white py-16 md:py-20 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
      <div 
        className="w-full max-w-6xl p-8 md:p-10 rounded-xl flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12"
        style={{ 
          background: '#1a1a1a', // Dark charcoal background for the card
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)' // Subtle shadow and border
        }}
      >
        {/* Left Side - Icon */}
        <div className="flex-shrink-0">
          {/* Placeholder for your custom stacked icon.
              Replace with Next.js <Image /> component for production, 
              or an actual SVG if you have it. */}
          <Image 
            src={iconSrc} 
            alt="Generative AI Icon" 
            width={250} 
            height={250} 
            className="w-48 h-48 md:w-32 md:h-32 object-contain" 
            priority 
          />
        
        </div>

        {/* Right Side - Text Content */}
        <div className="text-center md:text-left md:flex-grow">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl mb-3 leading-tight">
            Powered by Gauge <br /> Generative AI Platform
          </h3>
          <p className="text-base sm:text-lg text-gray-300 mb-6 max-w-md md:max-w-none">
            Build, evaluate, and control advanced AI agents and applications that continuously improve.
          </p>
          <a 
            href="#" 
            className="inline-flex items-center text-indigo-400 hover:text-indigo-300 transition-colors duration-200 text-base font-semibold"
          >
            Learn More <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AIPlatformCTA;