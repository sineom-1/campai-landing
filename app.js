import { siteConfig } from './config.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const setText = (selector, value) => $$(selector).forEach((el) => { el.textContent = value; });

setText('[data-brand-en]', siteConfig.brand.en); setText('[data-brand-zh]', siteConfig.brand.zh); setText('[data-badge]', siteConfig.badge);
setText('[data-mirror-price]', siteConfig.mirror.price); setText('[data-topup-price]', siteConfig.topup.price); setText('[data-mirror-models]', siteConfig.mirror.models);
setText('[data-wechat]', siteConfig.support.wechat); setText('[data-qq]', siteConfig.support.qq); setText('[data-run-days]', siteConfig.support.runDays); setText('[data-hours]', siteConfig.support.hours); setText('[data-warranty]', siteConfig.support.warranty);
$('[data-mirror-link]').href = siteConfig.mirror.url; $('[data-topup-link]').href = siteConfig.topup.url;
$('[data-wechat-qr]').src = siteConfig.support.wechatQr; $('[data-qq-qr]').src = siteConfig.support.qqQr;

const plans = { mirror: $('[data-plan="mirror"]'), topup: $('[data-plan="topup"]') };
const recommendation = $('#recommendation');
function highlight(plan, message) { Object.values(plans).forEach((card) => card.classList.remove('highlight')); plans[plan].classList.add('highlight'); recommendation.hidden = false; recommendation.textContent = message; plans[plan].scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
function resetQuiz() { $('#question-title').textContent = '你现在能在电脑或手机上直接打开 ChatGPT / Claude 官网吗？'; $('#quiz-options').innerHTML = '<button data-answer="blocked">打不开 / 不知道怎么弄</button><button data-answer="open">可以顺畅打开，且已有官网账号</button>'; $('#quiz-next').innerHTML = ''; $('.progress-dot:nth-child(1)').classList.add('active'); $('.progress-dot:nth-child(3)').classList.remove('active'); recommendation.hidden = true; Object.values(plans).forEach((card) => card.classList.remove('highlight')); }
function showQuestionTwo() { $('.progress-dot:nth-child(3)').classList.add('active'); $('#question-title').textContent = '你更看重性价比日常使用，还是官方原生全功能？'; $('#quiz-options').innerHTML = '<button data-answer="value">平时写作业查资料，省钱省心优先</button><button data-answer="pro">科研 / 写代码 / 重度使用，要官方原生体验</button>'; $('#quiz-next').innerHTML = '<button type="button" id="reset-quiz">重新选择</button>'; $('#reset-quiz').addEventListener('click', resetQuiz); }
$('#quiz').addEventListener('click', (event) => { const option = event.target.closest('[data-answer]'); if (!option) return; $$('.quiz-options button').forEach((b) => b.classList.remove('selected')); option.classList.add('selected'); const answer = option.dataset.answer; if (answer === 'blocked' || answer === 'value') highlight('mirror', '最适合你：省心直连版（校园网直接用，不用折腾任何配置）'); else if (answer === 'pro') highlight('topup', '最适合你：官方原版代充（自己的账号，享官方原生完整体验）'); else showQuestionTwo(); });
$$('[data-route]').forEach((button) => button.addEventListener('click', () => setTimeout(() => highlight(button.dataset.route, button.dataset.route === 'mirror' ? '已为你标记省心直连版，往下查看方案详情。' : '已为你标记官方原版代充，往下查看方案详情。'), 450)));

const steps = { mirror: [['01', '选个合适档位', '点击进入省心直连站，按需选择体验/月卡套餐。'], ['02', '网页一键登录', '按页面指引获取入口与账号，校园网或手机直接打开。'], ['03', '立刻开始提问', '选好模型直接输入问题，论文、代码、翻译马上出结果。']], topup: [['01', '确认官网可登录', '确保你的设备可以正常打开官方网页并登录自己的账号。'], ['02', '进入代充站下单', '选择需要升级的官方会员套餐（如 Plus / Pro 等），无需海外卡。'], ['03', '自动/人工快速到账', '按页面提示完成自助兑换或联系学长协助，几分钟即可生效。']] };
function renderSteps(type) { $('#steps-grid').innerHTML = steps[type].map(([n, title, body]) => `<article class="step"><div class="step-number">${n}</div><h3>${title}</h3><p>${body}</p></article>`).join(''); }
renderSteps('mirror'); $$('.tab').forEach((tab) => tab.addEventListener('click', () => { $$('.tab').forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); }); tab.classList.add('active'); tab.setAttribute('aria-selected', 'true'); renderSteps(tab.dataset.tab); }));

const faq = [['省心直连版（镜像站）和官网回答质量一样吗？','底层均接入对应顶级模型能力，日常写论文、查资料、改代码、练英语体验几乎一致，最大差别在于直连版省去了复杂的网络配置和海外账号注册门槛，性价比也更高。'],['手机和 iPad 上能用吗？需要下载软件吗？','省心直连版打开手机/平板/电脑浏览器就能直接用，不用装任何复杂软件；官方代充版升级后可在官网网页或官方正版 App 上使用。'],['我一点都不懂技术，买了不会操作怎么办？','放心！每个站点都有极简图文步骤，实在卡壳直接加页面底部的学长微信或进校园 QQ 群，1 分钟手把手帮你配好。'],['官方代充会泄露我的聊天记录或容易封号吗？','官方代充是为你自己的官网账号完成合规订阅充值，聊天记录保存在你个人官方账号内；同时下单页会附带清晰的使用注意事项，帮你避开常见风控误区。'],['我现在先用省心直连版，以后能换成官方代充吗？','完全可以，两个服务本身就是互补设计。很多同学都是大一大二先用省心直连版，到做毕设、发论文或重度开发时再按需升级官方代充。'],['遇到打不开、掉线或订单异常怎么联系售后？',`在页面底部扫码添加学长微信，或在校园 QQ 群内直接 @ 管理员并附上订单号，${siteConfig.support.runDays} ${siteConfig.support.hours}及时响应处理。`]];
$('#faq-list').innerHTML = faq.map(([q,a], i) => `<div class="faq-item"><button class="faq-question" aria-expanded="false"><span>Q：${q}</span><span>＋</span></button><div class="faq-answer">A：${a}</div></div>`).join('');
$('#faq-list').addEventListener('click', (event) => { const button = event.target.closest('.faq-question'); if (!button) return; const item = button.parentElement; const open = item.classList.toggle('open'); button.setAttribute('aria-expanded', String(open)); button.querySelector('span:last-child').textContent = open ? '−' : '＋'; });

const toast = $('#toast'); let toastTimer; function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400); }
$$('[data-copy]').forEach((button) => button.addEventListener('click', async () => { const value = button.dataset.copy === 'wechat' ? siteConfig.support.wechat : siteConfig.support.qq; try { await navigator.clipboard.writeText(value); } catch { const input = document.createElement('input'); input.value = value; document.body.appendChild(input); input.select(); document.execCommand('copy'); input.remove(); } showToast(button.dataset.copy === 'wechat' ? '已复制，打开微信粘贴添加' : '已复制群号，打开 QQ 粘贴加入'); }));
