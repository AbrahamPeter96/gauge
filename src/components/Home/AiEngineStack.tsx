'use client'
import React, { useState } from 'react';


interface Feature {
  title: string;
  description: string;
  accentClass: string;
  image: string;
}

const features: Feature[] = [
  {
    title: 'Fine-Tuning and RLHF',
    description: 'Adapt best-in-class foundation models to your business and your specific data to build sustainable, successful AI programs and data from your enterprise.',
    accentClass: 'border-l-indigo-400 text-white',
    image: '/images/Home/thirdlayer.webp', // Replace with: thirdlayer
  },
  {
    title: 'Foundation Models',
    description: 'Gauge partners or integrates with all of the leading AI models, from open-source to closed-source, including Google, Meta, Cohere, and more.',
    accentClass: 'border-l-gray-300 text-white',
    image: '/images/Home/secondlayer.webp', // Replace with: secondlayer
  },
  {
    title: 'Enterprise Data',
    description: 'Gauge\'s Data Engine enables you to integrate your enterprise data into the fold of these models, providing the base for long-term strategic differentiation.',
    accentClass: 'border-l-teal-400 text-white',
    image: '/images/Home/firstlayer.webp', // Replace with: firstlayer
  },
];

const AiEngineStack: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="flex justify-center items-center p-4 sm:p-6 lg:p-8 min-h-screen bg-black">
      {/* Main Component Container */}
      <div className="flex flex-col lg:flex-row max-w-7xl w-full rounded-xl shadow-2xl overflow-hidden gap-6 lg:gap-0">

        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-block border-b border-b-gray-700 last:border-b-0 cursor-pointer transition-transform duration-300 ease-out ${
                hoveredIndex === index ? 'scale-[1.02]' : 'scale-100'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setHoveredIndex(hoveredIndex === index ? null : index)}
            >
              <div className="py-4 sm:py-6 lg:py-8">
                <h3
                  className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 border-l-4 pl-3 sm:pl-4 transition-all duration-300 ease-out ${
                    feature.accentClass
                  } ${hoveredIndex === index ? 'brightness-150' : 'brightness-100'}`}
                >
                  {feature.title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed pl-3 sm:pl-4 transition-colors duration-300 ease-out ${
                  hoveredIndex === index ? 'text-white' : 'text-gray-400'
                }`}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Video/Image Display */}
        <div className="w-full lg:w-1/2 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[630px] relative z-10 rounded-xl overflow-hidden shadow-2xl flex justify-center items-center ">
          {/* Default Video - Shows when no hover */}
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ease-out ${
            hoveredIndex === null ? 'opacity-100' : 'opacity-0'
          }`}>
            <video
              src="/videos/graphic.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain sm:object-cover"
            />
          </div>

          {/* Feature Images - Show on hover */}
          {features.map((feature, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ zIndex: features.length - index }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="object-contain sm:object-cover"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AiEngineStack;

