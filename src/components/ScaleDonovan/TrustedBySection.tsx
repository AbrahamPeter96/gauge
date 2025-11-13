"use client";

import React from "react";
import Image from "next/image";

const logos = [
  {
    src: "https://site-assets.plasmic.app/c8f3e2e2906ddd893e15a15c8791d9ec.svg",
    alt: "US Army",
    width: 65,
    height: 65,
  },
  {
    src: "https://site-assets.plasmic.app/546ec9a391e2a60a13df794c33442e9c.svg",
    alt: "CDAO",
    width: 130,
    height: 50,
  },
  {
    src: "https://site-assets.plasmic.app/a9a9bc08a58216704cf90a3b5c8798d0.svg",
    alt: "US Air Force",
    width: 100,
    height: 75,
  },
  {
    src: "https://site-assets.plasmic.app/14f74ee14e4a2e21f428ec9c0c08c50d.svg",
    alt: "Defense Innovation",
    width: 150,
    height: 50,
  },
  {
    src: "https://site-assets.plasmic.app/3f01a28d21330263c48b3a51824ca497.png",
    alt: "4DV Analytics",
    width: 180,
    height: 35,
  },
];

const TrustedBySection: React.FC = () => {
  return (
    <section className="text-white py-16 md:py-20">
      <div className="container mx-auto text-center px-4">
        {/* Heading */}
        <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Trusted by the world&apos;s most ambitious AI teams.{" "}
          <a
            href="/customers"
            className="text-white font-medium inline-flex items-center gap-1 hover:text-gray-200 transition-colors"
          >
            Meet our customers →
          </a>
        </p>

        {/* Logos Grid (Desktop) */}
        <div className="hidden md:grid grid-cols-5 gap-8 justify-items-center items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center opacity-70 hover:opacity-100 transition"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="invert"
              />
            </div>
          ))}
        </div>

        {/* Mobile Scroll Row */}
        <div className="flex md:hidden overflow-x-auto gap-8 items-center justify-start px-4 py-3 scrollbar-none">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 opacity-70 hover:opacity-100 transition"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width / 1.5}
                height={logo.height / 1.5}
                className="invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
