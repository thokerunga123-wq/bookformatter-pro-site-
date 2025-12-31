
import React, { useState } from 'react';
import { PAYMENT_DETAILS } from '../constants';
import SectionHeading from './SectionHeading';
import { Copy, Check, MessageCircle } from 'lucide-react';

const Pricing: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PAYMENT_DETAILS.accountNumber).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="pricing" className="bg-[#1a1a1a] py-16 md:py-24 px-4 border-t-4 border-[#FF8C00]">
      <div className="max-w-5xl mx-auto text-center">
        <SectionHeading centered>Simple One-Time Price</SectionHeading>
        
        <div className="mb-8 md:mb-12">
          <span className="text-gray-500 text-xl md:text-2xl line-through mr-3 md:mr-4 font-bold">{PAYMENT_DETAILS.oldPrice}</span>
          <span className="text-[#FF8C00] text-5xl md:text-7xl font-extrabold block md:inline mt-1 md:mt-0">
            {PAYMENT_DETAILS.newPrice}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-10 md:mt-16 text-left">
          {/* Step 1 */}
          <div className="bg-black p-6 md:p-8 rounded-2xl border border-gray-800 flex flex-col h-full shadow-lg">
            <h3 className="text-[#FF8C00] text-lg md:text-xl font-extrabold mb-4 uppercase tracking-wider">Step 1: Payment</h3>
            <p className="text-gray-400 text-sm mb-6">Transfer payment to the following account:</p>
            
            <div className="mt-auto space-y-4">
              <div 
                onClick={handleCopy}
                className="bg-[#111] border border-[#FF8C00]/40 p-4 rounded-xl flex items-center justify-between cursor-pointer active:bg-[#222] transition-colors"
              >
                <div>
                  <span className="block text-[10px] text-[#FF8C00] font-bold uppercase mb-1">Account Number (Tap to Copy)</span>
                  <span className="text-lg md:text-xl font-mono text-white tracking-widest">{PAYMENT_DETAILS.accountNumber}</span>
                </div>
                <div className="text-[#FF8C00]">
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </div>
              </div>
              
              <div className="text-sm bg-[#111] p-3 rounded-lg border border-gray-800">
                <p className="mb-1"><span className="text-gray-500 font-bold uppercase text-[10px]">Bank:</span> <span className="text-white text-xs">{PAYMENT_DETAILS.bank}</span></p>
                <p><span className="text-gray-500 font-bold uppercase text-[10px]">Name:</span> <span className="text-white text-xs">{PAYMENT_DETAILS.accountName}</span></p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-black p-6 md:p-8 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FF8C00]/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <span className="text-[#FF8C00] text-2xl md:text-3xl font-black">2</span>
             </div>
             <h3 className="text-[#FF8C00] text-lg md:text-xl font-extrabold mb-3 md:mb-4 uppercase tracking-wider">Step 2</h3>
             <p className="text-gray-300 text-sm">Send your payment receipt via WhatsApp to our support line.</p>
          </div>

          {/* Step 3 */}
          <div className="bg-black p-6 md:p-8 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FF8C00]/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <span className="text-[#FF8C00] text-2xl md:text-3xl font-black">3</span>
             </div>
             <h3 className="text-[#FF8C00] text-lg md:text-xl font-extrabold mb-3 md:mb-4 uppercase tracking-wider">Step 3</h3>
             <p className="text-gray-300 text-sm">Get instant lifetime access to the software and all training materials.</p>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <a 
            href={PAYMENT_DETAILS.whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#FF8C00] text-black px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-lg md:text-xl hover:scale-105 active:scale-95 hover:shadow-[0_15px_50px_rgba(255,140,0,0.3)] transition-all w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
            Send Receipt & Access
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
