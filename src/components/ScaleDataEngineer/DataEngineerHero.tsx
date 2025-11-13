import React from 'react';
import DemoButton from '../ui/DemoButton'; // Assuming correct path
import logo from '../../../public/logo1.png';
import Image from 'next/image';
// Function to render the SVG logo path (for exact replica)
const DataEngineLogoSvg = () => (
  <svg width="68.5px" fill="rgba(255, 255, 255, 0.4)" viewBox="0 0 489 157" className="w-[68.5px]">
    <path d="M352.083 156.702a7.581 7.581 0 01-7.582-7.582V7.582A7.581 7.581 0 01352.083 0a7.581 7.581 0 017.583 7.582V149.12a7.581 7.581 0 01-7.583 7.582zm129.674-19.861a7.581 7.581 0 00-.871-10.687 7.581 7.581 0 00-10.687.871c-7.835 9.223-19.563 14.513-32.182 14.513-20.904 0-37.911-17.007-37.911-37.911s17.007-37.91 37.911-37.91c16.986 0 31.177 12.204 34.257 28.306h-46.391a7.581 7.581 0 00-7.582 7.583 7.581 7.581 0 007.582 7.582h54.593a7.58 7.58 0 007.582-7.582v-1.012c0-27.595-22.448-50.044-50.044-50.044-29.267 0-53.077 23.81-53.077 53.077s23.814 53.075 53.08 53.075c17.076 0 33.019-7.24 43.74-19.861zm-162.53 12.279v-48.529c0-27.595-22.448-50.043-50.043-50.043-29.268 0-53.078 23.81-53.078 53.077s23.81 53.077 53.078 53.077a7.581 7.581 0 007.582-7.582 7.58 7.58 0 00-7.582-7.582c-20.904 0-37.911-17.007-37.911-37.911s17.007-37.91 37.911-37.91c19.231 0 34.879 15.645 34.879 34.879v48.526a7.58 7.58 0 007.582 7.582 7.585 7.585 0 007.582-7.584zM89.711 126.373c0-7.4-2.718-17.494-15.668-23.559-7.77-3.64-17.52-5.135-26.949-6.581-22.09-3.387-29.934-6.217-29.934-15.355 0-9.955 13.805-15.164 27.443-15.164 8.594 0 20.944 1.733 30.986 9.991a7.584 7.584 0 009.635-11.715c-13.51-11.112-29.547-13.445-40.619-13.445-29.274 0-42.607 15.722-42.607 30.329 0 7.45 2.729 17.611 15.728 23.72 7.813 3.671 17.605 5.171 27.074 6.624 21.954 3.367 29.749 6.161 29.749 15.151 0 9.071-10.829 15.164-26.942 15.164-16.496 0-29.068-6.689-35.092-10.678a7.584 7.584 0 00-10.508 2.138 7.582 7.582 0 002.138 10.508c12.854 8.513 28.289 13.201 43.457 13.201 29.089 0 42.108-15.234 42.108-30.329zm109.939 7.95a7.585 7.585 0 00-2.117-10.513 7.584 7.584 0 00-10.513 2.118c-6.494 9.774-17.362 15.607-29.068 15.607-20.904 0-37.911-17.006-37.911-37.91 0-20.904 17.007-37.91 37.911-37.91 11.708 0 22.574 5.833 29.068 15.607a7.582 7.582 0 0010.513 2.117 7.581 7.581 0 002.117-10.512c-9.312-14.014-24.902-22.38-41.698-22.38-29.267 0-53.077 23.81-53.077 53.078 0 29.267 23.81 53.077 53.077 53.077 16.798 0 32.386-8.366 41.698-22.379z"></path>
  </svg>
);


const DataEngineHero: React.FC = () => {
  return (
    // The min-h-screen gives it the height, bg-black provides the base color
    <section className="relative w-full min-h-[60vh] text-white bg-black overflow-hidden">
      <div className="relative z-10 container mx-auto sm:px-6 lg:px-8 max-w-7xl h-[60vh]">
        {/* Main Content Split: Text (Left) and Video (Right) */}
        <div className="flex flex-col lg:flex-row h-full">
          
          {/* LEFT COLUMN: Text Content (Smaller: ~40%) */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0 lg:pr-12">
            
            {/* Logo and Title Block */}
            <div className="flex flex-col items-center sm:items-start w-full">
              <div className="flex flex-col items-center justify-center w-full sm:items-start md:flex-row sm:text-left">
                {/* Product Icon */}
                <div className="flex-shrink-0 mb-4 -translate-y-1 sm:-translate-x-2 md:mb-0 md:mr-1.5">
                  <img
                    alt="product icon"
                    loading="lazy"
                    width="100"
                    height="100"
                    decoding="async"
                    src="\images\DataEngineer\product-icon.webp"
                    className="select-none h-[100px] w-[100px]"
                  />
                </div>

                {/* Text Content */}
                <div className="relative z-10 flex flex-col items-center w-full sm:items-start">
                  <div className="mb-2">
                    {/* <DataEngineLogoSvg /> */}
                    {/* <h1 className='font-bold text-white'>Gauge</h1> */}
                    <Image
                    src={logo}
                    alt=""
                    width={72}
                    height={72}
                    />
                  </div>
                  <h1 className="font-sans text-4.5xl font-bold lg:text-5xl w-full [text-wrap:balance]">
                    Data Engine
                  </h1>
                </div>
              </div>
            </div>

            {/* Subtitle */}
            <h2 className="w-full text-lg text-gray-300 mb-8 lg:text-xl mt-2 lg:leading-8 sm:pr-8 xl:pr-20 [text-wrap:balance]">
              Collect, curate, and annotate data. Train models and evaluate. Repeat.
            </h2>

            {/* Button */}
            <div className="flex items-center flex-wrap">
              <a href='/demo' className="bg-white text-black text-sm font-semibold py-2 px-5 rounded-lg transition-all hover:bg-gray-200 shadow-lg">
            Book a Demo →
          </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Video Display (Larger: ~60%) */}
          <div className="w-full lg:w-7/12 relative min-h-[340px] lg:min-h-0 aspect-video lg:aspect-auto rounded-xl overflow-hidden shadow-2xl">
            {/* The video container now takes up the right half of the main flex container */}
            <video
              preload="auto"
              playsInline
              autoPlay
              loop
              muted
              // Use absolute positioning inside the relative parent to fill it completely
              className="absolute inset-0 object-cover w-full h-full"
            >
              <source
                src="https://pub-9ba39fa3c4764cd0bb3a9579562941d6.r2.dev/Data%20Engine/Data%20Engine-4k-mp4.mp4"
                type="video/mp4"
              />
              <source
                src="https://pub-9ba39fa3c4764cd0bb3a9579562941d6.r2.dev/Data%20Engine/Data%20Engine-4k-webm.webm"
                type="video/webm"
              />
            </video>
            {/* Optional: Add a subtle overlay for content visibility, especially on a light video */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataEngineHero;