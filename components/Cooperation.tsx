import React from 'react';
import { CONTACT } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { Handshake, Globe2, Building2, ArrowRight } from 'lucide-react';

const Cooperation: React.FC = () => {
  return (
    <section id="cooperation" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-apple-black mb-6">
              商业合作
            </h2>
            <p className="text-xl text-apple-gray max-w-2xl mx-auto">
              共创共赢，我们期待与各界伙伴建立长期稳定的战略合作关系。
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Card 1: Channel Partners */}
          <FadeIn delay="100ms" className="h-full">
            <div className="glass-card p-8 rounded-[2rem] h-full flex flex-col hover:shadow-lg transition-shadow border border-white/60">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-apple-blue flex items-center justify-center mb-6">
                <Globe2 size={28} />
              </div>
              <h3 className="text-2xl font-bold text-apple-black mb-4">区域代理招募</h3>
              <p className="text-apple-gray mb-8 flex-grow leading-relaxed">
                诚邀全国各省市优秀的机电产品经销商、系统集成商加入我们的销售网络。我们将提供极具竞争力的产品折扣、技术培训及市场推广支持。
              </p>
              <a 
                href={`mailto:${CONTACT.email}?subject=商业合作：申请成为区域代理&body=您好，我有意向成为贵公司的区域代理，请联系我。`}
                className="flex items-center font-semibold text-apple-blue hover:text-blue-700 transition-colors mt-auto"
              >
                申请加入 <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </FadeIn>

          {/* Card 2: Supply Chain */}
          <FadeIn delay="200ms" className="h-full">
            <div className="glass-card p-8 rounded-[2rem] h-full flex flex-col hover:shadow-lg transition-shadow border border-white/60">
              <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mb-6">
                <Handshake size={28} />
              </div>
              <h3 className="text-2xl font-bold text-apple-black mb-4">供应商入驻</h3>
              <p className="text-apple-gray mb-8 flex-grow leading-relaxed">
                我们持续寻找高品质的原材料供应商及代工合作伙伴。如果您拥有优质的锌合金、不锈钢加工能力或电子元器件货源，欢迎联系采购部。
              </p>
              <a 
                href={`mailto:${CONTACT.email}?subject=商业合作：供应商自荐&body=您好，我想向贵公司推荐我们的产品/服务。`}
                className="flex items-center font-semibold text-apple-blue hover:text-blue-700 transition-colors mt-auto"
              >
                提交资料 <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </FadeIn>

          {/* Card 3: Project Customization */}
          <FadeIn delay="300ms" className="h-full">
            <div className="glass-card p-8 rounded-[2rem] h-full flex flex-col hover:shadow-lg transition-shadow border border-white/60">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                <Building2 size={28} />
              </div>
              <h3 className="text-2xl font-bold text-apple-black mb-4">工程项目合作</h3>
              <p className="text-apple-gray mb-8 flex-grow leading-relaxed">
                针对大型电力工程、数据中心建设及工业自动化项目，我们提供专项定制服务与大宗采购方案。资深工程师团队全程对接，确保项目交付。
              </p>
              <a 
                href={`mailto:${CONTACT.email}?subject=商业合作：工程项目咨询&body=您好，我有一个项目想咨询合作事宜。`}
                className="flex items-center font-semibold text-apple-blue hover:text-blue-700 transition-colors mt-auto"
              >
                项目咨询 <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default Cooperation;