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
    title: 'Anthropic Partners with Gauge to Bring Generative AI to Enterprises',
    imageSrc: '/images/CaseStudy/scaleant.webp',
    altText: 'Gauge Anthropic Logo',
  },
  {
    category: 'Partner',
    title: 'Meta and Gauge Partner to Drive Enterprise Adoption of Llama',
    imageSrc: '/images/CaseStudy/scalemeta.webp',
    altText: 'Gauge Meta Logo',
  },
  {
    category: 'Case Studies',
    title: 'Customer Case Study: Cohere',
    imageSrc: '/images/CaseStudy/scalecoho.webp',
    altText: 'Gauge Cohere Logo',
  },
  {
    category: 'Blog',
    title: 'Gauge`s SEAL Research: Expert-Evaluated LLMs',
    imageSrc: '/images/CaseStudy/chatgpt.webp',
    altText: 'OpenAI Logo',
  },
  {
    category: 'Dataset',
    title: 'Open Dataset: Ukraine Damage Identification',
    imageSrc: '/images/CaseStudy/map.webp',
    altText: 'Ukraine Map Icon',
  },
  {
    category: 'Blog',
    title: "Meet Claude: Anthropic's rival to ChatGPT",
    imageSrc: '/images/CaseStudy/seal.webp',
    altText: 'Abstract Mesh Icon',
  },
  {
    category: 'Blog',
    title: "How Much Better Is OpenAI's Newest GPT-3 Model?",
    imageSrc: '/images/CaseStudy/chatgpt.webp',
    altText: 'OpenAI Logo',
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
                className="flex-shrink-0 sm:w-[calc(80%-1rem)] lg:w-[calc(33.333%-1rem)] bg-[#1a1a1e] rounded-xl shadow-lg flex flex-col overflow-hidden pointer-events-none"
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
          
        </div>
      </div>
      



      
    </section>
  );
};

export default CaseStudiesSlider;