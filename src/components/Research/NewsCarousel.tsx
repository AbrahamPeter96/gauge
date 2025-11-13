"use client";

import React from "react";

// --- 1. TYPES ---
type NewsItem = {
  id: number;
  category: string;
  title: string;
  href: string;
  iconType: string;
};

// --- 2. MOCK DATA ---
const newsItems: NewsItem[] = [
  {
    id: 1,
    category: "Blog",
    title:
      "Advancing Safe and Reliable AI: Gauge's Research in Post-Training, Reasoning, and Evaluation",
    href: "https://Gauge.to/blog/advancing-safe-and-reliable-ai",
    iconType: "GaugeLogo",
  },
  {
    id: 2,
    category: "Research",
    title: "Humanity's Last Exam Results Published",
    href: "https://Gauge.to/blog/humanitys-last-exam-results",
    iconType: "GaugeLogo",
  },
  {
    id: 3,
    category: "Blog",
    title:
      "The New ChatGPT-4o Update Promises Better Writing, How Does It Compare To The New Claude 3.5 Sonnet?",
    href: "https://Gauge.to/blog/chatgpt4o-vs-claude3.5-sonnet",
    iconType: "None",
  },
  {
    id: 4,
    category: "Blog",
    title: "First Impressions of OpenAI’s o1",
    href: "https://Gauge.to/blog/first-impression-openai-o1",
    iconType: "None",
  },
  {
    id: 5,
    category: "Blog",
    title: "Submit Your Toughest Questions for Humanity's Last Exam",
    href: "https://Gauge.to/blog/humanitys-last-exam",
    iconType: "AIFoundation",
  },
  {
    id: 6,
    category: "Blog",
    title:
      "Gauge's SEAL Research Lab Launches Expert-Evaluated LLM Leaderboards",
    href: "https://Gauge.to/blog/leaderboard",
    iconType: "Leaderboard",
  },
];

// --- 3. ICON COMPONENTS ---

const ScaleLogoIcon = ({ className = "w-28 h-28" }) => (
  <div
    className={`flex items-center justify-center bg-gray-700 rounded-lg ${className}`}
  >
    <span className="text-white text-xs font-bold p-2">Gauge</span>
  </div>
);

const AIFoundationIcon = ({ className = "w-28 h-28" }) => (
  <div
    className={`flex items-center justify-center bg-indigo-700 rounded-lg ${className}`}
  >
    <svg
      className="w-1/2 h-1/2 text-white"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fillRule="evenodd"
        d="M10 1.25l-8 3v10.5l8 3 8-3V4.25l-8-3zM10 2.75l6.5 2.45v8.6l-6.5 2.45-6.5-2.45v-8.6l6.5-2.45zM10 13a3 3 0 100-6 3 3 0 000 6z"
        clipRule="evenodd"
      />
    </svg>
  </div>
);

const LeaderboardIcon = ({ className = "w-28 h-28" }) => (
  <div
    className={`flex items-center justify-center bg-green-700 rounded-lg ${className}`}
  >
    <svg
      className="w-1/2 h-1/2 text-white"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M7 10h6a1 1 0 001-1V5a1 1 0 00-1-1H7a1 1 0 00-1 1v4a1 1 0 001 1zm-3 4h4a1 1 0 001-1v-2a1 1 0 00-1-1H4a1 1 0 00-1 1v2a1 1 0 001 1zm10 0h3a1 1 0 001-1v-6a1 1 0 00-1-1h-3a1 1 0 00-1 1v6a1 1 0 001 1z" />
    </svg>
  </div>
);

const CardIcon = ({ iconType }: { iconType: string }) => {
  const iconClass =
    "min-w-[100px] sm:min-w-[120px] xl:min-w-[140px] h-[100px] sm:h-[120px] xl:h-[140px]";
  switch (iconType) {
    case "GaugeLogo":
      return <ScaleLogoIcon className={iconClass} />;
    case "AIFoundation":
      return <AIFoundationIcon className={iconClass} />;
    case "Leaderboard":
      return <LeaderboardIcon className={iconClass} />;
    default:
      return null;
  }
};

// --- 4. CARD COMPONENT ---
const NewsCard: React.FC<{ item: NewsItem }> = ({ item }) => {
  const ArrowIcon = (
    <svg
      width="14"
      height="10"
      className="w-3 h-3 overflow-visible md:w-4 md:h-4"
      viewBox="0 0 14 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        className="transition-colors duration-300 ease-linear group-hover:fill-black fill-white"
        clipRule="evenodd"
        d="M8.78636 9.57137C8.56935 9.78864 8.21731 9.78885 8.00005 9.57185C7.78279 9.35484 7.78258 9.0028 7.99958 8.78554L11.2276 5.5614H1.44813C1.14131 5.5614 0.892578 5.31267 0.892578 5.00585C0.892578 4.69902 1.14131 4.45029 1.44813 4.45029H11.2182L7.99958 1.23554C7.78258 1.01828 7.78279 0.666237 8.00005 0.449234C8.21731 0.232232 8.56935 0.232444 8.78636 0.449707L12.9592 4.61762C13.1763 4.83418 13.1766 5.18566 12.9601 5.40267C12.9598 5.40294 12.9595 5.40321 12.9592 5.40348L8.78636 9.57137Z"
      />
    </svg>
  );

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative 
                 min-w-[80vw] sm:min-w-[30rem] lg:min-w-[28rem] 
                 bg-white/5 hover:bg-white/10 transition-colors duration-300 
                 rounded-[26px] overflow-hidden shadow-lg 
                 snap-start scroll-mx-4"
    >
      <div className="flex items-center h-full py-5 gap-6 px-[26px] lg:px-8">
        <CardIcon iconType={item.iconType} />
        <div className="flex flex-col flex-grow">
          <p className="mb-1 text-xs font-medium sm:text-sm text-indigo-300/80">
            {item.category}
          </p>
          <p className="font-sans text-xl leading-6 sm:text-[22px] line-clamp-3 text-white">
            {item.title}
          </p>
        </div>
      </div>

      <div
        role="none"
        className="absolute right-3 bottom-3 sm:right-4 sm:bottom-4 
                   w-8 h-8 sm:w-10 sm:h-10 
                   flex items-center justify-center 
                   rounded-full border border-white/20 
                   bg-white/10 group-hover:bg-white group-hover:border-white 
                   transition-all duration-300 ease-linear pointer-events-none"
      >
        {ArrowIcon}
      </div>
    </a>
  );
};

// --- 5. MAIN COMPONENT ---
export default function NewsCarousel() {
  return (
    <>
      {/* This style block hides the horizontal scrollbar for the element 
        with the class 'hide-scrollbar' across different browsers.
      */}
      <style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
      
      <div className=" min-h-50 font-sans text-white">
        <div className="container mx-auto px-4 md:px-8 py-16 lg:py-24">
          {/* Header */}
          <div className="flex flex-col max-w-3xl mx-auto items-center text-center mb-10 md:mb-20">
            <h2 className=" text-4xl md:text-5xl lg:text-6xl text-white">
              Latest News & Research
            </h2>
          </div>

          {/* Carousel */}
          <section className="py-8 pt-0 overflow-hidden">
            <div className="relative">
              <div
                className="flex space-x-4 lg:space-x-8
                           overflow-x-scroll snap-x snap-mandatory
                           pb-4 -mb-4 cursor-grab hide-scrollbar" // <-- 'hide-scrollbar' class added here
                style={{
                  scrollSnapStop: "always",
                  WebkitOverflowScrolling: "touch",
                  scrollPadding: "0 1rem",
                }}
              >
                {newsItems.map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
