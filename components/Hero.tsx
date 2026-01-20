import React from 'react';
import { ChevronRight } from 'lucide-react';
import { COMPANY_NAME, COMPANY_NAME_EN } from '../constants';
import { FadeIn } from './ui/FadeIn';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden pt-12">
      
      {/* Background Visuals - High Key */}
      <div className="absolute inset-0 z-0">
         {/* Using a bright, clean architectural image */}
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
          alt="White Architecture" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/80 to-[#fbfbfd]"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
        <FadeIn>
          <div className="glass-card px-4 py-1 rounded-full mb-6 inline-block">
            <h2 className="text-sm md:text-base font-medium text-apple-black tracking-wide">
              {COMPANY_NAME}
            </h2>
          </div>
        </FadeIn>
        
        <FadeIn delay="200ms">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-apple-black">
            技术引领<span className="text-gray-300">.</span> <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-apple-black to-gray-500">
              铸就时代
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay="400ms">
          <p className="text-lg md:text-2xl text-apple-gray max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            Since 2008. 
            <span className="hidden md:inline"> {COMPANY_NAME_EN}</span>
          </p>
        </FadeIn>

        <FadeIn delay="600ms" className="flex flex-col sm:flex-row gap-4 items-center">
          <a 
            href="#services" 
            className="bg-apple-black text-white rounded-full px-8 py-3 text-lg font-medium hover:bg-gray-800 hover:scale-105 transition-all shadow-lg flex items-center"
          >
            浏览产品
          </a>
          <a 
            href="#contact" 
            className="glass-card text-apple-black hover:bg-white px-8 py-3 rounded-full text-lg font-medium flex items-center transition-all group"
          >
            联系我们 <ChevronRight size={18} className="ml-1 text-apple-blue group-hover:translate-x-1 transition-transform" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default Hero;