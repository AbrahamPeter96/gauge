import React from 'react';

// Define the accent color used for the pre-title, which appears white/light on the dark background.
const ACCENT_COLOR = 'rgb(203 213 225)'; // Tailwind gray-300 for the accent pre-title
interface Features {
    id: number;
    title: string;
    description: string;
    iconPath: string; // SVG path data for the icon
}
// Data for the five expertise features
const FEATURES = [
    {
        id: 1,
        title: "Red Team Staff",
        description: "1000s of red teamers trained on advanced tactics and in-house prompt engineers enable state of the art red teaming at Scale.",
        iconPath: "M23.244 17.997c-2.805 0-5.255-2.38-5.255-6.213C17.99 8.485 20.111 6 23.244 6c3.134 0 5.256 2.485 5.256 5.784 0 3.833-2.45 6.213-5.256 6.213Zm0 1.498c5.65 0 8.482 3.051 8.748 5.83a.61.61 0 0 1-.596.675H19.341a.849.849 0 0 1-.845-.77 6.367 6.367 0 0 0-1.367-3.302.594.594 0 0 1 .144-.858 10.669 10.669 0 0 1 5.971-1.575ZM8.745 17.997c-2.805 0-5.255-2.38-5.255-6.213C3.49 8.485 5.612 6 8.745 6 11.88 6 14 8.485 14 11.784c0 3.833-2.45 6.213-5.255 6.213Zm0 1.498c5.65 0 8.482 3.051 8.749 5.83a.61.61 0 0 1-.597.675H.593a.61.61 0 0 1-.596-.675c.267-2.779 3.098-5.83 8.748-5.83Z",
    },
    {
        id: 2,
        title: "Content Libraries",
        description: "Extensive libraries and taxonomies of tactics and harms ensure broad coverage of vulnerability areas",
        iconPath: "M16 27c-5.523 0-10-2.015-10-4.5v-.763a.727.727 0 0 1 1.183-.571C8.9 22.557 12.223 23.5 16 23.5c3.778 0 7.099-.943 8.817-2.334a.727.727 0 0 1 1.183.57v.764c0 2.485-4.477 4.5-10 4.5Zm0-5.5c-5.523 0-10-2.015-10-4.5v-.763a.727.727 0 0 1 1.183-.571C8.9 17.057 12.223 18 16 18c3.778 0 7.099-.943 8.817-2.334a.727.727 0 0 1 1.183.57V17c0 2.485-4.477 4.5-10 4.5Zm0-5.5c-5.523 0-10-2.015-10-4.5v-2C6 7.015 10.477 5 16 5s10 2.015 10 4.5v2c0 2.485-4.477 4.5-10 4.5Z",
    },
    {
        id: 3,
        title: "Adversarial Datasets",
        description: "Proprietary adversarial prompt sets are used to conduct systematic model vulnerability scans.",
        iconPath: "m26.8 22.096-4.365 4.566a4.364 4.364 0 0 1-3.154 1.348h-6.263a4.364 4.364 0 0 1-3.08-1.273L5.294 22.11a4.364 4.364 0 0 1-1.283-3.091v-6.254c0-1.19.486-2.33 1.347-3.154l4.592-4.39a4.364 4.364 0 0 1 3.016-1.21h6.368a4.36 4.36 0 0 1 3.091 1.283l4.313 4.33a4.365 4.365 0 0 1 1.272 3.079v6.378a4.363 4.363 0 0 1-1.21 3.015Zm-10.793.914a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm1-14h-1.99a.505.505 0 0 0-.51.526l.457 8.5a.506.506 0 0 0 .51.474h1.075a.506.506 0 0 0 .51-.474l.458-8.5a.505.505 0 0 0-.51-.526Z",
    },
    {
        id: 4,
        title: "Product Experience",
        description: "Gauge’s red teaming product was selected by the White House to conduct public assessments of models from leading AI developers.",
        iconPath: "M25.498 27.002h-19a2.5 2.5 0 0 1-2.5-2.5v-17a2.5 2.5 0 0 1 2.5-2.5h19a2.5 2.5 0 0 1 2.5 2.5v17a2.5 2.5 0 0 1-2.5 2.5Zm-18-20a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm8.5 5.5a.5.5 0 0 0-.5-.5h-19a.5.5 0 0 0-.5.5v12a.5.5 0 0 0 .5.5h19a.5.5 0 0 0 .5-.5v-12Z",
    },
    {
        id: 5,
        title: "Model-Assisted Research",
        description: "Research conducted by Gauge’s Safety, Evaluations, and Analysis Lab (SEAL) will enable model-assisted approaches.",
        iconPath: "M29.562 18.184c-.62.496-.735 1.884-1.187 3.316-.706 2.238-1.93 3.5-5.375 3.5-4.006 0-4.585-1.198-5.406-3.5C17.032 19.927 17.31 18 16 18c-1.312 0-1.032 1.927-1.594 3.5-.822 2.302-1.4 3.5-5.406 3.5-3.445 0-4.669-1.262-5.375-3.5-.452-1.432-.568-2.82-1.187-3.316a1.064 1.064 0 0 1-.438-.82V16.36a.748.748 0 0 1 .605-.736A34.75 34.75 0 0 1 9 15c4.603 0 5.123 1 7 1 1.877 0 2.397-1 7-1 2.146.01 4.287.218 6.395.623a.747.747 0 0 1 .605.736v1.006a1.063 1.063 0 0 1-.438.819ZM9 17c-4.433 0-4.37.72-3.591 3.5.482 1.72.86 2.5 3.591 2.5 3.155 0 3.04-.595 3.626-2.5.855-2.784.428-3.5-3.626-3.5Zm14 0c-4.054 0-4.482.716-3.626 3.5.586 1.905.472 2.5 3.626 2.5 2.731 0 3.109-.78 3.59-2.5.78-2.78.843-3.5-3.59-3.5Zm5.585-2.495c-.268-.037-1.11-.086-1.383-.124a.744.744 0 0 1-.595-.5c-1.673-4.887-2.181-8.071-3.573-3.734a.484.484 0 0 1-.81.191l-.493-.507a.773.773 0 0 1-.09-.96c.648-.985 2.106-2.875 3.103-2.875 1.276 0 2.414 2.123 4.242 8.017a.377.377 0 0 1-.401.492ZM9.777 10.338a.484.484 0 0 1-.81-.19c-1.393-4.338-1.9-1.154-3.574 3.732a.745.745 0 0 1-.595.501c-.273.038-1.115.087-1.383.124a.377.377 0 0 1-.4-.492C4.843 8.12 5.98 5.996 7.257 5.996c.996 0 2.454 1.89 3.103 2.875.197.302.16.7-.09.96l-.493.507Z",
    },
];

// Single card component for the expertise feature
interface FeatureCardProps {
  title: string;
  description: string;
  iconPath: string; // SVG path data for the icon
}
const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, iconPath }) => {
  return (
    <div className="flex-grow flex-shrink-0 basis-full max-w-[368px] lg:basis-1/4">
      {/* Icon Container with subtle white styling */}
      <figure 
        className="relative flex items-center justify-center rounded-lg select-none w-11 h-11 border"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.09)', // bg-white/[0.09]
          borderColor: 'rgba(255, 255, 255, 0.1)',    // border-white/10
        }}
      >
        {/* SVG Icon, color set by current text color (white in this case) */}
        <div className="relative w-6 h-6 flex items-center justify-center text-white">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 32 32"
    className="w-full h-full"
  >
    <g clipPath="url(#a)">
      <mask
        id={`mask-${title}`}
        width="32"
        height="32"
        x="0"
        y="0"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
      >
        <path fill="#fff" d="M32 0H0v32h32V0Z"></path>
      </mask>
      <g mask={`url(#mask-${title})`}>
        <path fillRule="evenodd" d={iconPath} clipRule="evenodd"></path>
      </g>
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h32v32H0z"></path>
      </clipPath>
    </defs>
  </svg>
</div>

      </figure>
      
      {/* Title and Description */}
      <p className="relative mt-6 text-2xl font-semibold text-white">
        {title}
      </p>
      <p className="relative mt-4 text-gray-400">
        {description}
      </p>
    </div>
  );
};


const Experts = () => {
  // Placeholder image URL matching the suggested dimensions and theme
  const imageUrl = "/images/ScaleEvaluation/tree.webp"; // Ensure this image exists in the public/images/ScaleEvaluation/ directory

  return (
    <section className="py-16 sm:py-24 lg:py-32 text-white">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Header Section: EXPERTS */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-12 md:mb-20">

          {/* Pre-Title */}
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-gray-300">
            <span>EXPERTS</span>
          </div>

          {/* Main Heading */}
          <h2 className="leading-snug text-3xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            Expert Red Teamers
          </h2>

          {/* Subtitle Description */}
          <p className="mt-4 lg:mt-6 leading-relaxed text-base lg:text-xl text-gray-400 max-w-2xl">
            Scale has a diverse network of experts to perform the LLM evaluation and red teaming to identify risks.
          </p>
        </div>

        {/* Image Element */}
        <div className="flex justify-center mb-16 md:mb-24">
            <img 
                alt="Expert Red Teamers" 
                loading="lazy" 
                src={imageUrl} 
                className="w-full max-w-[1088px] h-auto rounded-xl shadow-2xl shadow-gray-900/50"
            />
        </div>

        {/* Features Grid - Centered in a row layout */}
        <div className="flex flex-wrap gap-y-12 md:gap-y-16 md:gap-x-8 xl:gap-x-14 justify-center">
          
          {FEATURES.map((feature) => (
            <FeatureCard 
              key={feature.id}
              title={feature.title} 
              description={feature.description}
              iconPath={feature.iconPath}
            />
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experts;
