"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import data from "../../data/government/aiagents.json";

type ContentType = {
  heading: string;
  points: string[];
  linkText: string;
};

type SectionType = {
  tag: string;
  title: string;
  description: string;
  image: string;
  content: ContentType;
};

export default function AIAgents() {
  const section: SectionType = data.section;

  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* ===== TOP HEADINGS ===== */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="uppercase text-gray-400 tracking-widest text-sm mb-3"
          >
            {section.tag}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-6xl font-semibold mb-4 whitespace-pre-line"
          >
            {section.title.replace("Mission-", "Mission-\n")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl text-gray-300 max-w-2xl mx-auto whitespace-pre-line"
          >
            {section.description.replace("capabilities", "capabilities\n")}
          </motion.p>
        </div>

        {/* ===== IMAGE + DETAILS GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-14 items-center">
          {/* Left Side - Image (3/5 width, reduced size) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 flex justify-center"
          >
            <div className="w-[90%] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={section.image}
                alt={section.content.heading}
                width={700}
                height={450}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          {/* Right Side - Content (2/5 width) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <h3 className="text-3xl font-semibold mb-4">
              {section.content.heading}
            </h3>

            <ul className="space-y-4 text-gray-300">
              {section.content.points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-400 mr-3 mt-1">✔</span>
                  {point}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="text-green-400 mt-6 inline-block hover:underline text-sm font-medium"
            >
              {section.content.linkText}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
