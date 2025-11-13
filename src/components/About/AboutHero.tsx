// components/AboutHero.tsx
import React from "react";

const AboutHero = () => {
  return (
    <div className="bg-black text-white pb-8 mt-[-100px] md:mt-[-100px] mt-[-80px]">
      {/* Title & Mission Statement Section */}
      <div className="max-w-4xl mx-auto text-center px-4 md:px-6">
        {/* The 'About Us' graphic title is complex and would be a background image/SVG in production. */}
        <div className="relative mt-16 md:mt-20 w-full h-[40vh] md:h-[60vh] lg:h-[70vh] overflow-hidden rounded-lg md:rounded-xl">
          <video
            preload="auto"
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source
              src="https://pub-9ba39fa3c4764cd0bb3a9579562941d6.r2.dev/About-Us%2F4k%2FAboutUs-4k-webm.webm"
              type="video/webm"
            />
            <source
              src="https://pub-9ba39fa3c4764cd0bb3a9579562941d6.r2.dev/About-Us%2F4k%2FAboutUs-4k-mp4.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>

          <img
            src="/images/About/about.webp"
            alt="Golden Gate Bridge at sunset"
            className="w-full h-full object-cover opacity-0"
          />
        </div>

        <div className="relative inline-block mb-6 md:mb-8"></div>

        <p className="text-2xl md:text-4xl lg:text-5xl font-light leading-snug mb-8 md:mb-12 lg:mb-16 px-2">
          Our mission is to power reliable AI systems for the world's most
          important decisions.
        </p>
        <p className="text-gray-400 text-base md:text-xl lg:text-2xl max-w-2xl mx-auto px-2">
          Gauge delivers the data, infrastructure, and expertise required to
          accelerate the deployment of cutting-edge AI. We partner with the
          world's most ambitious AI companies and government agencies.
        </p>
      </div>

      {/* Hero Image Section (Golden Gate Bridge) */}
      <div className="mt-12 md:mt-16 lg:mt-20 px-4 md:px-8 lg:px-20">
        <img
          src="/images/About/about us.avif" // Placeholder for the Golden Gate Bridge image
          alt="Golden Gate Bridge at sunset"
          className="w-full h-auto object-cover rounded-lg md:rounded-xl"
        />
      </div>
    </div>
  );
};

export default AboutHero;
