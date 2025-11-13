import React from 'react';

// Define data for the three challenge cards
const CHALLENGES = [
  {
    id: 1,
    title: "Lack of high quality, trustworthy evaluation datasets (which have not been overfit on).",
    description: "The scarcity of truly independent and comprehensive datasets makes reliable AI model testing difficult.",
    // Icon 1: Gear/Settings
    Icon: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 32 32">
        <path fillRule="evenodd" d="m25.123 13.175 1.263-2.187a1 1 0 0 0-.866-1.499h-2.526a.5.5 0 0 1-.5-.5V6.466a1 1 0 0 0-1.5-.866l-2.188 1.263a.5.5 0 0 1-.683-.183l-1.264-2.187a1 1 0 0 0-1.732 0L13.864 6.68a.5.5 0 0 1-.683.183L10.993 5.6a1 1 0 0 0-1.5.866V8.99a.5.5 0 0 1-.5.5H6.466a1 1 0 0 0-.866 1.499l1.264 2.186a.5.5 0 0 1-.183.683L4.493 15.12a1 1 0 0 0 0 1.731l2.188 1.263a.5.5 0 0 1 .183.682L5.6 20.983a1 1 0 0 0 .866 1.499h2.527a.5.5 0 0 1 .5.5v2.525a1 1 0 0 0 1.5.865l2.188-1.262a.5.5 0 0 1 .683.183l1.263 2.186a1 1 0 0 0 1.732 0l1.263-2.186a.5.5 0 0 1 .683-.183l2.189 1.262a1 1 0 0 0 1.5-.865v-2.525a.5.5 0 0 1 .5-.5h2.526a1 1 0 0 0 .866-1.5l-1.263-2.186a.5.5 0 0 1 .182-.682l2.189-1.263a.999.999 0 0 0 0-1.73l-2.188-1.263a.5.5 0 0 1-.183-.683Z" clipRule="evenodd"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Lack of good product tooling for understanding and iterating on evaluation results.",
    description: "Current tools are often fragmented, making it hard for teams to analyze, debug, and rapidly improve models based on test results.",
    // Icon 2: Wrench/Tool
    Icon: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 32 32">
        <path fillRule="evenodd" d="m29.77 15.361-2.428 2.427a.75.75 0 0 1-1.061 0l-1.007-1.007a.72.72 0 0 1-.182-.629 2.015 2.015 0 0 0-.737-1.702c-.781-.781-1.602-.97-1.993-.58l-.848.848a1 1 0 0 1-1.414 0l-2.828-2.827a1 1 0 0 1 0-1.413l1.493-1.492a.487.487 0 0 0-.003-.684c-1.928-1.974-4.178-1.377-5.867-.37a.505.505 0 0 1-.579-.077l-.217-.218a.38.38 0 0 1 .008-.54c2.423-2.422 7.559-2.894 9.855-.6l3.549 3.548a.72.72 0 0 1 .182.629 2.015 2.015 0 0 0 .737 1.702c.414.508 1.05.782 1.703.736a.72.72 0 0 1 .63.183l1.006 1.006a.75.75 0 0 1 0 1.06Zm-12.673-2.14 1.683 1.683a.763.763 0 0 1 .012 1.067L8.847 26.364a2.037 2.037 0 0 1-2.91.032l-.338-.337a2.034 2.034 0 0 1 .033-2.91l10.397-9.94a.764.764 0 0 1 1.068.012Z" clipRule="evenodd"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Lack of consistency in model comparisons and reliability in reporting.",
    description: "Inconsistent methodology across organizations leads to unreliable benchmarks, making true model performance comparison nearly impossible.",
    // Icon 3: Beaker/Chemistry
    Icon: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 32 32">
        <path fillRule="evenodd" d="M3.172 18.112 6.5 10.625a.251.251 0 0 0-.171-.344A4.715 4.715 0 0 1 4.267 9.2l-.136-.142a.5.5 0 0 1 .006-.706h.001l.715-.7a.502.502 0 0 1 .709.006l.127.133a3.447 3.447 0 0 0 2.298.709 8.468 8.468 0 0 0 2.294-.488 21.615 21.615 0 0 1 4.003-.887.373.373 0 0 0 .33-.327c.127-1.13.37-2.244.728-3.324a.694.694 0 0 1 1.316 0c.358 1.08.601 2.193.727 3.324a.375.375 0 0 0 .331.327c1.36.168 2.7.465 4.003.887.738.268 1.51.432 2.293.488a3.447 3.447 0 0 0 2.299-.709l.127-.133c.194-.197.51-.2.709-.007l.714.7a.5.5 0 0 1 .009.706l-.001.001-.136.142a4.717 4.717 0 0 1-2.062 1.081.251.251 0 0 0-.171.344l3.327 7.487c.114.256.173.532.173.812v.685a.99.99 0 0 1-.484.857 8.323 8.323 0 0 1-8.032 0A.99.99 0 0 1 20 19.61v-.685a2 2 0 0 1 .172-.812l3.258-7.33a.25.25 0 0 0-.2-.349 13.815 13.815 0 0 1-2.087-.506 20.485 20.485 0 0 0-3.357-.772.254.254 0 0 0-.286.25V22a4 4 0 0 0 4 4 .5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5 4 4 0 0 0 4-4V9.405a.255.255 0 0 0-.287-.25 20.48 20.48 0 0 0-3.356.772c-.681.222-1.38.392-2.087.506a.25.25 0 0 0-.2.349l3.258 7.33a2 2 0 0 1 .172.812v.685a.99.99 0 0 1-.484.857A7.93 7.93 0 0 1 7.5 21.5a7.928 7.928 0 0 1-4.016-1.034A.99.99 0 0 1 3 19.61v-.685c0-.28.059-.556.172-.812Zm4.203-4.531L5.55 17.686a.579.579 0 0 0 .529.814H8.92a.578.578 0 0 0 .529-.814l-1.825-4.105a.137.137 0 0 0-.25 0ZM23.078 18.5h2.843a.578.578 0 0 0 .529-.814l-1.825-4.105a.137.137 0 0 0-.25 0l-1.825 4.105a.578.578 0 0 0 .528.814Z" clipRule="evenodd"/>
      </svg>
    ),
  },
];

const EvaluationChallenges = () => {
  return (
    // Outer section with a dark background and text color setup
    <section className="py-16 sm:py-20 lg:py-28 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20">
          
          {/* Pre-Title */}
          <div className="text-xs leading-6 mb-5 uppercase text-gray-400">
            <span>Evaluation Challenges</span>
          </div>
          
          {/* Main Heading */}
          <h2 className="leading-snug lg:leading-[1.25] text-3xl md:text-4xl lg:text-5xl [text-wrap:balance]">
            The State of Evaluations Today is Limiting AI Progress
          </h2>
        </div>
        
        {/* Features Grid: Responsive layout for three cards */}
        <div className="flex flex-wrap gap-y-12 md:gap-y-20 md:gap-x-6 xl:gap-x-14 justify-center">
          
          {CHALLENGES.map((challenge) => (
            <div 
              key={challenge.id} 
              // Card sizing: full width on small, approx. 1/3 to 1/4 on desktop, with max-width limits
              className="flex-grow flex-shrink-0 basis-full md:basis-[calc(50%-1.5rem)] lg:basis-1/4 max-w-lg md:max-w-xs xl:max-w-sm"
            >
              
              {/* Icon Container (matches the size and border/background of the original) */}
              <figure className="relative flex items-center justify-center rounded-xl select-none w-11 h-11 bg-white/10 border border-white/20 text-white">
                <div className="flex items-center justify-center w-6 h-6">
                  <challenge.Icon />
                </div>
              </figure>

              
              {/* Title */}
              <p className="relative mt-6 text-xl sm:text-2xl font-semibold text-white">
                {challenge.title}
              </p>
              
              {/* Description */}
              <p className="relative mt-4 text-gray-400">
                {challenge.description}
              </p>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default EvaluationChallenges;
