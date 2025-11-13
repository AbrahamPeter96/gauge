"use client";

import React from "react";

const ResearchSection = () => {
  return (
    <section className="relative text-white pt-5">
      <div className="container mx-65 px-4 lg:flex lg:items-center lg:justify-between lg:gap-12">
        {/* Left Side: Text */}
        <div className="flex flex-col items-center sm:items-start lg:w-1/2">
          <h1 className="font-aeonik text-4.5xl lg:text-5xl w-full [text-wrap:balance] mb-4">
            Guage AI Research
          </h1>
          <h2 className="text-lg text-center text-gray-300 lg:text-left lg:text-xl leading-relaxed sm:pr-8 xl:pr-20">
            Gauge AI’s mission is to accelerate the development of AI applications.
            By advancing research, we aim to create AI systems capable of solving complex, human-level problems.
          </h2>
        </div>

        {/* Right Side: Image */}
        <div className="relative mt-8 lg:mt-0 lg:w-1/2 rounded-3xl overflow-hidden h-80 sm:h-96 md:h-[500px] lg:h-[550px] xl:h-[600px]">
          <img
            src="https://site-assets.plasmic.app/7553bd42d0a8bff5c0297bf7cb34456e.jpg"
            alt="Gauge AI Research"
            className="absolute h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
