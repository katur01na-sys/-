import React from 'react';
import { SERVICES } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  const MainIcon = SERVICES[0].icon;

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

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[420px]">
          
          {/* Main Card - Large */}
          <div className="lg:col-span-2 row-span-1 md:row-span-2 group relative overflow-hidden rounded-[2rem] glass-card transition-all duration-500">
            <div className="absolute inset-0 p-10 z-10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md flex items-center justify-center mb-6 shadow-sm text-apple-black">
                   <MainIcon size={24} />
                </div>
                <h3 className="text-3xl font-bold text-apple-black mb-3">{SERVICES[0].title}</h3>
                <p className="text-lg text-apple-gray max-w-md leading-relaxed">{SERVICES[0].description}</p>
              </div>
              
              <div className="flex items-center text-apple-black font-semibold opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                <span>了解更多</span>
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </div>
            </div>
            
            <img 
              src={SERVICES[0].image} 
              alt={SERVICES[0].title}
              className="absolute right-[-10%] bottom-[-10%] w-[80%] h-[80%] object-contain object-bottom transform translate-y-10 group-hover:translate-y-0 group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
            />
          </div>

          {/* Secondary Cards */}
          {SERVICES.slice(1).map((service, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-[2rem] glass-card transition-all duration-500 ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
               <div className="absolute inset-0 p-8 z-10 flex flex-col h-full">
                <div className="w-10 h-10 rounded-xl bg-white/50 backdrop-blur-sm flex items-center justify-center mb-4 text-apple-black">
                   <service.icon size={20} />
                </div>
                <h3 className="text-2xl font-bold text-apple-black mb-2">{service.title}</h3>
                <p className="text-apple-gray text-sm leading-relaxed mb-4">{service.description}</p>
              </div>
              
              {/* Subtle gradient overlay instead of heavy image */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-blue-50/30"></div>
              
              <img 
                src={service.image} 
                className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-xl shadow-lg transform rotate-[-5deg] group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 opacity-80" 
                alt=""
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;