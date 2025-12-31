
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Comparison from './components/Comparison';
import Showcase from './components/Showcase';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import FormatAdvisor from './components/FormatAdvisor';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-6');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#FF8C00] selection:text-black scroll-smooth">
      <Header />
      
      <main>
        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out">
          <Hero />
        </div>

        {/* Trust Bar / Logo Section */}
        <div className="py-8 md:py-12 bg-[#0a0a0a] border-y border-gray-900 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
             <p className="text-center text-[10px] md:text-xs font-bold text-gray-600 uppercase tracking-[0.2em] mb-6 md:mb-8">Works Perfectly With</p>
             <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16 opacity-30 grayscale contrast-125">
                <span className="text-base md:text-2xl font-black italic">AMAZON KDP</span>
                <span className="text-base md:text-2xl font-black italic">INGRAMSPARK</span>
                <span className="text-base md:text-2xl font-black italic">LULU</span>
                <span className="text-base md:text-2xl font-black italic text-center">APPLE BOOKS</span>
             </div>
          </div>
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <Comparison />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <Features />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <FormatAdvisor />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <Showcase />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <Testimonials />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <FAQ />
        </div>

        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-75 ease-out">
          <Pricing />
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
