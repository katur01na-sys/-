import React from 'react';
import { PRICING_ITEMS, CONTACT } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { FileText, ArrowRight } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-apple-black mb-4">
              真实价格，透明公开
            </h2>
            <p className="text-lg text-apple-gray">
              我们提供极具竞争力的工业部件价格，以下为部分热销型号参考价。
            </p>
          </FadeIn>
        </div>

        <FadeIn delay="200ms">
          <div className="glass-card overflow-hidden rounded-3xl shadow-sm border border-white/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/50 border-b border-gray-100 text-apple-gray text-xs uppercase tracking-widest">
                    <th className="p-6 font-medium">产品型号</th>
                    <th className="p-6 font-medium">产品名称</th>
                    <th className="p-6 font-medium hidden md:table-cell">材质/工艺</th>
                    <th className="p-6 font-medium text-right">参考单价</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {PRICING_ITEMS.map((item, index) => (
                    <tr key={index} className="hover:bg-white/40 transition-colors">
                      <td className="p-6 text-apple-black font-semibold font-mono">{item.model}</td>
                      <td className="p-6 text-apple-black">{item.name}</td>
                      <td className="p-6 text-apple-gray hidden md:table-cell">{item.material}</td>
                      <td className="p-6 text-apple-blue font-bold text-right font-mono">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-8 bg-white/40 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 border-t border-gray-100">
              <div className="flex items-center text-apple-gray text-sm">
                 <FileText size={18} className="mr-2" />
                 <span>以上价格仅供参考，大宗采购请咨询最新折扣。</span>
              </div>
              
              <a 
                href={`mailto:${CONTACT.email}?subject=咨询：获取完整报价单&body=您好，我对贵公司的产品感兴趣，请发送一份完整的报价单。`}
                className="bg-apple-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-all flex items-center shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                联系我们获取全部报价单 <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Pricing;