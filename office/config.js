import { sharedPricing } from '../pricing.js';

export const officeConfig = {
  brand: { en: 'WorkAI', zh: '职效 AI' },
  badge: '写字楼专享直连 · 稳定服务职场个人与团队 180+ 天',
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
