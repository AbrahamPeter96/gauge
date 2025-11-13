"use client";

import React from 'react';
import Image from 'next/image';

/**
 * Renders the final Call-to-Action and Trust section.
 * Features security certifications, a main heading, and action buttons.
 */
const FinalCTATrustSection: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 md:py-24 text-center px-4">
      
      {/* Top Section: Security and Compliance */}
      <div className="max-w-4xl mx-auto mb-20 md:mb-32">
        <p className="text-xs tracking-widest uppercase text-gray-500 mb-4">
          SECURE
        </p>
        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          OUR CLOUD PLATFORM’S INFRASTRUCTURE AND OPERATIONS ARE CERTIFIED <br/> COMPLIANT WITH THE FOLLOWING INDUSTRY BEST PRACTICE STANDARDS AND FRAMEWORKS
        </p>
        
        {/* Certification Logos */}
        <div className="flex justify-center items-center space-x-8 md:space-x-12">
          {/* Use filter invert to make logos white */}
          <Image 
            src="/images/FinalCTA/FR.svg" 
            alt="FR Certification" 
            width={80} 
            height={80} 
            className="filter invert brightness-200"
          />
          <Image 
            src="/images/FinalCTA/ISO.svg" 
            alt="ISO Certification" 
            width={80} 
            height={80} 
            className="filter invert brightness-200"
          />
          <Image 
            src="/images/FinalCTA/AICPA.svg" 
            alt="AICPA SOC Certification" 
            width={80} 
            height={80} 
            className="filter invert brightness-200"
          />
        </div>
      </div>

      {/* Middle Section: Main Heading */}
      <div className="max-w-4xl mx-auto mb-16 md:mb-20">
        <h1 className="text-4xl md:text-8xl leading-tight">
          The future of your <br className="hidden md:block"/> industry <span className="text-white/80">starts here</span>
        </h1>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a href='/demo' className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
          Book a Demo →
        </a>
        <button className=" text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
          Build AI →
        </button>
      </div>

    </section>
  );
};

export default FinalCTATrustSection;
