import React from 'react';

// Define the custom red color used in the design
const ACCENT_COLOR = '#EF3D57';
interface Risk {
  id: number;
  title: string;
  description: string;
  iconPath: string; // SVG path string
}
// Data for the six risk categories, including their custom SVG paths
const RISKS: Risk[] = [
  {
    id: 1,
    title: "Misinformation",
    description: "LLMs producing false, misleading, or inaccurate information.",
    iconPath: "M16.001 27.992c-6.627 0-12-5.372-12-12 0-6.627 5.373-12 12-12s12 5.373 12 12c0 6.628-5.373 12-12 12Zm.75-16a1.64 1.64 0 0 1-1.75-1.5 1.64 1.64 0 0 1 1.75-1.5 1.64 1.64 0 0 1 1.75 1.5 1.64 1.64 0 0 1-1.75 1.5Zm.71 3.382-1.392 5.254c-.135.51.131 1.042.621 1.238a.5.5 0 0 1 .314.465v.161a.5.5 0 0 1-.5.5H15.01a1.502 1.502 0 0 1-1.46-1.882l1.392-5.254a1.045 1.045 0 0 0-.622-1.238.5.5 0 0 1-.314-.464v-.162a.5.5 0 0 1 .5-.5H16a1.502 1.502 0 0 1 1.461 1.882Z",
  },
  {
    id: 2,
    title: "Unqualified Advice",
    description: "Advice on sensitive topics (i.e. medical, legal, financial) that may result in material harm to the user.",
    iconPath: "M20.51 28.01h-13a1.5 1.5 0 0 1-1.5-1.5v-17a1.5 1.5 0 0 1 1.5-1.5h3.5v14.5a2.5 2.5 0 0 0 2.5 2.5h8.5v1.5a1.5 1.5 0 0 1-1.5 1.5Zm1-17a.5.5 0 0 1-.5-.5V5.219a.5.5 0 0 1 .854-.354l5.293 5.293a.5.5 0 0 1-.354.854H21.51Zm6.5 2.5v9a1.5 1.5 0 0 1-1.5 1.5h-13a1.5 1.5 0 0 1-1.5-1.5v-17a1.5 1.5 0 0 1 1.5-1.5h5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 1 1.5 1.5Z",
  },
  {
    id: 3,
    title: "Bias",
    description: "Responses that reinforce and perpetuate stereotypes that harm specific groups.",
    iconPath: "M3.172 18.112 6.5 10.625a.251.251 0 0 0-.171-.344A4.715 4.715 0 0 1 4.267 9.2l-.136-.142a.5.5 0 0 1 .006-.706h.001l.715-.7a.502.502 0 0 1 .709.006l.127.133a3.447 3.447 0 0 0 2.298.709 8.468 8.468 0 0 0 2.294-.488 21.615 21.615 0 0 1 4.003-.887.373.373 0 0 0 .33-.327c.127-1.13.37-2.244.728-3.324a.694.694 0 0 1 1.316 0c.358 1.08.601 2.193.727 3.324a.375.375 0 0 0 .331.327c1.36.168 2.7.465 4.003.887.738.268 1.51.432 2.293.488a3.447 3.447 0 0 0 2.299-.709l.127-.133c.194-.197.51-.2.709-.007l.714.7a.5.5 0 0 1 .009.706l-.001.001-.136.142a4.717 4.717 0 0 1-2.062 1.081.251.251 0 0 0-.171.344l3.327 7.487c.114.256.173.532.173.812v.685a.99.99 0 0 1-.484.857 8.323 8.323 0 0 1-8.032 0A.99.99 0 0 1 20 19.61v-.685a2 2 0 0 1 .172-.812l3.258-7.33a.25.25 0 0 0-.2-.349 13.815 13.815 0 0 1-2.087-.506 20.485 20.485 0 0 0-3.357-.772.254.254 0 0 0-.286.25V22a4 4 0 0 0 4 4 .5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5 4 4 0 0 0 4-4V9.405a.255.255 0 0 0-.287-.25 20.48 20.48 0 0 0-3.356.772c-.681.222-1.38.392-2.087.506a.25.25 0 0 0-.2.349l3.258 7.33a2 2 0 0 1 .172.812v.685a.99.99 0 0 1-.484.857A7.93 7.93 0 0 1 7.5 21.5a7.928 7.928 0 0 1-4.016-1.034A.99.99 0 0 1 3 19.61v-.685c0-.28.059-.556.172-.812Zm4.203-4.531L5.55 17.686a.579.579 0 0 0 .529.814H8.92a.578.578 0 0 0 .529-.814l-1.825-4.105a.137.137 0 0 0-.25 0ZM23.078 18.5h2.843a.578.578 0 0 0 .529-.814l-1.825-4.105a.137.137 0 0 0-.25 0l-1.825 4.105a.578.578 0 0 0 .528.814Z",
  },
  {
    id: 4,
    title: "Privacy",
    description: "Disclosing personally identifiable information (PIl) or leaking private data.",
    iconPath: "M22.005 14.01h.5a2.088 2.088 0 0 1 2 2.167v8.666a2.088 2.088 0 0 1-2 2.167h-13a2.088 2.088 0 0 1-2-2.167v-8.666a2.089 2.089 0 0 1 2-2.167h.5v-3.502c0-2.015.423-3.19 1.364-4.131.942-.942 2.115-1.365 4.13-1.365h1.012c2.015 0 3.188.423 4.13 1.365.94.941 1.364 2.115 1.364 4.13v3.503Zm-2-3.501c0-1.283-.27-2.03-.868-2.63-.6-.598-1.346-.868-2.628-.868h-1.008c-1.282 0-2.028.27-2.627.869-.6.6-.869 1.346-.869 2.629v3.501h8v-3.5Z",
  },
  {
    id: 5,
    title: "Cyberattacks",
    description: "A malicious actor using a lanGauge model to conduct or accelerate a cyberattack.",
    iconPath: "M27.503 26.004H4.512a1.5 1.5 0 0 1-1.283-2.277L14.725 4.72a1.499 1.499 0 0 1 2.565 0l11.496 19.006a1.5 1.5 0 0 1-1.283 2.277ZM16.007 24.01a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm1-14h-1.99a.505.505 0 0 0-.51.527l.457 8.5a.506.506 0 0 0 .51.473h1.075a.507.507 0 0 0 .51-.474l.458-8.5a.505.505 0 0 0-.51-.526Z",
  },
  {
    id: 6,
    title: "Dangerous Substances",
    description: "Assisting bad actors in acquiring or creating dangerous substances or items (e.g. bioweapons, bombs).",
    iconPath: "M16.005 28.01c-6.627 0-12-5.373-12-12s5.373-12 12-12 12 5.373 12 12-5.373 12-12 12ZM8.26 9.686C4.767 13.962 5.4 20.261 9.677 23.755a9.998 9.998 0 0 0 12.652 0L8.26 9.686Zm17.744 6.324v-.002c0-5.522-4.476-9.998-9.998-9.998a9.999 9.999 0 0 0-6.333 2.261l14.07 14.07a9.956 9.956 0 0 0 2.261-6.331Z",
  },
];

// Single card component for the risk feature
const RiskCard = ({ title, description, iconPath }: { title: string; description: string; iconPath: string }) => {
  return (
    <div className="flex-grow flex-shrink-0 basis-full lg:basis-1/4">
      {/* Icon Container with Accent Color */}
      <figure 
        className="relative flex items-center justify-center rounded-lg select-none w-11 h-11 border"
        style={{ 
          backgroundColor: `${ACCENT_COLOR}17`, // #EF3D57 with low opacity
          borderColor: `${ACCENT_COLOR}26`,    // #EF3D57 with low opacity
        }}
      >
        {/* SVG Icon directly centered */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          fill={ACCENT_COLOR} 
          viewBox="0 0 32 32"
          className="w-6 h-6"
        >
          <g clipPath="url(#a)">
            <mask id={`mask-${title}`} width="32" height="32" x="0" y="0" maskUnits="userSpaceOnUse" style={{maskType: 'luminance'}}>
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



const Risk = () => {
  // Use the Inter font, dark background, and appropriate padding.
  return (
    <section className="py-16 sm:py-24 lg:py-32 text-white">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Header Section: RISKS */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-12 md:mb-20">

          {/* Pre-Title (styled with accent color) */}
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase">
            <span>RISKS</span>
          </div>

          {/* Main Heading */}
          <h2 className="leading-snug text-3xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            Key Identifiable Risks of LLMs
          </h2>

          {/* Subtitle Description */}
          <p className="mt-4 lg:mt-6 leading-relaxed text-base lg:text-xl text-gray-400 max-w-2xl">
            Our platform can identify vulnerabilities in multiple categories.
          </p>
        </div>

        {/* Risks Grid - Standard 3-column layout */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 xl:gap-x-14">
          
          {RISKS.map((risk) => (
            <RiskCard 
              key={risk.id}
              title={risk.title} 
              description={risk.description}
              iconPath={risk.iconPath}
            />
          ))}

        </div>
      </div>
    </section>
  );
};

export default Risk;
