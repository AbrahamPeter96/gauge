"use client";

import React, { useEffect, useState } from "react";
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import data from "../../data/government/hero.json";


const HeroSection: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) =>
        prev < data.chatMessages.length ? prev + 1 : 0
      );
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="bg-black text-white py-24 overflow-hidden">
        <div className="container mx-auto max-w-6xl px-5 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-lg space-y-6">
            <h1 className="text-5xl font-semibold tracking-tight">{data.title}</h1>
            <p className="text-2xl text-gray-300 leading-relaxed">{data.description}</p>
            <a href={data.buttonLink}>
              <Button className="bg-white text-black rounded-md px-6 py-2 hover:bg-gray-200 transition-all">
                {data.buttonText}
              </Button>
            </a>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 w-full max-w-[600px] shadow-2xl min-h-[300px] flex flex-col justify-center">
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {data.chatMessages.slice(0, step).map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className={`${
                      msg.type === "user"
                        ? "bg-zinc-800 p-4 rounded-xl"
                        : "border border-purple-500 p-4 rounded-xl bg-black"
                    }`}
                  >
                    <p className="text-gray-300 text-sm">
                      {msg.type === "ai" ? (
                        <>
                          <span className="font-medium text-white">Assessment: </span>
                          {msg.content.replace("Assessment: ", "")}
                        </>
                      ) : (
                        msg.content
                      )}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Full-width Image below the hero section */}
        <div className="container mx-auto max-w-6xl px-2 mt-10 ">
          <Image
            src="/government/hero/partner-banner.png"
            alt="Partner Banner"
            width={1200}
            height={400}
            className="w-full h-auto rounded-xl object-cover opacity-90 hover:opacity-100 transition-all"
          />
        </div>
      </section>

    </>
  );
};

export default HeroSection;
