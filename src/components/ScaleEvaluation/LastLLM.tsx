import React from 'react'

function LastLLM() {
  return (
    <>
     {/* Middle Section: Main Heading */}
      <div className="max-w-4xl mx-auto mb-16 md:mb-20 pt-40">
        <h1 className="text-4xl font-extralight text-center md:text-8xl leading-tight">
          Enable the safety <br className="hidden md:block"/> of <span className="text-white/80">LLMs today!</span>
        </h1>
      </div>

      {/* Bottom Section: Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 pb-16 ">
        <a href='/demo' className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
          Book a Demo →
        </a>
      </div>
    </>
  )
}

export default LastLLM  