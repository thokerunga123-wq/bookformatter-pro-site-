
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t-[2px] md:border-t-[3px] border-[#FF8C00] py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <p className="text-gray-500 font-bold mb-8 text-xs md:text-base text-center">© 2025 Book Formatter Pro. All rights reserved.</p>
        
        <div className="flex flex-wrap justify-center gap-3 md:gap-8">
          {SOCIAL_LINKS.map((link, idx) => (
            <a 
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#FF8C00]/5 text-[#FF8C00] px-4 py-2 md:px-5 md:py-3 rounded-xl text-xs md:text-base font-bold hover:bg-[#FF8C00] hover:text-black transition-all duration-300"
            >
              <i className={`${link.icon} text-sm md:text-base`}></i>
              <span className="hidden sm:inline">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
