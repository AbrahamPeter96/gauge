'use client';
import React from 'react';

// Sample data for the resource cards
const resources = [
  { 
    type: "Case Study", 
    title: "TIME and Gauge Revolutionize Media Publishing with Generative AI", 
    imagePath: "/images/Enterprise/ResourcesSlider/time-Scale.webp", // Placeholder
  },
  { 
    type: "Blog", 
    title: "AWS + Gauge Partner to Bring Generative AI to Enterprises", 
    imagePath: "/images/Enterprise/ResourcesSlider/Scale-aws.webp", // Placeholder
  },
  { 
    type: "Webinar", 
    title: "Fine-Tuning OpenAI's GPT-3.5 to Unlock Enterprise Use Cases", 
    imagePath: "/images/Enterprise/ResourcesSlider/fine-tuning.webp", // Placeholder
  },
  { 
    type: "Blog", 
    title: "We Fine-Tuned GPT-4 to Beat the Industry Standard for Text2SQL", 
    imagePath: "/images/Enterprise/ResourcesSlider/settings.webp", // Placeholder
  },
  { 
    type: "Webinar", 
    title: "Blueprint to AI for Enterprise", 
    imagePath: "/images/Enterprise/ResourcesSlider/blue-print.webp", // Placeholder
  },
  { 
    type: "Blog", 
    title: "Meta and Gauge Partner to Drive Enterprise Adoption of Llama 3.1 405B", 
    imagePath: "/images/Enterprise/ResourcesSlider/Scale-meta.webp", // Placeholder
  },
];

// --- 1. Card Component ---
interface CardProps {
  type: string;
  title: string;
  imagePath: string;
}

const ResourceCard: React.FC<CardProps> = ({ type, title, imagePath }) => (
  // Force card width (e.g., 300px on small screens, 360px on medium/large)
  <div className="flex-none w-[90vw] sm:w-[320px] md:w-[360px] lg:w-[400px] snap-center">
    
    {/* Card Content Wrapper */}
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl h-full flex flex-col transition duration-300 hover:shadow-indigo-500/30">
      
      {/* Image/Visual Area */}
      <div className="relative h-48 bg-gray-800 flex items-center justify-center">
        {/* Placeholder image. Replace with actual images */}
        <img src={imagePath} alt={title} className="w-full h-full object-cover"/>
      </div>

      {/* Text Content */}
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-sm uppercase tracking-wider text-purple-400 mb-2">{type}</p>
        <h3 className="text-xl text-white mb-4 flex-grow">{title}</h3>
        <a href="#" className="text-white hover:text-indigo-300 transition">
          Read More →
        </a>
      </div>
    </div>
  </div>
);

// --- 2. Slider Component ---
const ResourceSlider: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Resources</p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-4">
          Case Studies & Resources
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Learn more about our customers, partners, and how we build agentic solutions for leading enterprises.
        </p>
      </div>

      {/* The Scrollable Area */}
      {/* 1. overflow-x-auto enables horizontal scrolling.
        2. whitespace-nowrap prevents items from wrapping.
        3. scroll-smooth provides a clean scrolling animation.
        4. snap-x & snap-mandatory ensures cards stop cleanly (optional but improves UX).
        5. Custom padding classes (pl-4, md:pl-16, etc.) create the partial visibility on the sides.
      */}
      <div 
        className="flex overflow-x-auto space-x-8 pb-4 scrollbar-hide snap-x snap-mandatory 
                   pl-4 sm:pl-8 md:pl-16 lg:pl-32 
                   pr-4 sm:pr-8 md:pr-16 lg:pr-32"
        style={{ 
          // Custom CSS to hide scrollbar while allowing scrolling
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // IE and Edge
        }}
      >
        {resources.map((resource, index) => (
          <ResourceCard 
            key={index} 
            type={resource.type} 
            title={resource.title} 
            imagePath={resource.imagePath} 
          />
        ))}
      </div>
    </section>
  );
};

export default ResourceSlider;
