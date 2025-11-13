'use client';
import React from 'react';
// Importing icons from lucide-react (simulated for this environment)
import { Zap, Hand, LayoutGrid, Users } from 'lucide-react';

// --- 1. Sub-Component: ValueItem ---
interface ValueItemProps {
  icon: React.ElementType; // Use React.ElementType for the icon component
  title: string;
  description: string;
}

const ValueItem: React.FC<ValueItemProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex items-start space-x-4">
      {/* Icon Container */}
      <div 
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center p-2"
        style={{ 
          // Background mimicking the dark, slightly glowing container
          background: 'linear-gradient(135deg, #2a2a2a, #3a3a3a)',
          boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.05), 0 0 15px rgba(100, 100, 255, 0.2)'
        }}
      >
        {/* Lucide Icon Component: Always white/light on dark background */}
        <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
      </div>
      
      {/* Text Content */}
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-300 text-base">{description}</p>
      </div>
    </div>
  );
};

// --- 2. MAIN COMPONENT: GaugeValueDeliverer ---
const ScaleValueDeliverer: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
          How Gauge Delivers Value
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Gauge translates its deep expertise in providing frontier data to leading AI labs to building agentic solutions for leading enterprises. We combine our industry-leading platform SGP, our deeply experienced forward deployed AI teams, and our advanced processes to accelerate your AI Transformation journey.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 mt-16">
        <ValueItem
          // Using Zap icon for "AI Native Expertise"
          icon={Zap}
          title="AI Native Expertise"
          description="Gauge was founded to accelerate the adoption of AI. Gauge Data Engine powers nearly every leading AI model, and we help enterprises capture real business value from AI."
        />
        <ValueItem
          // Using Hand icon for "White Glove Service"
          icon={Hand}
          title="White Glove Service"
          description="Our extensive talent pool of forward deployed GenAI engineers works with you side-by-side to deliver powerful solutions."
        />
        <ValueItem
          // Using LayoutGrid icon for "Gauge GenAI Platform"
          icon={LayoutGrid}
          title="Gauge GenAI Platform"
          description="Our comprehensive platform to build, evaluate, and control advanced AI agents that reason over your data, take action with tools, and continuously improve from human-agent interactions."
        />
        <ValueItem
          // Using Users icon for "Deep Partnerships"
          icon={Users}
          title="Deep Partnerships"
          description="We partner with model builders OpenAI, Meta, and Cohere; CSPs Azure and AWS; and leading consulting firm BCG."
        />
      </div>
    </section>
  );
};

export default ScaleValueDeliverer;
