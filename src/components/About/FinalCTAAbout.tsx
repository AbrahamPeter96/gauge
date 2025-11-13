"use client";

import React from 'react';
import Image from 'next/image';

/**
 * Renders the final Call-to-Action and Trust section.
 * Features security certifications, a main heading, and action buttons.
 */
const FinalCTAAbout: React.FC = () => {
  return (
    <section className="bg-black text-white py-12 md:py-20 lg:py-24 text-center px-4">

      {/* Middle Section: Main Heading */}
      <div className="max-w-4xl mx-auto mb-12 md:mb-16 lg:mb-20">
        <h1 className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl leading-tight px-2">
          The future of your <br className="hidden md:block"/> industry <span className="text-white/80">starts here</span>
        </h1>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 px-4">
        <button className="bg-white text-black px-6 md:px-8 py-2.5 md:py-3 rounded-lg md:rounded-xl text-sm md:text-base font-semibold hover:bg-gray-200 transition-colors shadow-lg">
          Book a Demo →
        </button>
        <button className=" text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg md:rounded-xl text-sm md:text-base font-semibold hover:bg-gray-800 transition-colors">
          Build AI →
        </button>
      </div>

    </section>
  );
};

export default FinalCTAAbout;
