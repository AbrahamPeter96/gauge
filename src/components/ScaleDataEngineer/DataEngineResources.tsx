"use client";

import React, { useRef, useState } from "react";

// --- Data Structure for Resource Cards ---
interface ResourceCardProps {
  href: string;
  type: "Blog" | "Guide" | string;
  title: string;
  imageUrl: string;
  imageAlt?: string;
}

// --- Single Card ---
const ResourceCard: React.FC<ResourceCardProps> = ({
  href,
  type,
  title,
  imageUrl,
  imageAlt = "Resource image",
}) => {

  return (
    <a
      href={href}
      className="block w-[320px] sm:w-[360px] lg:w-[380px] cursor-pointer flex-shrink-0 group"
    >
      {/* Image */}
      <div className="aspect-[16/10] rounded-lg relative z-10 bg-black overflow-hidden group-hover:shadow-lg transition-shadow duration-300">
        <img
          alt={imageAlt}
          loading="lazy"
          className="object-cover w-full h-full rounded-lg transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          src={imageUrl}
        />
      </div>

      {/* Text */}
      <div className="relative z-20 pt-3">
        <p className="text-[10px] sm:text-xs font-medium leading-[1.6] text-[#D1AAD7] uppercase">
          {type}
        </p>
        <h5 className="line-clamp-2 text-base sm:text-lg leading-[1.3] mt-1 text-white hover:text-gray-300 transition-colors">
          {title}
        </h5>
      </div>
    </a>
  );
};

// --- Data ---
const resourceData: ResourceCardProps[] = [
  {
    href: "/blog/chatgpt-reinforcement-learning",
    type: "Blog",
    title: "Why Is ChatGPT So Good?",
    imageUrl:
      "https://site-assets.plasmic.app/da0d7af7bb6a5e9dc375f98a6804a15a.png",
  },
  {
    href: "/guides/data-labeling-annotation-guide",
    type: "Guide",
    title: "Guide to Data Annotation",
    imageUrl:
      "https://site-assets.plasmic.app/d04e405709ff81e8113737b297a7f6d3.png",
  },
  {
    href: "https://Gauge.to/guides/computer-vision",
    type: "Guide",
    title: "Guide: Computer Vision",
    imageUrl:
      "https://site-assets.plasmic.app/b6fd18dd37649b12ebf495738f199417.png",
  },
  {
    href: "https://gauge.to/guides/model-training-building",
    type: "Guide",
    title: "Guide: Training & Building Models",
    imageUrl:
      "https://site-assets.plasmic.app/189ed032088d26080e57b2e397ecb6d8.png",
  },
];

// --- Main Component ---
const DataEngineResources: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (sliderRef.current?.offsetLeft || 0));
    setScrollLeft(sliderRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.2; // drag speed multiplier
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-16 lg:py-20 text-white relative">
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-9xl">
        <div className="flex flex-col max-wxl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12 relative z-10">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase white">
            <span>RESOURCES</span>
          </div>
          <h2 className="leading-snug lg:leading-[1.25] text-3xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            Learn More About The Data Engine
          </h2>
        </div>
      </div>

      {/* --- Draggable Section --- */}
     <div className="relative z-0 mx-12">
  <div
  
    ref={sliderRef}
    onMouseDown={handleMouseDown}
    onMouseLeave={handleMouseLeave}
    onMouseUp={handleMouseUp}
    onMouseMove={handleMouseMove}
    className="
      flex gap-6 overflow-x-scroll scrollbar-hide cursor-grab active:cursor-grabbing
      snap-x snap-mandatory
      w-[calc(100vw-6rem)]  /* full width minus mx-12 margins */
    "
  >
    {resourceData.map((resource, index) => (
      <div
        key={index}
        className="
          snap-center flex-shrink-0
          w-[calc((100vw-6rem-2.5rem*2)/3)]  /* ensures 3 cards fit perfectly */
        "
      >
        <ResourceCard {...resource} />
      </div>
    ))}
  </div>
</div>

    </section>
  );
};

export default DataEngineResources;
