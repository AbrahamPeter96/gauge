'use client'
import React, { useState } from 'react';

const testimonials = [
  {
    id: 'time',
    quote: "We have a lot more to do. We have an exciting roadmap ahead that we will be announcing shortly, and we're going to continue to be partnering with Gauge AI, and I'm really excited about that.",
    author: "Jessica Sibley",
    title: "Chief Executive Officer, TIME",
    logoPath: "/images/Enterprise/time.png",
    logoAlt: "TIME Logo",
  },
  {
    id: 'global-atlantic',
    quote: "We wanted to not just stand up a demo or POC, but deploy production-ready use cases and infrastructure. With Gauge GenAI Platform, we were able to quickly launch our first use case: a GenAI solution that makes it easy for users across Global Atlantic to get information out of our Enterprise Data Hub. This is enabling data-driven decision making and shortening the time to insights from days or weeks down to seconds.",
    author: "Padma Eimgart",
    title: "Chief Technology Officer, Global Atlantic Financial Group",
    logoPath: "/images/Enterprise/gafg.webp",
    logoAlt: "Global Atlantic Financial Group Logo",
  },
];

const CustomerTestimonials = () => {
  const [activeTestimonialId, setActiveTestimonialId] = useState(testimonials[0].id);
  const activeTestimonial = testimonials.find(t => t.id === activeTestimonialId);

  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Header */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-16">
          Customers
        </h2>

        {/* Testimonial Card */}
        <div 
          className="w-full max-w-4xl mx-auto p-8 md:p-12 rounded-xl flex items-center justify-center"
          style={{ 
            background: '#1a1a1a',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05)',
            minHeight: '450px',        // fixed minimum height
            maxHeight: '500px',        // fixed maximum height
          }}
        >
          {activeTestimonial && (
            <div className="flex flex-col items-center text-center h-full justify-center px-4">
              <p className="text-xl md:text-2xl text-gray-300 italic mb-6 max-w-3xl leading-relaxed overflow-hidden">
                "{activeTestimonial.quote}"
              </p>
              <p className="text-2xl font-semibold text-white mb-2">{activeTestimonial.author}</p>
              <p className="text-lg text-gray-400">{activeTestimonial.title}</p>
            </div>
          )}
        </div>

        {/* Logo Navigation */}
        <div className="mt-16 flex justify-center items-center space-x-6 md:space-x-10">
          {testimonials.map(testimonial => (
            <button
              key={testimonial.id}
              onClick={() => setActiveTestimonialId(testimonial.id)}
              className={`transition-opacity duration-300 ease-in-out ${
                activeTestimonialId === testimonial.id ? 'opacity-100' : 'opacity-40 hover:opacity-80'
              }`}
            >
              <img 
                src={testimonial.logoPath} 
                alt={testimonial.logoAlt} 
                className="max-h-6 md:max-h-8 w-auto" 
                style={{ filter: 'brightness(0) invert(1)' }} 
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonials;
