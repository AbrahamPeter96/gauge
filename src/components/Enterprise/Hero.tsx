// components/AgenticEnterpriseSolution.jsx

import React from 'react';

const AgenticEnterpriseSolution = () => {
  return (
    <section className="bg-black text-white py-16 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Content Area (Text and Button) */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
            Agentic Solutions for Enterprise
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-lg">
            Accelerate your AI transformation with **agentic solutions** that can learn from humans, powered by our breakthroughs with frontier labs.
          </p>
          <a
            href="#"
            className="w-fit px-8 py-3 text-base font-semibold text-black bg-white rounded-lg shadow-xl hover:bg-gray-200 transition duration-300 ease-in-out"
          >
            Book a Meeting →
          </a>
        </div>

        {/* Right Video/Visual Area (Placeholder) */}
        <div className="relative aspect-video lg:aspect-square flex items-center justify-center rounded-xl overflow-hidden shadow-2xl">
          {/* This is the placeholder for your video or complex visual.
            For a real implementation, you would replace this with:
            1. An <Image /> component (Next.js) for a static graphic.
            2. A <video> tag for an actual video file (e.g., MP4).
            3. An embedded component for a complex 3D visual or animation.
          */}
         <div className="p-8 flex justify-center items-center">
  <video
    src="/videos/agentic_hero_video.webm" // ✅ Replace with your actual video path
    autoPlay
    loop
    muted
    playsInline
    className="rounded-xl shadow-2xl w-full max-w-4xl h-auto"
  />
</div>
          
          {/* Optional: Add a subtle overlay for the 'Agentic' feel, mimicking the glow */}
          <div className="absolute inset-0 z-0 opacity-20" style={{ 
              background: 'radial-gradient(circle at 70% 30%, #a78bfa 0%, transparent 50%), radial-gradient(circle at 30% 70%, #6366f1 0%, transparent 50%)' 
            }}>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticEnterpriseSolution;