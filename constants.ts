import { Lock, Zap, Settings, ShieldCheck, Cpu } from 'lucide-react';
import { CompanyContact, CompanyStats, ServiceItem, NavItem, PricingItem } from './types';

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
  { label: "主营业务", href: "#services" },
  { label: "产品报价", href: "#pricing" },
  { label: "商业合作", href: "#cooperation" },
  { label: "人才招募", href: "#careers" },
  { label: "关于我们", href: "#about" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "数字化产品",
    description: "提供先进的工业物联网(IIoT)解决方案与数字化监控面板，实现设备远程管理与数据可视化。",
    icon: Cpu,
    // High-tech digital interface/dashboard image
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" 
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

export const PRICING_ITEMS: PricingItem[] = [
  {
    model: "MS705-3",
    name: "工业三角转舌锁",
    material: "锌合金/亮铬",
    price: "¥ 8.50"
  },
  {
    model: "MS301-1",
    name: "重型平面把手锁",
    material: "锌合金/亚光黑",
    price: "¥ 22.00"
  },
  {
    model: "LS-505",
    name: "连杆天地锁",
    material: "碳钢/镀锌",
    price: "¥ 18.00"
  },
  {
    model: "MS816-1",
    name: "通用旋钮锁",
    material: "黑色喷塑",
    price: "¥ 12.50"
  },
  {
    model: "MS401",
    name: "机柜圆柱锁",
    material: "铜芯/不锈钢",
    price: "¥ 15.00"
  }
];