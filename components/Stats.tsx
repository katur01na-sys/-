import React from 'react';
import { STATS } from '../constants';
import { FadeIn } from './ui/FadeIn';

const Stats: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Decorative blurred blob for stats background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-100/50 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-3xl md:text-5xl font-bold leading-tight mb-20 text-center text-apple-black">
              十余年专注。<br/>
              <span className="text-apple-gray text-2xl md:text-4xl block mt-4 font-normal">
                连接 <span className="text-apple-blue font-semibold">{STATS.supplyChainPartners}</span> 优质供应链，
                服务超过 <span className="text-apple-blue font-semibold">{STATS.clientsServed}</span> 商业伙伴。
              </span>
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay="100ms">
              <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center h-full justify-center">
                <span className="text-5xl font-bold tracking-tight mb-2 text-apple-black">2008</span>
                <span className="text-apple-gray text-sm font-medium uppercase tracking-widest">成立年份</span>
              </div>
            </FadeIn>
            
            <FadeIn delay="200ms">
              <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center h-full justify-center">
                <span className="text-5xl font-bold tracking-tight mb-2 text-apple-black">300+</span>
                <span className="text-apple-gray text-sm font-medium uppercase tracking-widest">服务客户</span>
              </div>
            </FadeIn>

            <FadeIn delay="300ms">
              <div className="glass-card p-8 rounded-3xl flex flex-col items-center text-center h-full justify-center">
                <span className="text-5xl font-bold tracking-tight mb-2 text-apple-black">200+</span>
                <span className="text-apple-gray text-sm font-medium uppercase tracking-widest">供应链伙伴</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;