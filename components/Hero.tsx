
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center text-center px-4 py-16 md:py-32 overflow-hidden border-b-4 md:border-b-8 border-[#FF8C00]"
      style={{
        background: `linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.95)), url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="max-w-4xl mx-auto z-10">
        <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 md:mb-8">
          Auto Format Your Book Once <br />
          <span className="text-[#FF8C00] mt-1 md:mt-2 block text-2xl md:text-6xl lg:text-7xl">Publish It Right Everywhere</span>
        </h1>
        <p className="text-gray-300 text-base md:text-xl mb-8 md:text-10 max-w-2xl mx-auto leading-relaxed">
          Book Formatter Pro turns messy Word files into clean, professional books ready for Amazon KDP and high-quality print.
        </p>
        <a 
          href="#pricing" 
          className="bg-[#FF8C00] text-black px-8 py-4 md:px-12 md:py-5 rounded-lg font-extrabold text-base md:text-xl hover:scale-105 active:scale-95 hover:shadow-[0_10px_40px_rgba(255,140,0,0.4)] transition-all inline-block w-full sm:w-auto"
        >
          Get Book Formatter Pro
        </a>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
