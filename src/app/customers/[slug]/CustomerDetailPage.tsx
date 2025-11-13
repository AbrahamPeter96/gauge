"use client";

import React from "react";
import { motion, easeOut } from "framer-motion";
import Link from "next/link";

const customerData = [
  {
    slug: "time-project",
    logoSrc: "https://placehold.co/120x120?text=TIME",
    logoAlt: "TIME Project",
    description: "Tagging the news media library with relevant labels.",
  },
  {
    slug: "optimus-autonomous",
    logoSrc: "https://placehold.co/120x120?text=Optimus",
    logoAlt: "Optimus Autonomous",
    description: "Data labeling for autonomous driving systems.",
  },
];

const caseStudyData = {
  "time-project": {
    title: "TIME Redefines Journalism with Gauge AI",
    bodyHtml: `
      <div class='prose prose-invert text-gray-300'>
        <p>TIME partnered with Gauge to enhance their content categorization pipeline using high-quality labeled datasets.</p>
        <ul>
          <li>98% labeling accuracy across thousands of media assets</li>
          <li>Faster search and recommendation system deployment</li>
        </ul>
      </div>`,
  },
  "optimus-autonomous": {
    title: "Optimus Autonomous: Accelerating Self-Driving Intelligence",
    bodyHtml: `
      <div class='prose prose-invert text-gray-300'>
        <p>Optimus leveraged Gauge’s annotation tools for safer, smarter navigation models.</p>
      </div>`,
  },
};

export default function CustomerDetailPage({ params }: { params: { slug: string } }) {
  const customer = customerData.find((c) => c.slug === params.slug);
  const study = caseStudyData[params.slug as keyof typeof caseStudyData];

  if (!customer || !study)
    return (
      <div className="bg-black text-white min-h-screen p-10 pt-32 text-center">
        <h1 className="text-4xl font-bold">Case Study Not Found</h1>
        <Link href="/customers" className="text-blue-500 hover:text-blue-400 mt-6 inline-block">
          ← Back to Customers
        </Link>
      </div>
    );

  return (
    <div className="bg-black text-white min-h-screen pt-32 pb-24">
      <motion.section
        className="max-w-4xl mx-auto px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut }}
      >
        <Link href="/customers" className="text-sm text-blue-500 hover:text-blue-400 block mb-8">
          ← Back to Customers
        </Link>

        <div className="border-b border-gray-800 pb-10 mb-10 text-center">
          <img
            src={customer.logoSrc}
            alt={customer.logoAlt}
            className="w-24 h-24 mx-auto mb-6 object-contain"
          />
          <h1 className="text-4xl font-bold mb-4">{study.title}</h1>
          <p className="text-lg text-gray-400">{customer.description}</p>
        </div>

        <div dangerouslySetInnerHTML={{ __html: study.bodyHtml }} />

        <div className="text-center mt-20 pt-10 border-t border-gray-800">
          <h2 className="text-3xl font-semibold mb-6">Ready to Disrupt Your Industry?</h2>
          <Link
            href="/demo"
            className="bg-white text-black font-semibold py-3 px-8 rounded-full hover:bg-gray-200 transition"
          >
            Book a Demo
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
