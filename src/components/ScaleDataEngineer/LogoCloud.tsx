import React from 'react';

// Extracted Logo Data
const LOGOS = [
  { alt: "square", src: "https://site-assets.plasmic.app/8ad778b48ab03b3ad4ff4677846017b9.svg", width: 90, height: 23 },
  { alt: "pinterest", src: "https://site-assets.plasmic.app/e7862dec637f3790e17de07c0f45568f.svg", width: 100, height: 24 },
  { alt: "meta", src: "https://site-assets.plasmic.app/f4166c8b2af53280fc7a060d5a4737e1.svg", width: 100, height: 20 },
  { alt: "gm", src: "https://site-assets.plasmic.app/0ef5b327474ee8bb60cb793e799c95c9.svg", width: 37, height: 37 },
  { alt: "adept", src: "https://site-assets.plasmic.app/2c96c7e24b32297cb25b7e17debc5939.svg", width: 70, height: 24 },
  { alt: "cohere", src: "https://site-assets.plasmic.app/0b32a02101f26cb329fd10622a108aae.svg", width: 108, height: 18 },
  { alt: "instacart", src: "https://site-assets.plasmic.app/eb06f5e951ccb7a11c2c47fadd430d74.svg", width: 111, height: 23 },
  { alt: "time_logo", src: "https://site-assets.plasmic.app/824072ae85e1e76224a1a3f91a9a3c53.svg", width: 82, height: 25 },
];

const LogoCloud: React.FC = () => {
  return (
    // Outer section with background and container styling
    <section className="py-16 black dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* === DESKTOP LAYOUT (Grid) === */}
        <div className="hidden md:block">
          {/* Grid layout for 8 columns total, each logo spans 2 columns */}
          <ul className="grid grid-cols-8 items-center justify-center gap-8 md:gap-y-16">
            {LOGOS.map((logo, index) => (
              // col-span-2 ensures 4 logos per row (4 * 2 = 8 columns)
              <li key={index} className="col-span-2 flex items-center justify-center">
                <div className="relative">
                  {/* Using standard img tags, as Next.js Image component setup is not available here */}
                  <img
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    // The 'invert' class reverses the color, useful if the logos are black/white 
                    // and you switch between light/dark mode backgrounds.
                    className="invert dark:filter-none object-contain h-8 max-w-[120px] w-auto"
                    src={logo.src}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* === MOBILE LAYOUT (Simulated Marquee/Scroll) === */}
        {/* Note: True horizontal scrolling/marquee animation usually requires a third-party library 
          or custom CSS keyframes (which Tailwind doesn't provide natively). 
          This version uses a simple horizontal scroll, which is the standard alternative.
        */}
        <div className="md:hidden">
          <div className="flex overflow-x-scroll no-scrollbar py-2 space-x-12 sm:space-x-16">
            {LOGOS.map((logo, index) => (
              <li 
                key={index} 
                className="flex-shrink-0 flex items-center justify-center list-none"
              >
                <div className="relative">
                  <img
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className="invert dark:filter-none object-contain h-6 max-w-[100px] w-auto"
                    src={logo.src}
                  />
                </div>
              </li>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;

