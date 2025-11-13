"use client"; 

import React, { useRef, useState, MouseEvent } from 'react';
import Link from 'next/link';
// Note: Adjusted the JSON path to be absolute/relative based on where you put your data
import resourcesData from '../../data/government/resource.json'; 
import { ArrowLeft, ArrowRight } from 'lucide-react'; 

// --- 1. Type Definitions ---
interface ResourceCardType {
  category: string;
  title: string;
  link: string;
  imageSrc: string;
  imageAlt: string;
}

interface ResourcesContent {
  subheading: string;
  title: string;
  cards: ResourceCardType[];
}

// Type assertion for the imported data
const data: ResourcesContent = resourcesData.resourcesSection as ResourcesContent;


// --- 2. ResourceCard Component (DEFINED HERE, BEFORE USE) ---
interface ResourceCardProps {
  card: ResourceCardType;
  index: number;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ card, index }) => {
  const isFirstCard = index === 0;
  
  const cardContent = (
    <div className="bg-black border border-gray-800 rounded-lg overflow-hidden flex flex-col h-full shadow-lg transition-shadow duration-300 group-hover:shadow-blue-500/30">
      <div className="h-56 bg-gray-900 relative flex items-center justify-center">
        <img
          src={card.imageSrc}
          alt={card.imageAlt}
          className="w-full h-full object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null; 
              target.src = "https://placehold.co/400x300/1e293b/94a3b8?text=Image+Placeholder";
          }}
        />
      </div>
      <div className="p-4 pt-6">
        <p className="text-xs font-semibold uppercase text-gray-500 mb-2">
          {card.category}
        </p>
        <h3 className="text-lg font-semibold text-white leading-snug">
          {card.title}
        </h3>
      </div>
    </div>
  );

  if (isFirstCard) {
    return (
      <Link 
        href="/Components/Government/blogsResource/blogA"
        className="group inline-block w-80 md:w-96 p-4 mr-6 last:mr-0 transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <a 
      href={card.link}
      className="group inline-block w-80 md:w-96 p-4 mr-6 last:mr-0 transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500"
      target="_blank"
      rel="noopener noreferrer"
    >
      {cardContent}
    </a>
  );
};


// --- 3. Main ResourcesSection Component ---

const ResourcesSection: React.FC = () => {
  const { subheading, title, cards } = data;
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // --- Scroll Button Logic ---
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400; 
      const container = scrollContainerRef.current;
      container.scrollLeft += (direction === 'left' ? -scrollAmount : scrollAmount);
    }
  };

  // --- Mouse Drag Logic ---
  const handleMouseDown = (e: MouseEvent) => {
    if (e.button !== 0 || !scrollContainerRef.current) return;
    
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    document.body.style.userSelect = '';
  };
  
  return (
    <div className="bg-black text-white py-10 md:py-12">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Area */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-semibold tracking-widest text-gray-100 uppercase mb-2">
            {subheading}
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold max-w-4xl mx-auto">
            {title}
          </h2>
        </div>

        {/* Scroll Container Wrapper (with buttons) */}
        <div className="relative">
            {/* Left Scroll Button */}
            <button 
                onClick={() => scroll('left')}
                className="absolute -left-6 top-1/2 -mt-6 z-10 p-3 bg-gray-800 rounded-full shadow-lg hover:bg-gray-700 transition-colors hidden md:block"
                aria-label="Scroll resources left"
            >
                <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            
            {/* Right Scroll Button */}
            <button 
                onClick={() => scroll('right')}
                className="absolute -right-6 top-1/2 -mt-6 z-10 p-3 bg-gray-800 rounded-full shadow-lg hover:bg-gray-700 transition-colors hidden md:block"
                aria-label="Scroll resources right"
            >
                <ArrowRight className="w-5 h-5 text-white" />
            </button>

            {/* Horizontal Scroll Container */}
            <div 
              ref={scrollContainerRef}
              className="flex overflow-x-scroll pb-10 hide-scrollbar scroll-smooth lg:px-10" 
              
              // Drag Handlers
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
                <div className="flex flex-nowrap"> 
                    {cards.map((card, index) => (
                      <ResourceCard key={index} card={card} index={index} /> 
                    ))}
                </div>
            </div>
        </div>
        
        {/* Custom CSS to hide the scrollbar (uses styled-jsx, requiring "use client") */}
        <style jsx>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none; 
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </div>
    </div>
  );
};

export default ResourcesSection;