"use client";
import Logo from '../../../public/logo1.png';

import React from "react";
import Image from "next/image";

const DonovanHeroSection: React.FC = () => {
    return (
        <section className=" text-white px-12 md:px-12">
            <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left Column: Text and Button */}
                <div className="flex flex-col px-24 items-center sm:items-start mx-auto lg:mx-0">
                    <div className="flex flex-col items-center justify-center w-full text-center sm:items-start lg:justify-start md:flex-row sm:text-left">

                        {/* Product Icon */}
                        <div className="flex-shrink-0 mb-4 -translate-y-1 sm:-translate-x-2 md:mb-0 md:mr-1.5">
                            <Image
                                alt="product icon"
                                width={100}
                                height={100}
                                // Replace with your actual hosted image path or local path
                                src="/images/Donovan/donovan.webp"
                                className="select-none"
                                priority // Since this is a hero section image
                            />
                        </div>

                        {/* Title and Logo SVG */}
                        <div className="relative z-10 flex flex-col items-center w-full sm:items-start">
                            <div className="mb-2">
                                {/*
                    This SVG is a complex logo element. 
                    Using a direct SVG path for accurate replication of the provided design.
                  */}
                                {/* <svg width="68.5px" fill="rgba(255, 255, 255, 0.4)" viewBox="0 0 489 157" className="">
                                    <path d="M352.083 156.702a7.581 7.581 0 01-7.582-7.582V7.582A7.581 7.581 0 01352.083 0a7.581 7.581 0 017.583 7.582V149.12a7.581 7.581 0 01-7.583 7.582zm129.674-19.861a7.581 7.581 0 00-.871-10.687 7.581 7.581 0 00-10.687.871c-7.835 9.223-19.563 14.513-32.182 14.513-20.904 0-37.911-17.007-37.911-37.911s17.007-37.91 37.911-37.91c16.986 0 31.177 12.204 34.257 28.306h-46.391a7.581 7.581 0 00-7.582 7.583 7.581 7.581 0 007.582 7.582h54.593a7.58 7.58 0 007.582-7.582v-1.012c0-27.595-22.448-50.044-50.044-50.044-29.267 0-53.077 23.81-53.077 53.077s23.814 53.075 53.08 53.075c17.076 0 33.019-7.24 43.74-19.861zm-162.53 12.279v-48.529c0-27.595-22.448-50.043-50.043-50.043-29.268 0-53.078 23.81-53.078 53.077s23.81 53.077 53.078 53.077a7.581 7.581 0 007.582-7.582 7.58 7.58 0 00-7.582-7.582c-20.904 0-37.911-17.007-37.911-37.911s17.007-37.91 37.911-37.91c19.231 0 34.879 15.645 34.879 34.879v48.526a7.58 7.58 0 007.582 7.582 7.585 7.585 0 007.582-7.584zM89.711 126.373c0-7.4-2.718-17.494-15.668-23.559-7.77-3.64-17.52-5.135-26.949-6.581-22.09-3.387-29.934-6.217-29.934-15.355 0-9.955 13.805-15.164 27.443-15.164 8.594 0 20.944 1.733 30.986 9.991a7.584 7.584 0 009.635-11.715c-13.51-11.112-29.547-13.445-40.619-13.445-29.274 0-42.607 15.722-42.607 30.329 0 7.45 2.729 17.611 15.728 23.72 7.813 3.671 17.605 5.171 27.074 6.624 21.954 3.367 29.749 6.161 29.749 15.151 0 9.071-10.829 15.164-26.942 15.164-16.496 0-29.068-6.689-35.092-10.678a7.584 7.584 0 00-10.508 2.138 7.582 7.582 0 002.138 10.508c12.854 8.513 28.289 13.201 43.457 13.201 29.089 0 42.108-15.234 42.108-30.329zm109.939 7.95a7.585 7.585 0 00-2.117-10.513 7.584 7.584 0 00-10.513 2.118c-6.494 9.774-17.362 15.607-29.068 15.607-20.904 0-37.911-17.006-37.911-37.91 0-20.904 17.007-37.91 37.911-37.91 11.708 0 22.574 5.833 29.068 15.607a7.582 7.582 0 0010.513 2.117 7.581 7.581 0 002.117-10.512c-9.312-14.014-24.902-22.38-41.698-22.38-29.267 0-53.077 23.81-53.077 53.078 0 29.267 23.81 53.077 53.077 53.077 16.798 0 32.386-8.366 41.698-22.379z" />
                                </svg> */}
                                                    {/* <h1 className='font-bold text-white'>Gauge</h1> */}
                            <Image
                                src={Logo}
                                width={64}
                                height={64}
                                alt=""
                            />

                            </div>
                            <h1 className="text-4xl sm:text-4.5xl lg:text-5xl w-full text-white [text-wrap:balance]">
                                Donovan
                            </h1>
                        </div>
                    </div>

                    {/* Subheading */}
                    <h2 className="w-full text-lg text-center text-gray-300 mb-8 lg:text-xl mt-2 lg:leading-8 sm:pr-8 xl:pr-20 sm:text-left [text-wrap:balance]">
                        Deploy specialized AI Agents for mission-critical workflows.
                    </h2>

                    {/* Call to Action Button */}
                    <div className="flex items-center flex-wrap">
                        <a
                            href="/demo"
                            type="button"
                            className="relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px]"
                        >
                            <div className="font-medium justify-center flex flex-nowrap whitespace-nowrap transition-transform duration-300 cursor-pointer group items-center h-full leading-[150%] bg-white text-black hover:bg-gray-100 text-sm px-[17px] py-[8px] rounded-xl">
                                Book a Demo
                                <span className="inline-block ml-1 font-normal duration-300 w-fit transition-transform group-hover:translate-x-1 font-unicode">
                                    →
                                </span>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Right Column: Image Card */}
<div className="flex justify-center lg:justify-end flex-1">
  <div className="relative z-10 lg:items-center xl:py-20 md:p-10 lg:py-12 p-6 pt-3 rounded-2xl overflow-hidden md:overflow-visible max-w-none w-full">

    {/* Image Container with Aspect Ratio */}
    <div className="relative">
      <Image
        alt="Donovan AI dashboard preview"
        src="/images/Donovan/hero-donovan.webp"
        width={120}
        height={120}
        className="object-cover rounded-xl h-auto w-full "
      />
    </div>
  </div>
</div>

            </div>
        </section>
    );
};

export default DonovanHeroSection;
