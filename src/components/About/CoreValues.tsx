"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const companies = [
  { name: "Meta", src: "https://site-assets.plasmic.app/f4166c8b2af53280fc7a060d5a4737e1.svg", width: 100, height: 20 },
  { name: "Nuro", src: "https://site-assets.plasmic.app/20902fe791e1f9a04336672645d5cb1d.svg", width: 57, height: 16 },
  { name: "GM", src: "https://site-assets.plasmic.app/0ef5b327474ee8bb60cb793e799c95c9.svg", width: 37, height: 37 },
  { name: "Cohere", src: "https://site-assets.plasmic.app/0b32a02101f26cb329fd10622a108aae.svg", width: 108, height: 18 },
  { name: "Brex", src: "https://site-assets.plasmic.app/997cd969762677d0810192ff98c82667.svg", width: 72, height: 20 },
  { name: "Adept", src: "https://site-assets.plasmic.app/2c96c7e24b32297cb25b7e17debc5939.svg", width: 70, height: 24 },
  { name: "Cisco", src: "https://site-assets.plasmic.app/a8ee73aac0acee15727b4152371ad55d.svg", width: 70, height: 37 },
  { name: "TIME", src: "https://site-assets.plasmic.app/824072ae85e1e76224a1a3f91a9a3c53.svg", width: 82, height: 25 },
];

export default function CoreValues() {
  return (
    <section className="bg-black text-white py-16 px-4 text-center">
      {/* Description */}
      <p className="max-w-3xl mx-auto mb-12 text-silver text-base text-balance">
        We are proud to be trusted by leading companies to provide a data-centric,
        end-to-end solution to manage the entire ML lifecycle. Combining cutting edge
        technology with operational excellence, we help teams develop the highest-quality
        datasets because better data → better AI.
        <a
          href="/customers"
          className="inline-flex items-center gap-1 ml-2 text-white hover:text-gray-200 transition-colors duration-300 group"
        >
          <span className="font-medium">Meet our customers</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </p>

      {/* Desktop Grid */}
      <ul className="hidden md:grid grid-cols-4 items-center justify-center gap-16 max-w-5xl mx-auto">
        {companies.map((company) => (
          <li key={company.name} className="flex items-center justify-center">
            <Image
              src={company.src}
              alt={company.name}
              width={company.width}
              height={company.height}
              className="invert opacity-80 hover:opacity-100 transition-opacity"
            />
          </li>
        ))}
      </ul>


      {/* Mobile Marquee */}
      <div className="md:hidden">
        <Marquee pauseOnHover speed={40} gradient={false}>
          {companies.map((company) => (
            <div key={company.name} className="mx-8 flex items-center justify-center">
              <Image
                src={company.src}
                alt={company.name}
                width={company.width}
                height={company.height}
                className="invert opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
