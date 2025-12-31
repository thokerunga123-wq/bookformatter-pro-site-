
import React from 'react';
import { TESTIMONIALS } from '../constants';
import SectionHeading from './SectionHeading';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#1a1a1a] py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center md:text-left">
          <SectionHeading centered className="md:!text-left md:!w-auto">What Students Are Saying</SectionHeading>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 mt-4 md:mt-8">
          {TESTIMONIALS.map((t, idx) => (
            <div 
              key={idx} 
              className="rounded-lg md:rounded-xl overflow-hidden border-[1px] md:border-2 border-[#FF8C00]/30 bg-black p-1 md:p-1.5 shadow-[0_5px_15px_rgba(0,0,0,0.3)] md:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all hover:scale-[1.03] hover:border-[#FF8C00] duration-300 group"
            >
              <div className="rounded-md md:rounded-lg overflow-hidden border border-gray-800 h-full">
                <img 
                  src={t.image} 
                  alt={`Testimonial ${idx + 1}`} 
                  className="w-full h-auto object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center reveal opacity-0 translate-y-6 transition-all duration-700">
          <p className="text-gray-400 text-sm md:text-base mb-6 font-medium italic">
            "Joined over 2,500+ authors who have automated their publishing workflow."
          </p>
          <a 
            href="#pricing" 
            className="inline-block bg-[#FF8C00]/10 text-[#FF8C00] border border-[#FF8C00]/50 px-6 py-3 rounded-full font-bold text-sm md:text-base hover:bg-[#FF8C00] hover:text-black transition-all"
          >
            Join Them Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
