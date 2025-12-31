
import React from 'react';
import SectionHeading from './SectionHeading';

const Showcase: React.FC = () => {
  return (
    <section className="bg-black py-16 md:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Inside The Software</SectionHeading>
        
        <div className="space-y-12 md:space-y-16 mt-8">
          <div className="text-center group">
            <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl shadow-orange-900/10 border-2 md:border-4 border-[#FF8C00]/20 hover:border-[#FF8C00]/50 mb-4 md:mb-6 transition-all duration-500 bg-[#0a0a0a] p-1 md:p-2">
              <img 
                src="https://thokerunga123-wq.github.io/image-store-/images/banners/PhotoshopExtension_Image%20(1).png" 
                alt="Software Interface" 
                className="w-full h-auto rounded-lg md:rounded-xl"
                loading="lazy"
              />
            </div>
            <p className="text-gray-500 text-sm md:text-lg italic px-4">Main interface while formatting a real book project.</p>
          </div>

          <div className="text-center group">
            <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl shadow-orange-900/10 border-2 md:border-4 border-[#FF8C00]/20 hover:border-[#FF8C00]/50 mb-4 md:mb-6 transition-all duration-500 bg-[#0a0a0a] p-1 md:p-2">
              <img 
                src="https://thokerunga123-wq.github.io/image-store-/images/banners/Screenshot%202025-12-31%20182335.png" 
                alt="One Click Formatting" 
                className="w-full h-auto rounded-lg md:rounded-xl"
                loading="lazy"
              />
            </div>
            <p className="text-gray-500 text-sm md:text-lg italic px-4">One click turns raw docs into professional layouts.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
