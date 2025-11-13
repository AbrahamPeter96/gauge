"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// --- Type Definition ---
interface Article {
  source: string;
  title: string;
  image: string;
  href: string;
}

// --- Example Data ---
const newsArticles: Article[] = [
  {
    source: "CNN",
    title:
      "Most companies aren’t seeing a return on AI investments. This tech CEO wants to change that",
    image: "/images/About/ccn1.webp",
    href: "#",
  },

  {
    source: "Bloomberg",
    title: "Gauge AI CEO Stresses Startup’s Independence After Meta Deal",
    image: "/images/About/cnn2.jpeg",
    href: "#",
  },
  {
    source: "DefenseScoop",
    title:
      "Gauge AI unveils ‘Defense Llama’ large lanGauge model for national security users",
    image:
      "https://site-assets.plasmic.app/cc4070abe06aab5fb3a26a52f60cc1a4.webp",
    href: "#",
  },
  {
    source: "Fast Company",
    title: "How Gauge became the go-to company for AI training",
    image:
      "https://site-assets.plasmic.app/bf3ec5242d6498ac11051519e8c6c2cd.jpg",
    href: "#",
  },
];

// --- Card Component ---
const NewsCard = ({ article }: { article: Article }) => (
  <Link
    href={article.href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex-shrink-0 w-[280px] md:w-[350px] lg:w-[400px] snap-start"
  >
    <div className="w-full aspect-[16/10] rounded-lg md:rounded-xl overflow-hidden bg-gray-800 relative">
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover w-full h-full group-hover:Scale-105 transition-transform duration-500"
      />
    </div>
    <div className="pt-3 md:pt-5">
      <p className="text-xs md:text-sm text-purple-300 font-medium">
        {article.source}
      </p>
      <h3 className="text-base md:text-lg lg:text-xl font-semibold text-white leading-snug mt-1 line-clamp-2 group-hover:text-purple-400 transition-colors">
        {article.title}
      </h3>
    </div>
  </Link>
);

// --- Main Component ---
const NewsSection = () => {
  return (
    <section className="relative bg-black text-white py-12 md:py-16 lg:py-20 px-4">
      {/* Heading */}
      <div className="max-w-6xl mx-auto text-center mb-8 md:mb-12">
        <p className="text-xs tracking-[2px] text-gray-400 uppercase mb-2 md:mb-3">
          Learn More
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-aeonik pb-8 md:pb-15">
          Gauge In The News
        </h2>
      </div>

      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60 pointer-events-none" />

      {/* Slider */}
      <div className="relative">
        <div
          className="flex overflow-x-auto snap-x snap-mandatory space-x-6 px-4 md:px-8"
          style={{
            scrollPaddingLeft: "1rem",
            scrollPaddingRight: "1rem",
          }}
        >
          {newsArticles.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </div>
      </div>

      {/* Custom CSS to hide scrollbar */}
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
        div {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Contact Line */}
      <p className="text-center text-white text-sm md:text-base mt-12 md:mt-16 px-4">
        Get in touch with our PR team by emailing:{" "}
        <a
          href="mailto:press@gauge.to"
          className="text-white hover:text-purple-400 break-all md:break-normal"
        >
          press@gauge.to →
        </a>
      </p>
    </section>
  );
};

export default NewsSection;
