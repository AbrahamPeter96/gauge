import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// --- Asset Placeholders ---
// NOTE: I am using the standard HTML <img> tag for the right visual 
// to avoid the Next.js domain configuration error (next.config.js) for external placeholders.

// Placeholder for the LLM Leaderboards logo (Small icon on the left)
const LOGO_SRC = "/path-to-llm-leaderboards-logo.png";

// Placeholder image URL for the right-hand side visual (The dark leaderboard image)
// Using a generic dark visual placeholder URL that is NOT via.placeholder.com
const LEADERBOARD_VISUAL_SRC = "https://example.com/your-dark-leaderboard-visual.png";

// Using the abstract background image from the original design
const BACKGROUND_IMAGE_URL = "https://site-assets.plasmic.app/cb17054c7fa4d742e9189e57ff8f23c7.png";

// A more robust placeholder source that doesn't trigger the Next.js domain error
// If you can't add domains to next.config.js, you must use a local image or a standard <img> tag.
const PLACEHOLDER_DARK_VISUAL = "/images/Research/right-image.webp";


export const LLMLeaderboardsSection: React.FC = () => {
    return (
        // Outer section container
        <section className="py-24 relative overflow-hidden bg-black">

            {/* Background Image (Abstract pattern) */}
            <Image
                alt="Abstract background pattern"
                loading="lazy"
                decoding="async"
                data-nimg="1"
                fill
                className="absolute inset-0 object-cover w-full h-full opacity-30 z-0"
                src={BACKGROUND_IMAGE_URL}
            />

            {/* Content Container (Centered Card) */}
            <div className="container relative z-10 mx-auto flex justify-center px-4">

                {/* Main Leaderboard Card - Dark theme and rounded corners */}
                <div className="relative w-full max-w-6xl rounded-2xl bg-[#1c1d1f] shadow-2xl overflow-hidden p-0">

                    {/* Grid for internal layout (Text on left, Visual on right) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">

                        {/* Left Side: Text Content */}
                        <div className="p-10 pt-12 lg:p-14 xl:p-20 flex flex-col justify-center relative z-10">

                            {/* LOGO and Title (Aligned horizontally as requested) */}
                            <div className="flex items-center gap-3 mb-4 text-white">

                                <video
                                    src="/videos/seal-alpha.mp4" // Path to your local video file in the public folder
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-20 h-20 object-contain"
                                />

                                {/* Title */}
                                <h3 className="text-xl font-bold">
                                    LLM Leaderboards
                                </h3>
                            </div>

                            {/* Main Headline */}
                            <h2 className="text-3xl md:text-4xl text-white font-semibold mb-6">
                                Expert-Led Private Evaluations for precise and reliable LLM rankings
                            </h2>

                            {/* Mission Description */}
                            <p className="text-neutral-400 text-lg mb-8">
                                SEAL’s mission is to build robust evaluation products that
                                tackle the challenging research problems in LLM evaluation and
                                red-teaming.
                            </p>

                            {/* Learn More Link (Style matches the image: simple text link) */}
                            <div className="mt-2">
                                <Link
                                    className="text-white hover:text-[#9c83ff] transition-colors duration-200 inline-flex items-center group text-lg font-medium"
                                    href="https://Scale.com/leaderboard"
                                >
                                    Learn More
                                    <span className="inline-block ml-1 font-normal duration-300 w-fit transition-transform group-hover:translate-x-1">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </div>

                       {/* Right Side: Leaderboard Visual Container */}
<div className="relative flex-1 min-h-[300px] lg:min-h-auto overflow-hidden rounded-tr-2xl rounded-br-2xl p-0">
    <img
        alt="LLM Agentic Tool Use Leaderboard rankings visual"
        loading="lazy"
        className="w-full h-full object-contain" // keeps it fully visible without cropping
        src={PLACEHOLDER_DARK_VISUAL} // actual dark leaderboard image
    />
</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LLMLeaderboardsSection;