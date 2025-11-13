// components/ProductOverviewSection.tsx
import Image from 'next/image';
import React from 'react';

// Define a type for the feature data
type Feature = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

// Data array for the three feature cards
const features: Feature[] = [
  {
    title: 'Agent Factory',
    description:
      'Use Donovan’s integration with SGP to build and customize AI agents with a no-code interface by accessing data sources, creating knowledge bases, leveraging state-of-the-art models, assigning agent instructions, and connecting agents to existing systems and tools.',
    imageSrc:
      '/images/Donovan/donovan1.webp',
    imageAlt: 'Agent Factory illustration',
  },
  {
    title: 'Test & Evaluate',
    description:
      'Compare model responses and performance metrics from leading models to determine which model is best suited for your mission and workflow - backed by rigorous testing frameworks that prioritize reliability, security, and alignment with DoD AI readiness goals.',
    imageSrc:
      '/images/Donovan/donovan2.webp',
    imageAlt: 'Test and Evaluate illustration',
  },
  {
    title: 'Agent Arsenal',
    description:
      'Discover and operationalize AI agents and applications designed to force-multiply your organization - aligned with DoD AI ethics principles and engineered for accountability, speed, and Gauge.',
    imageSrc:
      '/images/Donovan/donavon3.webp',
    imageAlt: 'Agent Arsenal illustration',
  },
];

/**
 * Renders the Product Overview/Features section component.
 */
const ProductOverviewSection: React.FC = () => {
  return (
    <section className="py-8 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Header Section */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-gray-400">
            <span>Product Overview</span>
          </div>
          <h3 className="leading-snug lg:leading-[1.25] text-3xl md:text-5xl lg:text-5xl [text-wrap:balance]">
            Customize, Evaluate, and Deploy AI Agents
          </h3>
          <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl [text-wrap:balance] font-normal text-gray-300">
            Deploy mission-tailored AI agents from concept to combat in record time with Donovan. Put advanced AI capabilities in the hands of warfighters when and where they need it most.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid relative items-start grid-cols-1 md:grid-cols-2 gap-14 md:gap-6 lg:grid-cols-3 xl:gap-x-10 xl:gap-y-14">
          
          {/* Blurred Background Image */}
          {/* Note: In a real Next.js app, this static image should be located in the 'public' folder */}
          <Image
            alt="Features section blurred background"
            loading="lazy"
            fill // Use fill and object-cover/contain when size is relative
            // The following classes are responsible for its position and blur effect
            className="absolute h-full w-full object-cover top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none select-none opacity-50 max-w-[1900px] lg:h-[150%] xl:object-contain"
            // Use your actual path for the background image
            src="/static/images/2023/features-section-bg.png" 
            sizes="(max-width: 1023px) 100vw, 1612px"
            style={{
              // Adjust top to match the original design's starting point
              top: '40%', 
              left: '50%',
              transform: 'translate(-50%, -50%)',
              maxHeight: 'unset', // Override object-cover for specific height needs
            }}
          />

          {/* Map through the features data to render the cards */}
          {features.map((feature) => (
            <div key={feature.title} className="relative z-10">
              
              {/* Feature Image */}
              <div className="aspect-[4/3] border-1 rounded-lg overflow-hidden relative">
                <Image
                  alt={feature.imageAlt}
                  loading="lazy"
                  width={480} // Set an intrinsic width/height for optimization
                  height={360}
                  src={feature.imageSrc}
                  className="object-cover w-full h-full"
                />
              </div>
              
              {/* Feature Title */}
              <p className="relative mt-8 text-2xl lg:mt-12 text-white">
                {feature.title}
              </p>
              
              {/* Feature Description */}
              <p className="relative mt-3 text-gray-300 text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductOverviewSection;