import React from 'react';
import { COMPANY_NAME, COMPANY_NAME_EN, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-10 text-[12px] text-apple-gray border-t border-gray-200 bg-white/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 max-w-[1024px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 border-b border-gray-200 pb-10">
           <div className="col-span-1 md:col-span-2">
             <h4 className="font-semibold text-apple-black mb-4 text-sm">{COMPANY_NAME}</h4>
             <p className="mb-2">{COMPANY_NAME_EN}</p>
             <p>专注工业电器，连接未来。</p>
           </div>
           
           <div>
             <h4 className="font-semibold text-apple-black mb-4">浏览</h4>
             <ul className="space-y-2">
               {NAV_ITEMS.map(item => (
                 <li key={item.label}><a href={item.href} className="hover:text-apple-blue transition-colors">{item.label}</a></li>
               ))}
             </ul>
           </div>

           <div>
             <h4 className="font-semibold text-apple-black mb-4">联系</h4>
             <ul className="space-y-2">
               <li>13917342858</li>
               <li>257870817@qq.com</li>
               <li>上海市黄浦区</li>
             </ul>
           </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p>Copyright © {currentYear} Shanghai Deshiying Electric Co., Ltd. 保留所有权利。</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="hover:underline">隐私政策</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:underline">使用条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;