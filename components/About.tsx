import React from 'react';
import { FadeIn } from './ui/FadeIn';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-transparent to-white/50">
      <div className="container mx-auto px-4">
        <div className="max-w-[800px] mx-auto text-center">
           <FadeIn>
             <span className="glass-card px-3 py-1 rounded-full text-xs font-bold tracking-widest text-apple-gray uppercase mb-8 inline-block">
               公司简介
             </span>
           </FadeIn>
           
           <FadeIn delay="100ms">
            <h2 className="text-4xl md:text-5xl font-bold text-apple-black mb-12 leading-tight">
              立足上海，<span className="text-apple-blue">服务全球</span>。<br/>
              深耕工业电器领域十余载。
            </h2>
           </FadeIn>

           <FadeIn delay="200ms">
            <div className="glass-card p-8 md:p-12 rounded-3xl text-left shadow-sm">
                <p className="text-lg leading-relaxed text-apple-gray mb-6 font-light">
                  <strong className="text-apple-black font-medium">上海德诗英电器有限公司</strong> 成立于2008年，总部位于中国上海市黄浦区著名的电子产业枢纽——<span className="text-apple-black">科技京城</span>。
                </p>
                <p className="text-lg leading-relaxed text-apple-gray mb-6 font-light">
                  作为一家集研发、销售与服务为一体的现代化企业，我们始终专注于工业机柜锁具、铰链、拉手及各类高低压电器配件的供应与整合。依托上海得天独厚的地理优势与产业集群效应，我们与国内数百家优质制造企业建立了稳固的战略合作关系。
                </p>
                <p className="text-lg leading-relaxed text-apple-gray font-light">
                  十余年来，德诗英电器凭借过硬的产品质量、极具竞争力的价格体系以及快速响应的售后服务，在工业自动化、电力成套设备及电子仪器仪表行业赢得了广泛赞誉。我们的使命是为客户提供最安全、最精密的电气柜系统解决方案。
                </p>
            </div>
           </FadeIn>
        </div>

        {/* Cinematic Wide Image */}
        <FadeIn delay="400ms">
          <div className="mt-16 rounded-[2rem] overflow-hidden h-[400px] md:h-[600px] relative shadow-2xl group">
            {/* Updated image to a cleaner, high-tech modern architecture/office feel */}
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
              alt="Shanghai Modern Architecture" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20">
               <div className="glass-card bg-white/90 backdrop-blur-md p-6 rounded-2xl text-apple-black max-w-sm border-l-4 border-apple-blue">
                 <p className="font-medium text-lg italic">"始于2008，专注每一个工业细节。"</p>
               </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;