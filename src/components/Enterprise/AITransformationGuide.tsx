"use client";
import React from "react";

interface IconStepProps {
  number: number;
  title: string;
  description: string;
  iconPath?: string;
}

const IconStep: React.FC<IconStepProps> = ({
  number,
  title,
  description,
  iconPath,
}) => (
  <div className="flex items-start space-x-4">
    {/* Icon Container */}
    <div
      className="
        w-12 h-12 flex items-center justify-center 
        text-white text-xl flex-shrink-0
        border border-gray-500 rounded-lg
        transition duration-300 hover:border-white
      "
    >
      {iconPath ? (
        <img
          src={iconPath}
          alt={`Step ${number} Icon`}
          className="w-6 h-6 object-contain brightness-0 invert"
        />
      ) : (
        <span className="font-bold">{number}</span>
      )}
    </div>

    {/* Text Content */}
    <div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-300 text-base">{description}</p>
    </div>
  </div>
);

const AITransformationGuide: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-4">
          Accelerate Your <br /> AI Transformation
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
          Gauge designs and delivers premium <strong>agentic solutions</strong>{" "}
          tailored to the outcomes that you care about — whether increasing
          revenue, reducing costs, or improving customer experience.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Side — Video or Graphic */}
        <div className="flex justify-center lg:justify-start">
          <div
            className="w-full max-w-md aspect-[4/3] rounded-xl flex items-center justify-center overflow-hidden relative bg-black"
          >
            <video
              src="/videos/Graph.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-[580px] h-[580px] object-cover opacity-1-0"
            />
            <div className="absolute inset-0 z-0 opacity-40 bg-black"></div>
          </div>
        </div>

        {/* Right Side — Step-by-Step Guide */}
        <div className="flex flex-col space-y-8">
          <IconStep
            number={1}
            iconPath="/images/Enterprise/chain.webp"
            title="Prepare Your Organization"
            description="We work with your teams to define a strategy and build AI-driven solutions aligned with your business goals."
          />
          <IconStep
            number={2}
            iconPath="/images/Enterprise/square.webp"
            title="Enhance Your Data"
            description="Transform your enterprise data to ensure agents have the context they need."
          />
          <IconStep
            number={3}
            iconPath="/images/Enterprise/slice.webp"
            title="Build Powerful Agents"
            description="Integrate agentic solutions seamlessly into your business workflows."
          />
          <IconStep
            number={4}
            iconPath="/images/Enterprise/square-small.webp"
            title="Evaluate"
            description="Measure performance, reliability, and safety of agentic solutions."
          />
          <IconStep
            number={5}
            iconPath="/images/Enterprise/square-small.webp"
            title="Transform"
            description="Deploy solutions that continuously deliver value to your customers and employees."
          />
        </div>
      </div>
    </section>
  );
};

export default AITransformationGuide;
