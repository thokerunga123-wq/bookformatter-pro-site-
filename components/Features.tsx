
import React from 'react';
import { FEATURES } from '../constants';
import SectionHeading from './SectionHeading';
import { CheckCircle } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="bg-[#1a1a1a] py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>What You Get</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {FEATURES.map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-black border border-gray-800 p-6 md:p-8 rounded-xl relative group active:scale-[0.98] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-1 orange-gradient rounded-t-xl opacity-70"></div>
              <div className="mb-4">
                <CheckCircle className="text-[#FF8C00] w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-[#FF8C00] text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
