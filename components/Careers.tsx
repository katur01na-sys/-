import React from 'react';
import { CONTACT } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { Briefcase, Send } from 'lucide-react';

const Careers: React.FC = () => {
  return (
    <section id="careers" className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50/50 -z-10"></div>
      
      <div className="container mx-auto px-4 max-w-[1024px]">
        <FadeIn>
          <div className="glass-card rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-xl border border-white/80 relative overflow-hidden">
            
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

            <div className="flex-1 text-center md:text-left z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white text-apple-black shadow-sm mb-6">
                <Briefcase size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-apple-black mb-4">
                人才招募
              </h2>
              <p className="text-lg text-apple-gray mb-6 leading-relaxed">
                我们正在寻找充满激情、追求卓越的伙伴加入德诗英。如果您在电气工程、销售或供应链管理方面有独特见解，欢迎加入我们。
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                 <span className="px-3 py-1 rounded-full bg-white/60 text-xs font-medium text-apple-gray border border-white">五险一金</span>
                 <span className="px-3 py-1 rounded-full bg-white/60 text-xs font-medium text-apple-gray border border-white">年终奖金</span>
                 <span className="px-3 py-1 rounded-full bg-white/60 text-xs font-medium text-apple-gray border border-white">专业培训</span>
              </div>
            </div>

            <div className="flex-shrink-0 z-10">
              <a 
                href={`mailto:${CONTACT.email}?subject=应聘简历投递&body=您好，这是我的简历（请附上附件）。`}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-apple-blue rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1"
              >
                <span>一键投递简历</span>
                <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="mt-4 text-xs text-center text-apple-gray">
                简历将直接发送至 HR 邮箱
              </p>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Careers;