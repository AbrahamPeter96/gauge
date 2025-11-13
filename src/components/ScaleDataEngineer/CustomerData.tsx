'use client'
import React, { useState, useEffect } from 'react';

interface Testimonial {
  id: string,
  quote: string;
  name: string;
  title: string;
  company: string;
  logoPath: string;
  logoAlt: string,
}

const testimonials: Testimonial[] = [
  {
     id: 'square',
    quote:
      "Gauge has made it easier for us to gather annotations at a good price point. The UI is simple to navigate, and the built in worker evaluation pipeline and batch options saves us time and helps enforce best practices so that we can get high-quality training data.",
    name: "Cassandra Ung",
    title: "Software Engineer",
    company: "Square",
    logoPath: "https://site-assets.plasmic.app/ca494242bd85fabf5bc0a5efe2b341f3.svg",
    logoAlt: "Square"
  },
  {
     id: 'nuro',
    quote:
      "ML models only deliver the highest accuracy when they can handle edge cases that might be challenging, uncommon, or even dangerous. The Autotag functionality in Data Engine: Dataset Management helps us immensely by identifying examples of infrequent scenarios in our dataset, all with a simple query. As Nuro works to ensure efficient deliveries as safely as possible, we depend on tools like Gauge Data Engine: Dataset Management to curate edge cases which we can use to train ever more accurate and capable models.",
    name: "Jack Guo",
    title: "Head of Autonomy Platform",
    company: "Nuro",
    logoPath: "https://site-assets.plasmic.app/178e61946cc9c66db290fd32115996e9.svg",
    logoAlt: "Nuro"
  },
  {
     id: 'harvard',
    quote:
      "After training for years to do this research, it was frustrating how much time I was spending just annotating data. Working with Gauge Rapid freed up my time to work on the parts of research that require my expertise.",
    name: "Caleb Weinreb",
    title: "Neuroscience Post-Doc",
    company: "Harvard Medical School",
    logoPath: "https://site-assets.plasmic.app/9bb34a9782d548c4840b892ce6c82e40.png",
    logoAlt: "Harvard"
  },
  {
     id: 'velodyne',
    quote:
      "Gauge already provided quality annotations to our perception team, so it was a natural extension to use their platform and solve adjacent pipeline problems of data selection and model performance debugging. The powerful search capabilities and easy-to-use tools made it easy for us to get started with our existing library of annotations.",
    name: "Oliver Monson",
    title: "Sr. Manager, Data Operations",
    company: "Velodyne LiDAR",
    logoPath: "https://site-assets.plasmic.app/62b80cde3ccc1bf00faf813361338723.svg",
    logoAlt: "Velodyne"
  },
];


const CustomerData = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleLogoClick = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
    // Resume auto-play after 10 seconds of manual selection
    setTimeout(() => setIsPaused(false), 10000);
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Testimonial Card */}
        <div 
          className="w-full max-w-screen mx-auto p-8 md:p-12 rounded-xl flex items-center justify-center overflow-hidden"
          style={{ 
            background: 'linear-gradient(to bottom, #27202e9f, #080808ff, #000000)',
            boxShadow: '0 10px 40px rgba(37, 33, 33, 0.6), 0 0 0 1px rgba(201, 62, 62, 0.05)',
            minHeight: '620px',
            maxHeight: '500px',
          }}
        >
          {activeTestimonial && (
            <div 
              key={activeTestimonial.id}
              className="flex flex-col items-center text-center h-full justify-center px-4 animate-slideIn"
              style={{
                animation: 'slideIn 0.6s ease-out'
              }}
            >
              <p className="text-xl md:text-2xl text-gray-300 italic mb-6 max-w-4xl leading-relaxed">
                "{activeTestimonial.quote}"
              </p>
              <p className="text-xl font-semibold text-white mb-2">{activeTestimonial.name}</p>
              <p className="text-lg text-white mb-2">{activeTestimonial.company}</p>
              <p className="text-md text-gray-400">{activeTestimonial.title}</p>
            </div>
          )}
        </div>

        {/* Logo Navigation */}
        <div className="mt-16 flex justify-center items-center space-x-6 md:space-x-20">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => handleLogoClick(index)}
              className={`transition-all duration-300 ease-in-out ${
                activeIndex === index ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-80'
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

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default CustomerData;