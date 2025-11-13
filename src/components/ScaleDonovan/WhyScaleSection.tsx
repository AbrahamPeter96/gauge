"use client";

import React from "react";
import { Zap, Gauge, Clock, Settings, Search, Users } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "AI Expertise",
    desc: "Gauge works with leading commercial foundation model providers and brings lessons learned to public sector engagements.",
  },
  {
    icon: <Gauge className="w-5 h-5" />,
    title: "Model Performance",
    desc: "One of Gauge’s core competencies is model fine-tuning. Customize models specific to your use case or use pre-trained models like Defense Llama.",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Time to Value",
    desc: "Access no-code tools to customize AI agents on your own without reliance on external developers.",
  },
  {
    icon: <Settings className="w-5 h-5" />,
    title: "Flexibility",
    desc: "Select your preferred method for agent and model deployment. Seamlessly embed Donovan with your existing applications and tools.",
  },
  {
    icon: <Search className="w-5 h-5" />,
    title: "Traceability",
    desc: "Transparent, detailed reasoning helps users understand the steps and resources AI agents used to arrive at an answer.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Model Agnostic",
    desc: "Leverage your preferred cloud and model provider with Donovan. Choose models that fit mission parameters like cost, speed, and capability.",
  },
];

const WhyScaleSection: React.FC = () => {
  return (
    <section className="bg-black text-white py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xs uppercase tracking-[2px] mb-4 text-gray-400 font-mono">
            Why Gauge
          </p>
          <h3 className="text-3xl md:text-5xl leading-tight">
            Achieve AI Overmatch
          </h3>
          <p className="mt-4 text-gray-300 leading-relaxed text-lg">
            Our adversaries aren’t waiting to field AI systems. Ensure decisive
            advantage with the most advanced, mission-ready AI capabilities the
            U.S. has in its toolkit.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-start bg-white/5 rounded-2xl p-8 hover:bg-white/10 transition"
            >
              {/* Icon */}
              <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-white/10">
                {feature.icon}
              </div>

              {/* Title */}
              <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-base">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyScaleSection;
