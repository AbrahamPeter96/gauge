// components/CustomerTestimonialHeader.tsx
"use client";

import React from 'react';

/**
 * Renders the header section for customer testimonials.
 * Displays a small label, a main heading, and a descriptive paragraph.
 */
const CustomerTestimonialHeader: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 md:py-14 text-center px-4">
      <div className="max-w-4xl mx-auto">
        {/* Label */}
        <p className="text-xs tracking-widest uppercase text-gray-500 mb-4 text-white">
          CUSTOMERS
        </p>
        
        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl leading-tight mb-2">
          We have changed the game of AI <br/>data—hear it from our customers.
        </h1>
        
        {/* Subtitle/Description */}
        <p className=" md:text-xl text-gray-200 max-w-2xl mx-auto">
          From RLHF to data labeling to model evaluation to enterprise apps, learn from experts why Gauge is key to any AI strategy.
        </p>
      </div>
    </section>
  );
};

export default CustomerTestimonialHeader;