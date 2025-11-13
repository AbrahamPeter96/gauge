import React from 'react';

interface DemoButtonProps {
  children: React.ReactNode;
}

const DemoButton: React.FC<DemoButtonProps> = ({ children }) => {
  return (
    <button
      type="button"
      className="relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px]"
    >
      <div className="
        font-medium justify-center flex flex-nowrap whitespace-nowrap 
        transition-transform duration-300 cursor-pointer group items-center 
        h-full leading-[150%] text-white bg-white/10 hover:bg-white/20 
        text-sm px-[17px] py-[8px] rounded-xl
      ">
        {children}
        <span className="inline-block ml-1 font-normal duration-300 w-fit transition-transform group-hover:translate-x-1 font-unicode">
          →
        </span>
      </div>
    </button>
  );
};

export default DemoButton;