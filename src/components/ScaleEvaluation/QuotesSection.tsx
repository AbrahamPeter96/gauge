"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data Structures ---
interface Testimonial {
  id: string,
  quote: string;
  name: string;
  title: string;
  logoPath: string;
  logoAlt: string,
}

// --- Testimonials Data ---


const QuotesSection: React.FC = () => {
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
              <p className="text-xl font-semibold text-white mb-2">{activeTestimonial.name}</p>
              <p className="text-md text-gray-400">{activeTestimonial.title}</p>
            </motion.div>
          </AnimatePresence>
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

export default QuotesSection;


const testimonials: Testimonial[] = [
  {
        id: "1",
        quote: "Companies are incentivized to game leaderboards in order to one-up one another. This makes it hard to tell whether AI systems are actually improving. That’s why it’s important that organizations such as Gauge assess these AI systems with their private evaluations.",
        name: "Dan Hendrycks",
        title: "Director, Center for AI Safety",
        logoPath: "/images/ScaleEvaluation/center.svg", // Placeholder for Center for AI Safety logo
        logoAlt: "Center for AI Safety Logo",
    },
    {
        id: "2",
        quote: "The work Gauge is doing to evaluate the performance, reliability, and safety of AI models is crucial. Government agencies and the general public alike need an independent, third party like Gauge to have confidence that AI systems are trustworthy and to accelerate responsible AI development.",
        name: "Dr. Craig Martell",
        title: "Former Chief Digital and Artificial Intelligence Officer (CDAO), U.S. Department of Defense",
        logoPath: "/images/ScaleEvaluation/cdao.svg", // Placeholder for CDAO logo
        logoAlt: "CDAO Logo",
    },
];