import React from 'react';

// --- Data Structures and Icon ---

interface FeatureItem {
    id: number;
    title: string;
    description: string;
}

// Icon component (The consistent checkmark circle used for all list items)
const CheckmarkCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 19" height="1em" className="h-4 w-4 text-white/70" role="img">
        <g clipPath="url(#clipPath_Checkmark)">
            <path d="M17.5 9.5a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0z" stroke="currentColor" strokeOpacity=".2"></path>
            <circle cx="9" cy="9.5" r="8" fill="currentColor" fillOpacity=".09"></circle>
            <path fillRule="evenodd" clipRule="evenodd" d="M12.881 6.013c.373.28.449.808.169 1.18L8.831 12.82a.844.844 0 01-1.322.035l-2.531-3.03a.844.844 0 111.294-1.081l1.848 2.211 3.58-4.773a.844.844 0 011.181-.168z" fill="currentColor" fillOpacity=".7"></path>
        </g>
        {/* Note: The clip-path ID must be unique. The original HTML used a generic ID. */}
        <defs><clipPath id="clipPath_Checkmark"><rect y=".5" width="18" height="18" rx="9" fill="currentColor"></rect></clipPath></defs>
    </svg>
);

const featureData: FeatureItem[] = [
    { id: 1, title: "Generation", description: "After initial pre-training, create complex prompt-response pairs from scratch." },
    { id: 2, title: "RLHF", description: "Apply human preferences to model outputs." },
    { id: 3, title: "Red Teaming", description: "Use prompt injection techniques to find vulnerabilities." },
    { id: 4, title: "Evaluation", description: "Evaluate your model against a set of complex and diverse prompts to find weak points." },
];

// --- Feature Card Component (Inline Style) ---

const InlineFeatureCard: React.FC<FeatureItem> = ({ title, description }) => (
    <div className="flex items-start space-x-3 text-white">
        <div className="flex-shrink-0 pt-1">
            <CheckmarkCircleIcon />
        </div>
        <div>
            <h3 className="text-xl  mb-1">{title}</h3>
            <p className="text-gray-400 text-base">{description}</p>
        </div>
    </div>
);

// --- Main Component ---

const DataEngineShowcase: React.FC = () => {
    // Note: The image URL is extracted from the srcset/src in the provided HTML.

    return (
        <section id="data-engine" className="py-18 lg:py-20 bg-transparent relative text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                
                {/* === HEADER SECTION === */}
                <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12 relative z-10">
                    <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase white">
                        <span>WHAT IS THE DATA ENGINE</span>
                    </div>
                    <h2 className=" leading-snug lg:leading-[1.25] text-3xl md:text-[2.75rem] [text-wrap:balance]">
                        The One-Stop-Shop For Building AI
                    </h2>
                    <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl [text-wrap:balance] font-normal text-gray-300">
                        Data engine is the process of improving machine learning models with high quality, diverse and large datasets powered by experts. Unlock model performance with the Gauge Data Engine.
                    </p>
                </div>

                {/* === CONTENT SPLIT: LEFT (CARDS) vs. RIGHT (IMAGE) === */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    
                    {/* LEFT COLUMN: Features List */}
                    <div className="flex flex-col space-y-8">
                        
                        {/* Header for the Feature Group */}
                        <div className="text-xs leading-6 tracking-[1px] uppercase font-['geist-mono'] text-white">
                            Generative AI Data Engine
                        </div>
                        
                        {/* List of Feature Cards */}
                        <div className="space-y-6 md:space-y-8">
                            {featureData.map((feature) => (
                                <InlineFeatureCard 
                                    key={feature.id}
                                    title={feature.title}
                                    description={feature.description} id={0}                                />
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Image */}
                    <div className="relative w-full overflow-hidden rounded-lg shadow-xl">
                        <img 
                            alt="Data Engine abstract visualization"
                            loading="lazy"
                            width="648"
                            height="340"
                            decoding="async"
                            data-nimg="1"
                            className="w-full h-auto object-cover" 
                            src='/images/DataEngineer/pre-traning.webp'
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DataEngineShowcase;