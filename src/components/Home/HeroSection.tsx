"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";

// --- HERO SECTION COMPONENT ---
type LogoGroup = "gen-ai" | "government" | "enterprises";

interface Logo {
  src: string;
  alt: string;
}

const TABS: LogoGroup[] = ["gen-ai", "government", "enterprises"];
const INTERVAL_MS = 5000;

const logoData: Record<LogoGroup, Logo[]> = {
  "gen-ai": [
    { src: "/images/Hero/logos/meta.webp", alt: "Meta" },
    { src: "/images/Hero/logos/cohere.webp", alt: "Cohere" },
    { src: "/images/Hero/logos/adept.webp", alt: "Adept" },
    { src: "/images/Hero/logos/characterai.png", alt: "Character.AI" },
  ],
  government: [
    { src: "/images/Hero/logos/usarmy.webp", alt: "U.S. Army" },
    { src: "/images/Hero/logos/airforce.webp", alt: "U.S. Air Force" },
    { src: "/images/Hero/logos/d-i-u.webp", alt: "Defense Innovation Unit" },
    { src: "/images/Hero/logos/cdao_002.webp", alt: "CDAO" },
  ],
  enterprises: [
    { src: "/images/Hero/logos/mayo-clinic.webp", alt: "Mayo Clinic" },
    { src: "/images/Hero/logos/cisco.webp", alt: "Cisco" },
    { src: "/images/Hero/logos/time.webp", alt: "TIME" },
    { src: "/images/Hero/logos/gafg_002.webp", alt: "Global Atlantic" },
    { src: "/images/Hero/logos/howard-hughes.webp", alt: "Howard Hughes" },
    { src: "/images/Hero/logos/cengage.webp", alt: "Cengage" },
  ],
};

const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const activeGroup = TABS[activeIndex];

  // Detect screen width on mount and on resize
  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 768;
      console.log("Screen width:", window.innerWidth, "isMobile:", mobile); // Debug log
      setIsMobile(mobile);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Duplicate logo array for smooth mobile loop
  const loopedLogos = useMemo(
    () => [...logoData[activeGroup], ...logoData[activeGroup]],
    [activeGroup]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TABS.length);
    }, INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const handleTabClick = (index: number) => setActiveIndex(index);

  const getButtonClassName = (index: number) =>
    `bg-transparent border-none text-white text-xs cursor-pointer p-0 mx-1 font-normal transition duration-300 hover:text-purple-300 ${
      activeIndex === index ? "font-bold text-purple-400" : ""
    }`;

  const headlineStyles = useMemo(
    () => ({
      background:
        "linear-gradient(90deg, #a8cae3ff 0%, #ffffff 50%, #ffffffff 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }),
    []
  );

  return (
    <div className="relative min-h-screen flex flex-col justify-between mb-8 bg-black text-white overflow-hidden">
      {/* HERO CONTENT */}
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 relative z-10 py-2 lg:py-1">
          {/* Left: Text & CTA */}
          <div className="flex flex-col items-center lg:items-start w-full lg:w-2/3 text-center lg:text-left">
            <h1
              className="text-5xl sm:text-6xl lg:text-6xl font-light leading-tight mb-5"
              style={headlineStyles}
            >
              Breakthrough AI from <br className="hidden lg:block" /> Data to
              Deployment
            </h1>
            <p className="text-lg lg:text-xl max-w-full lg:max-w-[720px] mb-10 text-gray-400 px-4 sm:px-0">
              Gauge delivers proven data, evaluations, and outcomes to AI labs,
              governments, and the Fortune 500.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/demo"
                className="bg-white text-black py-2 px-5 rounded-md text-md font-medium transition duration-300 hover:scale-105 inline-flex items-center justify-center whitespace-nowrap"
              >
                Book a Demo &rarr;
              </Link>
              <Link
                href="/build-ai"
                className="text-white text-md font-medium border-2 border-transparent px-5 py-2 rounded-md hover:scale-105 inline-flex items-center justify-center whitespace-nowrap"
              >
                Build AI &rarr;
              </Link>
            </div>
          </div>

          {/* Right: Animation */}
          <div className="flex justify-center lg:justify-end items-center w-full lg:w-1/3">
            <div className="w-[350px] h-[350px] mx-6 opacity-80">
              <img
                src="https://cdn.dribbble.com/userupload/23661028/file/original-865936c8666c1f5112b28efad81084c3.gif"
                alt="Animated sphere"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CLIENT SPOTLIGHT */}
      <div className="relative w-full pt-10 pb-4 text-center">
        <div className="text-xs mb-8 flex flex-wrap justify-center items-center px-4">
          <span>Gauge works with </span>
          {TABS.map((tab, index) => (
            <React.Fragment key={tab}>
              <button
                className={getButtonClassName(index)}
                onClick={() => handleTabClick(index)}
              >
                <span className="relative inline-block pb-0.5">
                  {tab === "gen-ai"
                    ? "Generative AI Companies"
                    : tab === "government"
                    ? "U.S. Government Agencies"
                    : "Enterprises"}
                  {activeIndex === index && (
                    <div
                      key={activeIndex}
                      className="hidden md:block absolute bottom-0 left-0 w-full h-0.5 bg-white"
                      style={{
                        animation: `progress-fill ${INTERVAL_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </span>
              </button>
              {index === 0 && <span className="text-white mx-0.5">.</span>}
              {index === 1 && (
                <span className="text-white mx-0.5"> &amp; </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* MOBILE VIEW — infinite auto-scroll (always rendered, hidden on desktop) */}
        <div className="block md:hidden relative mt-14 overflow-hidden">
          <motion.div
            className="flex items-center gap-x-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            }}
          >
            {loopedLogos.map((logo: Logo, index: number) => (
              <div
                key={`mobile-${activeGroup}-${index}`}
                className="flex-shrink-0 opacity-90"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={80}
                  height={32}
                  className="w-20 h-8 object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* DESKTOP VIEW — centered with gaps (hidden on mobile) */}
        <div className="hidden md:block mt-14 px-4 sm:px-8 md:px-14 w-full max-w-full overflow-x-auto">
          <div className="flex justify-center items-center gap-x-6 sm:gap-x-8 md:gap-x-12 lg:gap-x-16 xl:gap-x-28 w-full whitespace-nowrap">
            <AnimatePresence mode="wait">
              {logoData[activeGroup].map((logo: Logo, index: number) => (
                <motion.div
                  key={`${activeGroup}-${index}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.15, 0.1, 0.15, 1],
                  }}
                  className="flex-shrink-0"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={64}
                    height={32}
                    className="w-16 h-8 lg:w-28 sm:h-9 md:w-24 md:h-10 object-contain opacity-90"
                    style={{ filter: "brightness(0) invert(1)" }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
