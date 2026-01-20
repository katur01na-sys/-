import { Lock, Zap, Settings, ShieldCheck } from 'lucide-react';
import { CompanyContact, CompanyStats, ServiceItem, NavItem } from './types';

export const COMPANY_NAME = "上海德诗英电器有限公司";
export const COMPANY_NAME_EN = "Shanghai Deshiying Electric Co., Ltd.";

export const STATS: CompanyStats = {
  foundedYear: 2008,
  clientsServed: "300+",
  supplyChainPartners: "200+",
};

export const CONTACT: CompanyContact = {
  phone: "13917342858",
  email: "257870817@qq.com",
  address: "上海市黄浦区科技京城A203" 
};

export const NAV_ITEMS: NavItem[] = [
  { label: "首页", href: "#home" },
  { label: "关于我们", href: "#about" },
  { label: "主营业务", href: "#services" },
  { label: "联系我们", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "机柜门锁",
    description: "高品质工业机柜门锁，提供安全可靠的防护解决方案。适用于各种电力机柜、服务器机柜及工业控制箱。",
    icon: Lock,
    // High-tech server rack/lock mechanism close-up
    image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=800" 
  },
  {
    title: "电子器械",
    description: "精密的电子器械组件与设备，满足现代化工业生产的高标准需求，涵盖各类控制模块与传感器。",
    icon: Zap,
    // Macro shot of clean circuit board/processor
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
  },
  {
    title: "供应链整合",
    description: "拥有超过200+供应链合作伙伴，确保产品交付的及时性与原材料的高品质。",
    icon: Settings,
    // Organized modern logistics/warehouse abstraction
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "定制化服务",
    description: "为超过300+客户提供量身定制的解决方案，从设计到生产的全流程服务。",
    icon: ShieldCheck,
    // Engineering blueprint/design aesthetic
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  }
];