
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-black border-b-[2px] md:border-b-[3px] border-[#FF8C00] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 md:gap-3">
          <img 
            src="https://thokerunga123-wq.github.io/image-store-/images/Logos/Gemini_Generated_Image_n14n0mn14n0mn14n-modified.png" 
            alt="Book Formatter Pro logo" 
            className="h-8 md:h-12 w-auto"
          />
          <span className="text-[#FF8C00] text-xs md:text-xl font-extrabold block tracking-tight uppercase">
            Book Formatter Pro
          </span>
        </div>
        <a 
          href="#pricing" 
          className="bg-[#FF8C00] text-black px-4 py-2 md:px-6 md:py-2.5 rounded-full font-black text-[10px] md:text-base hover:bg-white active:scale-95 shadow-[0_0_15px_rgba(255,140,0,0.2)] transition-all duration-300"
        >
          ACCESS NOW
        </a>
      </div>
    </header>
  );
};

export default Header;
