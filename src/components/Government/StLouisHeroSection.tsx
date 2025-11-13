import React from 'react';
import contentData from '../../data/government/stLouisHero.json'; // Adjust path as needed

// --- Type Definitions for Data ---
interface StLouisHeroContent {
  title: string;
  description: string;
  buttonText: string;
  imageAlt: string;
  imageSrc: string;
}

// Type assertion for the imported data
const data: StLouisHeroContent = contentData.stLouisHero as StLouisHeroContent;

// --- Component ---
const StLouisHeroSection: React.FC = () => {
  const { title, description, buttonText, imageAlt, imageSrc } = data;

  return (
    // The main container remains black background
    <div className="bg-black text-white py-10 md:py-32 lg:py-10">
      <div className="container mx-auto px-6 py-10 max-w-7xl">
        
        {/* Two-Column Grid Layout with 3/5 and 2/5 width split */}
        {/* On smaller screens (lg: below), it will stack in a single column */}
        <div className="grid grid-cols-1  lg:grid-cols-5 gap-0 items-center">
          
          {/* Left Column - Text Content (takes 3/5 width on large screens) */}
          {/* Added padding and background to give it its own "section" feel */}
          <div className="lg:col-span-3 p-10 lg:p-8 bg-stone-900 rounded-lg lg:rounded-r-none space-y-8 h-full flex flex-col justify-center">
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight max-w-xl">
              {title}
            </h1>
            
            {/* Description */}
            <p className="text-xl text-gray-400 max-w-lg">
              {description}
            </p>
            
            {/* Button */}
            <button className="text-white hover:text-gray-300 transition-colors flex items-center gap-2 pt-4 self-start">
              {buttonText}
            </button>
          </div>

          {/* Right Column - Image/Graphic (takes 2/5 width on large screens) */}
          {/* Added padding and background to give it its own "section" feel */}
          <div className="lg:col-span-2 p-0 lg:p-0 bg-stone-900 rounded-lg lg:rounded-l-none h-full flex items-center justify-center">
            <img 
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-auto max-w-xs md:max-w-sm lg:max-w-full opacity-60" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StLouisHeroSection;