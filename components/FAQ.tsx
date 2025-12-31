
import React, { useState } from 'react';
import { FAQS } from '../constants';
import SectionHeading from './SectionHeading';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 px-4 bg-black">
      <div className="max-w-3xl mx-auto">
        <SectionHeading centered>Common Questions</SectionHeading>
        <div className="space-y-3 md:space-y-4 mt-8 md:mt-12">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-gray-800 rounded-xl md:rounded-2xl overflow-hidden transition-all"
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 md:p-6 text-left hover:bg-[#111] transition-colors"
              >
                <span className="text-sm md:text-lg font-bold text-white pr-4">{faq.q}</span>
                <div className="text-[#FF8C00] flex-shrink-0">
                  {openIdx === idx ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              {openIdx === idx && (
                <div className="p-4 md:p-6 pt-0 text-xs md:text-base text-gray-400 bg-[#111]/50 border-t border-gray-800 leading-relaxed animate-in fade-in duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
