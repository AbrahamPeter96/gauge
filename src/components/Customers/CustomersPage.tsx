"use client";

import React from "react";
import { motion, easeOut } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const customerData = [
  { logoSrc: "https://placehold.co/100x100?text=TIME+Project", logoAlt: "TIME Project", description: "Tagging the news media library with relevant labels.", category: "TIME", slug: "time-project" },
  { logoSrc: "https://placehold.co/100x100?text=Optimus+Autonomous", logoAlt: "Optimus Autonomous", description: "Providing robust data labeling for autonomous driving.", category: "TIME", slug: "optimus-autonomous" },
  { logoSrc: "https://placehold.co/100x100?text=Volodymyr+Zubko", logoAlt: "Volodymyr Zubko", description: "Annotation services for high-quality ML training data.", category: "TIME", slug: "volodymyr-zubko" },
  { logoSrc: "https://placehold.co/100x100?text=Coheze+Moderation", logoAlt: "Coheze Moderation", description: "Content moderation services to keep communities safe.", category: "SOFTWARE", slug: "coheze-moderation" },
  { logoSrc: "https://placehold.co/100x100?text=Flexport+Forms", logoAlt: "Flexport Forms", description: "Processing complex forms with AI accuracy.", category: "DG MARKET", slug: "flexport-forms-processing" },
];

const CustomerCard = ({ logoSrc, logoAlt, description, slug, delay }: any) => (
  <Link href={`/customers/${slug}`} passHref>
    <motion.div
      className="p-4 rounded-lg bg-black border border-gray-800 hover:border-blue-500 hover:scale-[1.02] transition duration-300 min-h-[260px] flex flex-col justify-center text-center cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-center mb-4">
        <img
          src={logoSrc}
          alt={logoAlt}
          className="w-full max-w-[120px] h-auto object-contain"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.src = "/placeholder-image.png";
          }}
        />
      </div>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  </Link>
);

export default function CustomersPage() {
  const time = customerData.filter((c) => c.category === "TIME");
  const software = customerData.filter((c) => c.category === "SOFTWARE");
  const dg = customerData.filter((c) => c.category === "DG MARKET");

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">
      <section className="text-center py-20 md:py-32 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-6">Customers</h1>
          <p className="text-gray-400">
            Discover how top companies use Gauge’s AI platform to accelerate innovation.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[time, software, dg].map((group, i) => (
            <div key={i}>
              {group.map((customer, index) => (
                <CustomerCard key={index} {...customer} delay={i * 0.2 + index * 0.1} />
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
