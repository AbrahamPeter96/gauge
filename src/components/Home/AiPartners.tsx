// components/AiPartners.tsx
import React from 'react';
// import Image, { StaticImageData } from 'next/image'; // Assuming you might use actual image logos
// import meta from '../../../public/images/Home/meta.webp'
// import anthropic from '../../../public/images/Home/anthropic.webp'
// import cohere from '../../../public/images/Home/cohere.webp'
// import adept from '../../../public/images/Home/adept.webp'
// Define the type for each partner
interface Partner {
  name: string;
  logoSrc?: string; // Optional: if you have actual image paths
  altText: string;
  image:string
}

// Data for our generative AI partners
const aiPartners: Partner[] = [
  {
    name: 'Adept',
    // logoSrc: '/logos/adept-logo.svg', // Example: uncomment if you have a logo
    altText: 'Adept AI Logo',
    image:'/images/Home/meta.webp'

  },
  {
    name: 'Meta',
    // logoSrc: '/logos/meta-logo.svg', // Example: uncomment if you have a logo
    altText: 'Meta AI Logo',
    image:'/images/Home/meta.webp'
  },
  {
    name: 'Cohere',
    // logoSrc: '/logos/cohere-logo.svg', // Example: uncomment if you have a logo
    altText: 'Cohere AI Logo',
    image:'/images/Home/cohere.webp'
  },
  {
    name: 'Anthropic',
    // logoSrc: '/logos/anthropic-logo.svg', // Example: uncomment if you have a logo
    altText: 'Anthropic AI Logo',
    image:'/images/Home/anthropic.webp'
  },
];

/**
 * Renders a component displaying Generative AI Providers.
 * Uses Tailwind CSS for styling and TypeScript for typing.
 *
 * @returns {React.FC} The AiPartners component.
 */
const AiPartners: React.FC = () => {
  return (
    <section className="bg-black py-16 md:py-24 flex flex-col items-center justify-center min-h-[400px]">
      
      {/* Title */}
      <h2 className="text-white text-xs md:text-base tracking-wide uppercase mb-12 md:mb-16 text-center px-4">
        GENERATIVE AI PROVIDERS WE PARTNER WITH:
      </h2>

      {/* Partners Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 max-w-5xl w-full">
        {aiPartners.map((partner) => (
          <div 
            key={partner.name} 
            className="bg-[#121212] flex items-center justify-center p-6 md:p-8 h-20 md:h-26 rounded-lg shadow-lg"
          >
            {partner.image ? (
              // If you have actual logo images, use Next.js Image component
              <img
                src={partner.image} 
                alt={partner.altText} 
                width={120} // Adjust as needed
                height={40} // Adjust as needed
                className="object-contain max-h-full max-w-full"
              />
            ) : (
              // Otherwise, display the name as text (matching the original image)
              <span className="text-white text-lg md:text-xl font-mono tracking-wide">
                {partner.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default AiPartners;