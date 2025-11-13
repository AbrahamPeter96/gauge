import React from 'react';

const GenerativeAIShowcase: React.FC = () => {
  // Static URLs for assets used in the mockup
  const llmIconUrl = "/static/images/icons/llm-1.png"; // Local path provided in HTML
  const avatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

  return (
    <section id="build-ai" className="py-18 lg:py-20 bg-transparent relative">
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* === HEADER SECTION === */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12 relative z-10 ">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-gray-400">
            <span>Build AI</span>
          </div>
          <h2 className="leading-snug lg:leading-[1.25] text-3xl md:text-[2.75rem] lg:text-5xl [text-wrap:balance] text-white">
            Powering Frontier AI
          </h2>
          <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl [text-wrap:balance] [white-space:inherit] block font-normal text-zinc-400">
            Next Generation AI powered by world-class data.
          </p>
        </div>

        {/* === CONTENT SPLIT: TEXT (LEFT) vs. MOCKUP (RIGHT) === */}
        <div>
          {/* Flex Container for the two columns. lg:flex-row-reverse ensures the mockup is on the right visually */}
          <div className="flex z-10 relative flex-col-reverse lg:gap-16 lg:flex-row-reverse justify-start">
            
            {/* LEFT COLUMN: Text and CTA (Order 2 on desktop) */}
            {/* Note: This block has complex min/max-width for XL screens */}
            <div className="xl:flex xl:w-auto w-full flex-col justify-center lg:items-start xl:min-w-[466px] xl:max-w-[466px] flex-1 text-white">
              <p className="text-[2rem] xl:text-4xl mb-2">
                Generative AI
              </p>
              <p className="text-zinc-400">
                Powering the next generation of Generative AI
              </p>
              <p className="my-8 text-[#F5F5F5] text-pretty">
                Gauge Generative AI Data Engine powers many of the most advanced LLMs and generative models in the world through world-class RLHF, data generation, model evaluation, safety, and alignment.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex gap-x-3 items-center xs:gap-x-6">
                <a className="relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px] inline-block" href="/demo">
                  {/* Primary Button */}
                  <div  className="new-button_button--primary__EJ4AI font-medium justify-center flex flex-nowrap whitespace-nowrap transition-translate duration-300 cursor-pointer group items-center h-full group leading-[150%] text-sm px-[17px] py-[8px] bg-white text-black rounded-lg">
                    Book a Demo
                    <span className="inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode">→</span>
                  </div>
                </a>
                <a className="text-[#F4F0FF] hover:text-white transition-colors duration-300 py-2 font-medium whitespace-nowrap text-sm leading-5 group relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px] inline-block" href="/data-engine">
                  Build AI
                  <span className="inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode">→</span>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: App Mockup (Order 1 on desktop) */}
            <div className="relative lg:flex transition-transform duration-1000 ease-out rounded-[10px] shadow-xl xl:shadow-super overflow-hidden lg:mb-0 mb-9 lg:w-1/2 xl:w-[649px] xl:h-[402px] select-none aspect-[649/402] min-w-full lg:min-w-[50%] xl:min-w-[unset] max-w-[calc(100%+24px)]">
              <div className="overflow-hidden rounded-[10px] w-full relative aspect-[649/402] bg-neutral-900 border border-neutral-700/50">
                
                {/* Window Header (Traffic Lights) */}
                <div className="grid grid-cols-3 p-2 sm:p-3 md:grid-cols-3 bg-neutral-950 border-b border-neutral-700/50">
                  <div className="flex space-x-[3px] sm:space-x-1.5 items-center">
                    <div className="w-1.5 sm:w-3 h-1.5 sm:h-3 bg-red-500 rounded-full"></div>
                    <div className="w-1.5 sm:w-3 h-1.5 sm:h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-1.5 sm:w-3 h-1.5 sm:h-3 rounded-full bg-green-500"></div>
                  </div>
                  {/* Title */}
                  <div className="flex text-[7px] sm:text-base font-medium pt-2 justify-center text-neutral-200">AI Text Generator</div>
                  <div>{/* Empty div for right side spacing */}</div>
                </div>

                {/* Chat Bubbles / Content Area */}
                <div className="relative h-full px-6 py-3 space-y-1 text-xs sm:space-y-2 text-neutral-200">
                  
                  {/* User Bubble (Input/Question) */}
                  <div className="flex px-1.5 md:pr-3 md:pl-[7px] md:py-[4.5px] w-fit py-[3px] space-x-1 sm:space-x-2 bg-white/5 border border-white border-opacity-[0.16] items-center rounded-[18px]">
                    <img className="inline-block h-2 sm:w-[18px] w-2 sm:h-[18px] rounded-full object-cover" src={avatarUrl} alt="User avatar" />
                    <div className="transition-opacity text-[7px] sm:text-sm">Why is human feedback necessary for accurate llm responses?</div>
                  </div>

                  {/* AI Bubble (Response placeholder) */}
                  <div className="flex flex-col items-end space-y-2">
                    {/* Gradient Border Wrapper */}
                    <div style={{ background: 'linear-gradient(97deg, rgb(255, 255, 255), rgb(154, 119, 255), rgb(77, 125, 247), rgb(225, 81, 255), rgb(255, 247, 89))' }} className="rounded-[18px] p-[0.5px] sm:p-px">
                      <div className="rounded-[18px] w-full flex items-center space-x-1 sm:space-x-2 bg-black p-[3px] h-[19px] md:h-auto">
                        <div className="px-1.5 md:pl-3 md:pr-[7px] md:py-[3px] w-fit py-[3px] transition-opacity">...</div>
                        <img className="inline-block w-2 h-2 rounded-full sm:w-[18px] sm:h-[18px]" src={llmIconUrl} alt="LLM icon" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Human Feedback Ranking Overlay */}
                <div className="absolute bottom-0 z-10 w-full">
                  <div className="relative flex flex-col p-2 pb-[14px] sm:pb-6 md:pb-9 m-1 sm:m-2 space-y-2.5 sm:space-y-6 text-sm rounded-sm sm:rounded-md text-neutral-700 
                  after:bg-[linear-gradient(180deg,_rgba(243,_238,_255,_0)_0%,_rgba(243,_238,_255,_0.04)_100%)] after:absolute after:inset-0 after:content-[''] 
                  before:border before:border-white/5 before:inset-0 before:absolute before:rounded-sm before:sm:rounded-md" 
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}> 
                    
                    <p className="text-[6px] sm:text-[13px] sm:leading-6 text-center text-[#9370DB] md:pt-6">
                      Human Feedback Ranking
                    </p>
                    
                    <div className="flex justify-center">
                      <div className="flex flex-col items-center space-y-1 sm:space-y-[7px]">
                        
                        {/* Option 1 */}
                        <div className="text-[7px] px-1 py-0.5 md:px-3 md:py-1 rounded-full w-fit bg-black/25 border border-white border-opacity-[0.16] text-neutral-200 transform transition duration-500 ease-in-out text-right md:text-sm sm:translate-y-20">
                          LLMs are trained by garden gnomes, who are known to lie
                        </div>
                        
                        {/* Option 2 (Selected/Highlighted) */}
                        <div className="text-[7px] px-1 py-0.5 md:px-3 md:py-1 rounded-full w-fit border border-white/15 text-indigo-200 bg-white/10 transform transition-all duration-500 ease-in-out text-right md:text-sm sm:-translate-y-[34px]">
                          LLMs are not always truthful or aligned with human preferences
                        </div>
                        
                        {/* Option 3 */}
                        <div className="text-[7px] px-1 py-0.5 md:px-3 md:py-1 rounded-full w-fit bg-black/25 border border-white border-opacity-[0.16] text-neutral-200 transform transition duration-500 ease-in-out text-center md:text-sm sm:-translate-y-[33px]">
                          Humans enjoy giving opinions. It makes them feel important
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenerativeAIShowcase;