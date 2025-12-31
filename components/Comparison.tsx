
import React from 'react';
import { COMPARISONS } from '../constants';
import { XCircle, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Comparison: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading centered>The Old Way vs. The Pro Way</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 md:mt-12">
          <div className="bg-[#111] p-6 md:p-8 rounded-2xl border border-red-900/20">
            <h3 className="text-red-500 text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
              <XCircle size={20} className="md:w-6 md:h-6" /> The Struggle
            </h3>
            <ul className="space-y-3 md:space-y-4">
              {COMPARISONS.map((item, idx) => (
                <li key={idx} className="text-gray-500 line-through text-xs md:text-base leading-snug">
                  {item.old}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#1a1a1a] p-6 md:p-8 rounded-2xl border border-[#FF8C00]/20 shadow-[0_0_50px_rgba(255,140,0,0.05)]">
            <h3 className="text-[#FF8C00] text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
              <CheckCircle2 size={20} className="md:w-6 md:h-6" /> The Pro Advantage
            </h3>
            <ul className="space-y-3 md:space-y-4">
              {COMPARISONS.map((item, idx) => (
                <li key={idx} className="text-white font-medium text-xs md:text-base leading-snug">
                  {item.new}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
