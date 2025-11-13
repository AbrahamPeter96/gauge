"use client";

import Image from "next/image";
import data from "../../data/government/public.json";
import { motion } from "framer-motion";

type SectionType = {
  title: string;
  points: string[];
  image?: string;
};

export default function PublicSector() {
  const firstSections = data.sections.slice(0, 3);
  const remainingSections = data.sections.slice(3);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="text-center pt-6 px-6 pb-10"> {/* removed bottom padding */}
        {/* Headings */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm uppercase tracking-widest text-gray-400 mb-2"
        >
          Use Cases
        </motion.h1>
        <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-5xl md:text-6xl text-center font-medium mb-6 leading-tight"
        >
        {data.hero.heading.split("Public")[0]}Public<br />
        {data.hero.heading.split("Public")[1]}
        </motion.h2>


       <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
        {data.hero.description.split("algorithms")[0]}algorithms<br />
        {data.hero.description.split("algorithms")[1]}
        </motion.p>


        {/* Hero Images + First 3 Details */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto"
        >
          {data.hero.images.slice(0, 3).map((src, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              className="overflow-hidden rounded-2xl bg-transparent"
            >
              {/* Image */}
              <Image
                src={src}
                alt={`hero-${i}`}
                width={600}
                height={400}
                className="object-cover w-full h-64 mb-4"
              />

              {/* Corresponding Details */}
              {firstSections[i] && (
                <div className="text-left px-2">
                  <h3 className="text-xl font-semibold mb-2">
                    {firstSections[i].title}
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    {firstSections[i].points.map((point, j) => (
                      <li key={j} className="flex items-start">
                        <span className="text-green-400 mr-2">✔</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ===== LAST 2 IMAGES (NO GAP ABOVE) ===== */}
      <section className="max-w-6xl mx-auto px-6 pt-0 pb-8 mt-0"> {/* removed top margin */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-10"
        >
          {/* Image under first section */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden"
          >
            <Image
              src={data.hero.images[3]}
              alt="extra-1"
              width={600}
              height={400}
              className="object-cover w-full h-64"
            />
          </motion.div>

          {/* Image under second section */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden"
          >
            <Image
              src={data.hero.images[4]}
              alt="extra-2"
              width={600}
              height={400}
              className="object-cover w-full h-64"
            />
          </motion.div>

          <div></div>
        </motion.div>
      </section>

      {/* ===== REMAINING DETAILS SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.25 },
            },
          }}
          className="grid md:grid-cols-3 gap-10"
        >
          {remainingSections.map((section: SectionType, index: number) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="bg-transparent"
            >
              <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
              <ul className="space-y-2 text-gray-300">
                {section.points.map((point, j) => (
                  <li key={j} className="flex items-start">
                    <span className="text-green-400 mr-2">✔</span>
                    {point}
                  </li>
                ))}
              </ul>

              {section.image && (
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl overflow-hidden mt-2"
                >
                  <Image
                    src={section.image}
                    alt={section.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
