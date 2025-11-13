// components/ClientLogoGrid.jsx

import React from 'react';

const clientLogos = [
  // Top Row
  { name: 'Mayo Clinic', src: '/images/Enterprise/mayo-clinic.png' }, // Replace with actual paths
  { name: 'Cisco', src: '/images/Enterprise/cisco.png' },
  { name: 'TIME', src: '/images/Enterprise/time.png' },
  { name: 'C&L Piper', src: '/images/Enterprise/dlapiper.webp' },
  
  // Bottom Row
  { name: 'Global Atlantic', src: '/images/Enterprise/gafg.webp' },
  { name: 'Howard Hughes', src: '/images/Enterprise/howard-hughes.png' },
  { name: 'Cengage', src: '/images/Enterprise/cengage.png' },
  { name: 'SHORE Capital Partners', src: '/images/Enterprise/shore.svg' },
];

const ClientLogoGrid = () => {
  return (
    <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Text and Link */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-lg md:text-xl text-gray-400">
            Trusted by the world's most ambitious enterprises. {' '}
            <a 
              href="#" 
              className="text-white border-b border-gray-400 hover:border-white transition duration-200"
            >
              Meet our customers →
            </a>
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {clientLogos.map((logo, index) => (
            <div 
              key={index} 
              className="flex justify-center items-center h-16 md:h-20 opacity-90 hover:opacity-100 transition duration-300"
            >
              {/* NOTE: You will need to replace the <img> tag with the 
                Next.js <Image /> component for optimal performance, 
                and use the correct paths for your SVG logo files.
              */}
              <img 
                src={logo.src} 
                alt={`${logo.name} Logo`} 
                className="max-h-25 max-w-25"
                // Apply Tailwind classes to style the logos to look white/light
                style={{ filter: 'brightness(0) invert(1)' }} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogoGrid;