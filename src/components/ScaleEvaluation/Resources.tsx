// 'use client';

// import React, { useRef } from 'react';

// // --- 1. TypeScript Interface for Resource Data ---
// interface Resource {
//   link: string;
//   image: string; // Using a simple string path/URL for the image source
//   category: string;
//   title: string;
// }

// // --- 2. Resource Data ---
// const RESOURCES: Resource[] = [
//   {
//     link: "https://Scale.com/blog/leaderboard",
//     image: "/images/ScaleEvaluation/seal.webp",
//     category: "Blog",
//     title: "Scale's SEAL Research Lab Launches Expert-Evaluated LLM Leaderboards",
//   },
//   {
//     link: "https://Scale.com/blog/test-and-evaluation-white-paper",
//     image: "/images/ScaleEvaluation/test.webp",
//     category: "Blog",
//     title: "Test and Evaluation Blog",
//   },
//   {
//     link: "https://Scale.com/blog/measuring-mitigating-risk-wmdp",
//     image: "/images/ScaleEvaluation/wmdp.webp",
//     category: "Blog",
//     title: "Introducing WMDP: Measuring and Mitigating Catastrophic Risk Potential from LLMs",
//   },
//   {
//     link: "https://Scale.com/blog/custom-llms",
//     image: "/images/ScaleEvaluation/llma.webp",
//     category: "Blog",
//     title: "Meta Llama 2 Launch Partner",
//   },
// ];

// // --- 3. Resource Card Component ---
// const ResourceCard: React.FC<{ resource: Resource }> = ({ resource }) => (
//   // Card link and layout. Added snap-start for scroll-snap behavior.
//   // The 'w-80' and responsive widths control the visible area for the scroll snap.
//   <a 
//     href={resource.link} 
//     target="_blank" 
//     rel="noopener noreferrer"
//     className="flex-shrink-0 w-80 sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2 snap-start group" // Adjusted width for responsiveness
//   >
//     <div className="rounded-xl overflow-hidden relative z-10 shadow-lg transition duration-300 hover:shadow-2xl hover:Scale-[1.01]">
      
//       {/* Image Area */}
//       <div className="aspect-[389/243] relative overflow-hidden">
//         {/* Using standard img tag as Next.js Image component is not available */}
//         <img 
//           loading="lazy" 
//           width="640" 
//           height="402" 
//           decoding="async" 
//           alt={resource.title}
//           src={resource.image}
//           className="object-cover w-full h-full transition-transform duration-500 group-hover:Scale-105" 
//           style={{ color: 'transparent' }} 
//         />
//       </div>
//     </div>
    
//     {/* Text Content */}
//     <div className="relative z-20 pt-6 px-1">
//       <p className="text-sm text-white leading-relaxed">
//         {resource.category}
//       </p>
//       <h5 className="line-clamp-2 text-2xl leading-tight mt-1 text-white group-hover:text-gray-700 transition-colors">
//         {resource.title}
//       </h5>
//     </div>
//   </a>
// );

// // --- 4. Main App Component ---
// const Resources: React.FC = () => {
//   // Ref for the scrollable container
//   const scrollRef = useRef<HTMLDivElement>(null);

//   // Function to apply custom cursor style on drag (simulating keen-slider grab)
//   const handleMouseDown = () => {
//     if (scrollRef.current) {
//       scrollRef.current.style.cursor = 'grabbing';
//     }
//   };

//   const handleMouseUp = () => {
//     if (scrollRef.current) {
//       scrollRef.current.style.cursor = 'grab';
//     }
//   };

//   return (
//     <section className="py-16 md:py-24 text-white overflow-hidden">
      
//       <div className="container mx-auto px-4 max-w-7xl">
        
//         {/* Header Section */}
//         <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20">
//           <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-white">
//             <span>RESOURCES</span>
//           </div>
//           <h2 className=" leading-snug lg:leading-[1.25] text-4xl md:text-5xl lg:text-6xl [text-wrap:balance]">
//             Learn More About Our LLM Capabilities
//           </h2>
//         </div>

//         {/* Carousel Container */}
//         <div className="relative z-0">
          
//           {/* Abstract Gradient Effect */}
//           <div className="select-none pointer-events-none absolute -top-1/3 -bottom-1/4 inset-0 opacity-50 gradient-bg-overlay"></div>

//           {/* Scroll Snap Carousel */}
//           <div
//             ref={scrollRef}
//             className="flex snap-carousel-container cursor-grab -mx-2"
//             onMouseDown={handleMouseDown}
//             onMouseUp={handleMouseUp}
//             onMouseLeave={handleMouseUp} // Reset cursor if mouse leaves while dragging
//             onTouchStart={handleMouseDown}
//             onTouchEnd={handleMouseUp}
//           >
//             {RESOURCES.map((resource, index) => (
//               <ResourceCard key={index} resource={resource} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Resources;

"use client";

import React, { useState, useRef, useEffect } from 'react';

// --- Data Structures ---
interface CaseStudyCard {
  category: 'Partner' | 'Case Studies' | 'Blog' | 'Dataset';
  title: string;
  imageSrc?: string;
  altText?: string;
}

const caseStudyItems: CaseStudyCard[] = [
  {
    category: 'Partner',
    title: 'Gauge`s SEAL Research Lab Launches Expert-Evaluated LLM Leaderboards',
    imageSrc: '/images/ScaleEvaluation/seal.webp',
    altText: 'Gauge Anthropic Logo',
  },
  {
    category: 'Partner',
    title: 'Test and Evaluation Blog',
    imageSrc: '/images/ScaleEvaluation/test.webp',
    altText: 'Gauge Meta Logo',
  },
  {
    category: 'Case Studies',
    title: 'Introducing WMDP: Measuring and Mitigating Catastrophic Risk Potential from LLMs',
    imageSrc: '/images/ScaleEvaluation/wmdp.webp',
    altText: 'Gauge Cohere Logo',
  },

];

const CaseStudiesSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);
  
  // Duplicate items for infinite loop
  const duplicatedItems = [...caseStudyItems, ...caseStudyItems];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    stopAutoScroll();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    startAutoScroll();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    stopAutoScroll();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !sliderRef.current) return;
    const x = e.touches[0].pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    startAutoScroll();
  };

  const stopAutoScroll = () => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  };

  const goToNextSlide = () => {
    if (!sliderRef.current) return;
    
    const cardWidth = sliderRef.current.querySelector('div')?.offsetWidth || 0;
    const gap = 24; // 6 * 4px (gap-6)
    const slideWidth = cardWidth + gap;
    
    setCurrentIndex((prev) => {
      const next = prev + 1;
      const newScrollLeft = next * slideWidth;
      
      sliderRef.current?.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
      
      // Reset to beginning when reaching the end of first set
      if (next >= caseStudyItems.length) {
        setTimeout(() => {
          if (sliderRef.current) {
            sliderRef.current.scrollTo({
              left: 0,
              behavior: 'auto'
            });
          }
          setCurrentIndex(0);
        }, 500);
        return 0;
      }
      
      return next;
    });
  };

  const startAutoScroll = () => {
    stopAutoScroll();
    autoScrollRef.current = setInterval(() => {
      goToNextSlide();
    }, 3000); // Slide every 3 seconds
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, []);

  return (
    <section className="bg-black text-white py-16 md:py-24">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 md:mb-20 text-center">
        <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">
          LEARN HOW WE SERVE ENTERPRISES LARGE AND SMALL
        </p>
        <h2 className="text-4xl md:text-5xl mb-4">
          Case Studies & Resources
        </h2>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          We've worked with the world's leading AI teams for years, and delivered
          more high-quality data than anybody else.
        </p>
      </div>

      {/* Slider Container */}
      <div className="mx-12">
        <div className="relative">
          {/* Draggable Slider */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-hidden cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {duplicatedItems.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[calc(33.333%-1rem)] bg-[#1a1a1e] rounded-xl shadow-lg flex flex-col overflow-hidden pointer-events-none"
                style={{ minWidth: 'calc(33.333% - 1rem)' }}
              >
                {/* Image Area - Full Fill */}
                <div className="relative h-64 w-full bg-[#101010] overflow-hidden">
                  {item.imageSrc && (
                    <img
                      src={item.imageSrc}
                      alt={item.altText || item.title}
                      className="w-full h-full object-cover brightness-90"
                      draggable="false"
                    />
                  )}
                </div>

                {/* Text Area */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <p
                      className={`text-xs tracking-wider uppercase mb-2 ${
                        item.category === 'Partner'
                          ? 'text-purple-400'
                          : item.category === 'Case Studies'
                          ? 'text-blue-400'
                          : item.category === 'Blog'
                          ? 'text-green-400'
                          : 'text-gray-400'
                      }`}
                    >
                      {item.category}
                    </p>
                    <h3 className="text-lg font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient Edges */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r  pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSlider;