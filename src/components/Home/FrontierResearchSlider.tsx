// components/FrontierResearchSlider.tsx
"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

// --- Data for the Research Cards ---
interface ResearchCard {
  type: "Research" | "Leaderboards";
  title: string;
  iconSrc: string;
}

const researchItems: ResearchCard[] = [
  { type: "Leaderboards", title: "SEAL Leaderboards: Expert-Driven Private Evaluations", iconSrc: "/images/Slider/design.webp" },
  { type: "Research", title: "FORTRESS: Risk Assessment for National Security", iconSrc: "/images/Slider/lock.webp" },
  { type: "Research", title: "Adaptive Guidance for Reasoning Models", iconSrc: "/images/Slider/mesh.webp" },
  { type: "Research", title: "Agent RLVR", iconSrc: "/images/Slider/trophy.webp" },
  { type: "Research", title: "Red Teaming Roadmap", iconSrc: "/images/Slider/hacker.webp" },
];

const FrontierResearchSlider: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // --- Drag Logic ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    sliderRef.current.classList.add("cursor-grabbing");
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    sliderRef.current?.classList.remove("cursor-grabbing");
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    sliderRef.current?.classList.remove("cursor-grabbing");
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.2; // scroll speed multiplier
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="bg-black text-white py-16 md:py-24 select-none mx-20">
      {/* --- Header --- */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb- md:mb-20 text-center">
        <h2 className="text-4xl md:text-5xl mb-4">Frontier AI Research</h2>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          SEAL (Safety, Evaluations, and Alignment Lab) is our research initiative to improve model capabilities through challenging private evaluations and novel research.
        </p>
      </div>

      {/* --- Slider Container --- */}
      <div
        ref={sliderRef}
        className="flex overflow-x-scroll scrollbar-hide space-x-6 cursor-grab"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {researchItems.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 max-w-[32rem] md:w-[30rem] h-auto bg-[#101010] rounded-xl shadow-lg border border-gray-800 p-6 relative flex flex-col justify-between"
          >
            {/* --- Icon + Text --- */}
            <div className="flex">
              <div className="w-32 h-32 flex-shrink-0 mr-4 -mt-3">
                <img
                  src={item.iconSrc}
                  alt={`${item.title} icon`}
                  width={170}
                  height={170}
                  className="object-contain"
                />
              </div>

              <div className="flex-grow">
                <p className="text-xs tracking-wider uppercase mb-1 text-purple-200">
                  {item.type}
                </p>
                <h3 className="text-2xl   pr-4 text-white">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* --- Action Button --- */}
            <button className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-full transition-colors">
              <ArrowUpRight className="w-5 h-5 text-white/80" />
            </button>
          </div>
        ))}
      </div>

      {/* --- Hide scrollbar globally --- */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </section>
  );
};

export default FrontierResearchSlider;
