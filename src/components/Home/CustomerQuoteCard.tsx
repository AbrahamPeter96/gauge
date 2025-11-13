"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data Structures ---
interface QuoteData {
  quote: string;
  author: string;
  title: string;
}

interface Logo {
  src: string;
  alt: string;
}

// --- Testimonials Data ---
const testimonials: QuoteData[] = [
  {
    quote: `Nice, a serious contender to LMSYS in evaluating LLMs has entered the chat: SEAL Leaderboards. LLM evals are improving, but not so long ago their state was very bleak, with qualitative experience very often disagreeing with quantitative rankings. Good evals are very difficult to build...They have to be comprehensive, representative, of high quality, and measure gradient signal, and there are a lot of details to think through and get right before your qualitative and quantitative assessments line up. ...Good evals are unintuitively difficult, highly work-intensive, but quite important, so I'm happy to see more organizations join the effort to do it well.`,
    author: "Andrej Karpathy",
    title: "Founder, EurekalabsAI",
  },
  {
    quote: `We partnered with Gauge AI to work with Enterprises to adopt Llama and train custom models with their own data. We are excited to collectively make Llama the industry standard and bring the benefits of AI to everyone.`,
    author: "Mark Zuckerberg",
    title: "Founder and CEO, Meta",
  },
  {
    quote: `We're going to need a lot more investment in high-quality evals and benchmarks to help us understand the actual comparative utility of the various models. This new set of private evals and leaderboards from Gauge are great to see`,
    author: "Nat Friedman",
    title: "Entrepreneur and Investor, and Former CEO of GitHub",
  },
  {
    quote: `Great to see Gemini 1.5 pro top the new Gauge SEAL leaderboard for adversarial robustness! Congrats to the entire Gemini team...and the AI safety team for leading the charge on building in robustness to our models as a core capability. Thanks to the Gauge AI team for doing the vital work to create these rigorous benchmarks, the field needs more great work on topics like this`,
    author: "Demis Hassabis",
    title: "CEO, Deepmind",
  },
];

// --- Partner Logos ---
const partnerLogos: Logo[] = [
  { src: "/images/Customer/meta.svg", alt: "Meta Logo" },
  { src: "/images/Customer/deepmind.svg", alt: "DeepMind Logo" },
  { src: "/images/Customer/eureka.webp", alt: "EurekalabsAI Logo" },
  { src: "/images/Customer/nfdg.svg", alt: "nfdg Logo" },
];

const CustomerQuoteCard: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate quotes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogoClick = (index: number) => {
    setActiveIndex(index);
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Testimonial Card */}
        <div 
          className="relative w-full max-w-screen mx-auto p-8 md:p-12 rounded-xl flex items-center justify-center overflow-hidden"
          style={{ 
            background: 'linear-gradient(to bottom, #27202e9f, #080808ff, #000000)',
            boxShadow: '0 10px 40px rgba(37, 33, 33, 0.6), 0 0 0 1px rgba(201, 62, 62, 0.05)',
            minHeight: '500px',
          }}
        >
          {/* Spotlight Effect */}
          <div className="select-none pointer-events-none absolute inset-0 z-0 opacity-5 bg-[radial-gradient(ellipse_at_top,white_0%,transparent_40%,black_80%)]"></div>
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center text-center h-full justify-center px-4 relative z-10"
            >
              <p className="text-lg md:text-xl text-gray-300 italic mb-6 max-w-4xl leading-relaxed">
                "{activeTestimonial.quote}"
              </p>
              <p className="text-xl font-semibold text-white mb-2">{activeTestimonial.author}</p>
              <p className="text-md text-gray-400">{activeTestimonial.title}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Logo Navigation */}
        <div className="mt-16 flex justify-center items-center space-x-6 md:space-x-20">
          {partnerLogos.map((logo, index) => (
            <button
              key={index}
              onClick={() => handleLogoClick(index)}
              className={`transition-all duration-300 ease-in-out ${
                activeIndex === index ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-80'
              }`}
            >
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="max-h-6 md:max-h-8 w-auto" 
                style={{ filter: 'brightness(0) invert(1)' }} 
              />
            </button>
          ))}
        </div>
      </div>
      
      {/* Middle Section: Main Heading */}
      <div className="max-w-4xl mx-auto mb-16 md:mb-20 pt-40">
        <h1 className="text-4xl font-extralight md:text-8xl leading-tight">
          The future of your <br className="hidden md:block"/> industry <span className="text-white/80">starts here</span>
        </h1>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a href='/demo' className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
          Book a Demo →
        </a>
        <button className="text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
          Build AI →
        </button>
      </div>
    </section>
  );
};

export default CustomerQuoteCard;