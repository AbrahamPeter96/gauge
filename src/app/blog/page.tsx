"use client";

import React from "react";
import Image from "next/image";
import blogData from "@/data/blog/blogData.json";

import { motion } from "framer-motion";

const BlogPage: React.FC = () => {
    return (
        <main className="py-20 bg-black text-white">
            {/* --- BLOG HEADER --- */}
            <section className="container mx-auto px-4 text-center mb-10"> {/* Adjusted bottom margin */}
                <h2 className="font-aeonik text-4xl md:text-5xl lg:text-6xl leading-snug mb-4">
                    Blog
                </h2>
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                    Company Updates &amp; Technology Articles
                </p>

                {/* NEW: Full-width line under Blog Header */}
                <hr className="border-gray-700 w-full" />
            </section>

            {/* --- BLOG STACK SECTION --- */}
            <section className="container mx-auto px-4 flex flex-col gap-16">
                {blogData.map((post) => (
                    <article
                        key={post.id}
                        className="max-w-4xl mx-auto w-full"
                    >
                        {/* --- METADATA & TITLE BLOCK --- */}
                        <div className="flex gap-8 mb-6">
                            <div className="w-1/4 pt-2">
                                <span className="text-gray-400 text-sm uppercase tracking-wider whitespace-nowrap">
                                    {post.date || 'September 24, 2025'}
                                </span>
                            </div>
                            <div className="w-3/4">
                                <span className="text-blue-500 font-medium uppercase tracking-wider text-sm mb-2 block">
                                    Product
                                </span>
                                <h3 className="text-3xl md:text-3xl font-semibold text-white leading-snug">
                                    {post.title}
                                </h3>
                            </div>
                        </div>
                        {/* -------------------------------------------------------- */}


                        {/* --- CONTENT BLOCK --- */}
                        <div className="flex gap-8">
                            <div className="w-1/4"></div>
                            <div className="w-3/4">
                                <div className="relative h-[25rem] w-full mb-8">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover"
                                        sizes="100vw"
                                    />
                                </div>
                                <p className="text-gray-300 text-lg mb-4">
                                    {post.description}
                                </p>
                                <div className="pt-4">
                                    <a
                                        href={post.link}
                                        className="text-blue-500 hover:text-blue-400 font-medium text-lg inline-block"
                                    >
                                        Read more
                                    </a>
                                </div>
                                <hr className="mt-16 mb-20 border-gray-800 w-full" />
                            </div>
                        </div>
                        {/* -------------------------------------------------------- */}

                    </article>
                ))}
            </section>

            {/* --- PAGINATION SECTION (Added based on the image) --- */}
            <section className="container mx-auto px-24 pt-8 pb-24 text-center">
                {/* Use a max width container for the pagination to keep it visually contained on large screens */}
                <div className="max-w-lg mx-auto flex justify-center items-center space-x-0 md:space-x-1">
                    {/* Hardcoded pagination links based on the image */}
                    {[...Array(27).keys()].map(i => (
                        <span
                            key={i}
                            className={`h-8 w-8 flex items-center justify-center rounded-full text-sm font-medium transition-colors cursor-pointer flex-shrink-0 ${i === 0 ? 'bg-white text-black font-bold' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {i + 1}
                        </span>
                    ))}
                </div>

                {/* Adjusted margin for the divider */}
                <hr className="mt-12 border-gray-900 w-full" />
            </section>

            {/* 2. CALL-TO-ACTION SECTION (Added based on the new image) */}
            <section className="w-full text-center py-32 px-4 md:px-8">
                <motion.div
                    className="max-w-5xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-7xl text-gray-400 font-light mb-12 leading-snug">
                        The future of your <br /> industry
                        <span className="text-white"> starts here </span>
                    </h2>
                    <button className="bg-white text-black font-semibold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300">
                        Book a Demo
                    </button>
                    <button className="bg-transparent text-white font-semibold py-3 px-8 rounded-full ml-4 border border-gray-600 hover:border-white transition duration-300">
                        Build AI →
                    </button>
                </motion.div>
            </section>


        </main>
    );
};

export default BlogPage;
