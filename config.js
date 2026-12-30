import { sharedPricing } from './pricing.js';

export const siteConfig = {
  brand: { en: 'CampAI', zh: '校研 AI' },
  badge: '本校学长自营 · 稳定服务校园同学 180+ 天',
  mirror: { ...sharedPricing.mirror },
  topup: { ...sharedPricing.topup },
  support: {
    qq: '959562213',
    qqGroupName: 'AI 代充交流群',
    qqGroupUrl: 'https://qm.qq.com/q/51ppGlD4E',
    runDays: '工作日/周末',
    hours: '09:00–23:30',
    warranty: '有效期内异常包补换/按天折算',
  },
};
