import React from "react";

// --- Data Structures and Icons ---

interface Feature {
  title: string;
  description: string;
  IconComponent: React.FC;
}

// Checkmark icon matching the image (used for the bullet point)
const CheckmarkCircleIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 18 19"
    height="1em"
    className="h-4 w-4 text-white/70"
    role="img"
  >
    <g clipPath="url(#clip0_0_1)">
      <path
        d="M17.5 9.5a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0z"
        stroke="currentColor"
        strokeOpacity=".2"
      ></path>
      <circle
        cx="9"
        cy="9.5"
        r="8"
        fill="currentColor"
        fillOpacity=".09"
      ></circle>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.881 6.013c.373.28.449.808.169 1.18L8.831 12.82a.844.844 0 01-1.322.035l-2.531-3.03a.844.844 0 111.294-1.081l1.848 2.211 3.58-4.773a.844.844 0 011.181-.168z"
        fill="currentColor"
        fillOpacity=".7"
      ></path>
    </g>
    <defs>
      <clipPath id="clip0_0_1">
        <rect y=".5" width="18" height="18" rx="9" fill="currentColor"></rect>
      </clipPath>
    </defs>
  </svg>
);
// The other three icons are no longer needed as the visual uses a single checkmark bullet style.
const WalletIcon: React.FC = () => <></>;
const ChartIcon: React.FC = () => <></>;
const GlobeIcon: React.FC = () => <></>;

const featuresData: Feature[] = [
  {
    title: "Quality",
    description:
      "Gauge can provide the core tenet of any dataset with high-quality labels from domain experts.",
    IconComponent: CheckmarkCircleIcon,
  },
  {
    title: "Cost Effective",
    description:
      "Easily find, categorize, and fix model failures with Gauge’s Data Engine. Then, optimize labeling spend with high-value curated data.",
    IconComponent: CheckmarkCircleIcon,
  },
  {
    title: "Scalability",
    description:
      "Gauge's data engine can support any ML project from lower-volume experiments to high-volume production projects. Gauge up, or down, as needed.",
    IconComponent: CheckmarkCircleIcon,
  },
  {
    title: "Diversity",
    description:
      "Gauge delivers the greatest variety and diversity of data to help deliver the greatest value to your model performance.",
    IconComponent: CheckmarkCircleIcon,
  },
];

// --- MODIFIED FeatureCard Component to match the image style ---
const FeatureCard: React.FC<Feature> = ({
  title,
  description,
  IconComponent,
}) => (
  // Uses flex to align the icon/title/description horizontally
  <div className="flex items-start space-x-3 w-full">
    {/* Icon/Checkmark area */}
    <div className="flex-shrink-0 pt-1">
      <IconComponent />
    </div>

    {/* Content area: Title and Description */}
    <div className="flex-grow">
      <h3 className="relative text-xl font-sans text-white">{title}</h3>
      <p className="relative mt-2 text-base text-gray-400">{description}</p>
    </div>
  </div>
);

// --- Main Component: FeaturesShowcase ---

const FeaturesShowcase: React.FC = () => {
  // Using the image provided in the prompt for maximum accuracy
  const imageSource = "/images/DataEngineer/FeatureShow.webp"; // Placeholder for the actual uploaded image URL

  const imageAspectClasses = "aspect-[4/3]"; // or aspect-square for equal sides

  return (
    <section className="bg-black text-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* === HEADER SECTION (Kept for completeness) === */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase font-['geist-mono'] text-gray-400">
            <span>TRUSTED</span>
          </div>
          <h2 className="font-sans leading-snug lg:leading-[1.25] text-3xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            The Best In The Business
          </h2>
          <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl [text-wrap:balance] font-normal text-gray-300">
            The Gauge Data Engine is trusted by the world’s leading ML teams to
            accelerate the development of their models. The Gauge of our
            operations, experts, and quality is unmatched in the industry.
          </p>
        </div>

        {/* === CONTENT SPLIT: LEFT DIV (CARDS) vs. RIGHT DIV (IMAGE) === */}
        {/* <div className="grid grid-cols-5 lg:grid-cols-2 gap-12 lg:gap-24">

     <div className="lg:order-1 flex flex-col gap-8 md:gap-10 justify-center">
       {featuresData.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
       ))}
     </div>

     <div className={`relative w-full overflow-hidden lg:order-2 self-center ${imageAspectClasses}`}>
      <img
       alt="Abstract 3D data structure"
       loading="lazy"
       src={imageSource}
       className="w-full h-full object-contain" // Use object-contain to prevent the abstract image from being cropped
      />
     </div>
    </div> */}
        {/* === CONTENT SPLIT: 40/60 ratio for bigger image === */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* LEFT COLUMN: Cards - Takes 2 columns (40%) */}
          <div className="lg:col-span-2 lg:order-1 flex flex-col gap-8 md:gap-10 justify-center">
            {featuresData.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>

          {/* RIGHT COLUMN: Image - Takes 3 columns (60%) */}
          <div className="lg:col-span-3 relative w-full overflow-hidden lg:order-2 self-center">
            <div className="w-full h-full min-h-[400px] lg:min-h-[600px]">
              <img
                alt="Abstract 3D data structure"
                loading="lazy"
                src={imageSource}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;
