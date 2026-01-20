import React from 'react';
import { SERVICES } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="mb-20 text-center md:text-left">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-bold text-apple-black mb-6">
              核心业务
            </h2>
            <p className="text-xl text-apple-gray max-w-2xl">
              精工细作，为您提供工业级的高可靠性解决方案。
            </p>
          </FadeIn>
        </div>

        {/* Updated Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            // First item (Digital Products) spans 2 columns on medium+ screens
            const isLarge = index === 0;
            
            return (
              <FadeIn 
                key={index} 
                delay={`${index * 100}ms`}
                className={`${isLarge ? 'md:col-span-2' : 'col-span-1'}`}
              >
                <div className="group relative overflow-hidden rounded-[2.5rem] glass-card flex flex-col h-[520px] hover:shadow-2xl transition-all duration-500 border border-white/60 bg-white/40">
                  
                  {/* Top: Text Content */}
                  <div className="p-10 flex-grow flex flex-col relative z-20">
                    <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-xl flex items-center justify-center mb-6 shadow-sm text-apple-black group-hover:scale-110 transition-transform duration-300">
                       <service.icon size={28} />
                    </div>
                    
                    <h3 className="text-3xl font-bold text-apple-black mb-4 tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-apple-gray text-base leading-relaxed max-w-md">
                      {service.description}
                    </p>

                    {isLarge && (
                       <div className="mt-auto inline-flex items-center text-apple-blue font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0 pt-4">
                          了解更多解决方案 <ArrowUpRight className="ml-2 w-5 h-5" />
                       </div>
                    )}
                  </div>

                  {/* Bottom: Image Section (Full Width, Fixed Height) */}
                  <div className={`w-full relative overflow-hidden shrink-0 ${isLarge ? 'h-[240px]' : 'h-[220px]'}`}>
                     {/* Subtle overlay to ensure image blends nicely if it's too bright */}
                     <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                     
                     <img 
                       src={service.image} 
                       alt={service.title}
                       className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                     />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;