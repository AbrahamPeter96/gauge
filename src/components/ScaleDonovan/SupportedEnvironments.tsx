import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid'; // Using a common icon library for the checkmark

// Define the structure for a single environment item
interface EnvironmentFeature {
  title: string;
  description: string;
}

// Data array containing the content for each environment feature
const environmentFeatures: EnvironmentFeature[] = [
  {
    title: 'Unclassified/CUI GovCloud',
    description: 'DISA IL4 and FedRAMP High Authorized',
  },
  {
    title: 'Classified Networks',
    description: 'Field-ready on secure government networks',
  },
  {
    title: 'Cloud Agnostic',
    description: 'Kubernetes containerized platform',
  },
];

/**
 * Renders the Supported Environments section, highlighting security and deployment flexibility.
 */
const SupportedEnvironments: React.FC = () => {
  return (
    <section className="py-8 text-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-gray-400">
            <span>Supported Environments</span>
          </div>
          <h3 className="leading-snug lg:leading-[1.25] text-3xl md:text-4xl lg:text-5xl">
            Trusted & Secure
          </h3>
          <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl font-normal text-gray-300">
            Donovan is available on classified and air gapped networks.
          </p>
        </div>

        {/* Features Grid */}
        <div className="!flex flex-wrap gap-16 md:gap-y-20 md:gap-x-6 xl:gap-x-14 justify-center">
          {environmentFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex-grow flex-shrink-0 basis-full lg:basis-1/4 md:max-w-[368px] text-center md:text-left"
            >
              {/* Icon Container - Replaces the SVG with a functional component icon */}
              <figure className="relative flex items-center justify-center rounded-lg select-none w-11 h-11 bg-white/5 border border-white/10 mx-auto md:mx-0">
                {/* Using a standard CheckIcon for the "check-mark" visual.
                  If you need the exact star-like SVG, you'd replace this with your SVG component.
                */}
                <CheckIcon className="w-6 h-6 text-white" aria-hidden="true" />
              </figure>
              
              <p className="relative mt-6 text-2xl">
                {feature.title}
              </p>
              <p className="relative mt-4 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportedEnvironments;