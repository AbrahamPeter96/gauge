// components/StatsSection.tsx
import React from "react";

// --- Helper component for Gradient Text ---
// This requires a bit of inline style or a dedicated class setup,
// but we'll use Tailwind's power for simplicity and apply the gradient effect
// using a custom class name and inline style for the background image.
const GradientText = ({
  children,
  size,
}: {
  children: React.ReactNode;
  size: string;
}) => {
  // The gradient style: from a purple/blue to a pink/magenta.
  const gradientStyle = {
    backgroundImage: "linear-gradient(to right, #9333ea, #db2777)", // Tailwind's fuchsia-600 to purple-600, or custom
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  };

  const fontSizeClass =
    size === "large"
      ? "text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
      : "text-3xl md:text-4xl lg:text-5xl";

  return (
    <span
      className={` ${fontSizeClass} transition-opacity duration-300`}
      style={gradientStyle}
    >
      {children}
    </span>
  );
};
// ------------------------------------------

const StatsSection = () => {
  return (
    <div className="bg-black text-white py-12 md:py-16 lg:py-20 px-4">
      {/* Headquarters Section */}
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-20 lg:mb-24">
        <p className="text-xs md:text-sm tracking-widest text-gray-400 uppercase mb-2 md:mb-3">
          HEADQUARTERS
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-white">
          Los Angeles
        </h2>
      </div>

      {/* Main Stats (Top Row) */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center text-center space-y-12 md:space-y-0 md:space-x-16 lg:space-x-32 pb-12 md:pb-16 lg:pb-20 border-b border-gray-800">
        {/* Employees */}
        <div className="flex flex-col items-center">
          <p className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-2">
            16
          </p>
          <p className="text-base md:text-lg text-gray-400">Employees</p>
        </div>

        {/* Founded (No Gradient in the image) */}
        <div className="flex flex-col items-center">
          <p className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-2">
            2025
          </p>
          <p className="text-base md:text-lg text-gray-400">Founded</p>
        </div>

        {/* Valuation (Gradient Text) */}
        <div className="flex flex-col items-center">
          <GradientText size="large">$15M</GradientText>
          <p className="text-base md:text-lg text-gray-400 mt-2">Valuation</p>
        </div>
      </div>

      {/* Sub-Stats Bar (Bottom Bar) */}
      <div className="max-w-4xl mx-auto mt-12 md:mt-16 lg:mt-20 p-6 md:p-8 lg:p-10 bg-gray-900/50 rounded-2xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0 md:gap-6">
          {/* Human Decisions */}
          <div className="flex flex-col md:flex-row items-center md:space-x-4 text-center md:text-left">
            <GradientText size="large">15B</GradientText>
            <p className="text-base md:text-lg font-light max-w-xs mt-2 md:mt-0">
              Human decisions
              <br /> to train AI models.
            </p>
          </div>

          {/* Paid to Contributors */}
          <div className="flex flex-col md:flex-row items-center md:space-x-4 text-center md:text-left">
            <GradientText size="large">$10M</GradientText>
            <p className="text-base md:text-lg font-light max-w-xs mt-2 md:mt-0">
              Paid to contributors
              <br /> globally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
