import React from 'react';
import { FadeIn } from './ui/FadeIn';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-[800px] mx-auto text-center">
           <FadeIn>
             <span className="glass-card px-3 py-1 rounded-full text-xs font-bold tracking-widest text-apple-gray uppercase mb-8 inline-block">
               Our Story
             </span>
           </FadeIn>
           
           <FadeIn delay="100ms">
            <h2 className="text-4xl md:text-5xl font-bold text-apple-black mb-12 leading-tight">
              不仅是制造商，<br/>
              更是您值得信赖的<span className="text-apple-blue">合作伙伴</span>。
            </h2>
           </FadeIn>

           <FadeIn delay="200ms">
            <div className="glass-card p-8 md:p-12 rounded-3xl text-left shadow-sm">
                <p className="text-xl leading-relaxed text-apple-gray mb-8 font-light">
                上海德诗英电器有限公司成立于2008年。十余年来，我们始终坚持一个简单的理念：<strong className="text-apple-black font-medium">品质至上</strong>。
                </p>
                <p className="text-xl leading-relaxed text-apple-gray font-light">
                从每一个精密的机柜门锁，到复杂的电子器械组件，我们对细节的追求近乎偏执。我们深知，在工业领域，每一个微小的部件都关乎整体的安全与效率。
                </p>
            </div>
           </FadeIn>
        </div>

        {/* Cinematic Wide Image */}
        <FadeIn delay="400ms">
          <div className="mt-16 rounded-[2rem] overflow-hidden h-[400px] md:h-[600px] relative shadow-2xl">
            {/* Updated image to a cleaner, high-tech modern architecture/office feel */}
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
              alt="Modern HQ Building" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20">
               <div className="glass-card bg-white/90 backdrop-blur-md p-6 rounded-2xl text-apple-black max-w-sm">
                 <p className="font-medium text-lg italic">"以质量求生存，以信誉求发展。"</p>
               </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;