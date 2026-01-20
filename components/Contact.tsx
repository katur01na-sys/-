import React from 'react';
import { CONTACT } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32">
      <div className="container mx-auto px-4 text-center">
        <FadeIn>
          <h2 className="text-5xl font-bold text-apple-black mb-6">联系我们</h2>
          <p className="text-xl text-apple-gray mb-12">准备好开始合作了吗？</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <FadeIn delay="100ms" className="h-full">
            <div className="glass-card p-10 h-full flex flex-col justify-center items-center rounded-3xl hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-apple-blue flex items-center justify-center mb-6">
                <Phone size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-apple-black">致电咨询</h3>
              <p className="text-apple-gray mb-6">周一至周五 9:00 - 18:00</p>
              <a href={`tel:${CONTACT.phone}`} className="text-2xl md:text-3xl font-bold text-apple-black hover:text-apple-blue transition-colors">
                {CONTACT.phone}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay="200ms" className="h-full">
            <div className="glass-card p-10 h-full flex flex-col justify-center items-center rounded-3xl hover:-translate-y-1 transition-transform duration-300">
               <div className="w-16 h-16 rounded-full bg-blue-50 text-apple-blue flex items-center justify-center mb-6">
                <Mail size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-apple-black">发送邮件</h3>
              <p className="text-apple-gray mb-6">我们会尽快回复您的询价</p>
              <a href={`mailto:${CONTACT.email}`} className="text-xl md:text-2xl font-bold text-apple-black hover:text-apple-blue transition-colors break-all">
                {CONTACT.email}
              </a>
            </div>
          </FadeIn>
        </div>
        
        <FadeIn delay="300ms">
            <div className="mt-12 inline-block px-6 py-3 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm text-apple-gray">
                公司地址：{CONTACT.address}
            </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Contact;