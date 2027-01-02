const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function setText(selector, value) {
  $$(selector).forEach((el) => {
    el.textContent = value;
  });
}

function setAttr(selector, attr, value) {
  const el = $(selector);
  if (el && value) el[attr] = value;
}

function renderTiers(selector, title, tiers, note) {
  const container = $(selector);
  if (!container || !Array.isArray(tiers) || !tiers.length) return;
  container.textContent = '';

  const heading = document.createElement('div');
  heading.className = 'tier-title';
  heading.textContent = title;

  const list = document.createElement('div');
  list.className = 'tier-list';
  tiers.forEach((t) => {
    const row = document.createElement('div');
    row.className = 'tier-row';

    const meta = document.createElement('div');
    meta.className = 'tier-meta';

    const name = document.createElement('strong');
    name.textContent = t.name;

    const desc = document.createElement('span');
    desc.textContent = t.desc;

    meta.append(name, desc);

    const price = document.createElement('b');
    price.className = 'tier-price';
    price.textContent = t.price;

    row.append(meta, price);
    list.append(row);
  });

  container.append(heading, list);
  if (note) {
    const footnote = document.createElement('p');
    footnote.className = 'tier-note';
    footnote.textContent = note;
    container.append(footnote);
  }
}

function renderOptions(container, options) {
  container.textContent = '';
  options.forEach(([answer, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.answer = answer;
    btn.textContent = label;
    container.append(btn);
  });
}

export function initLanding({ siteConfig, content }) {
  setText('[data-brand-en]', siteConfig.brand.en);
  setText('[data-brand-zh]', siteConfig.brand.zh);
  setText('[data-badge]', siteConfig.badge);
  setText('[data-mirror-price]', siteConfig.mirror.price);
  setText('[data-topup-price]', siteConfig.topup.price);
  setText('[data-mirror-models]', siteConfig.mirror.models);
  setText('[data-qq]', siteConfig.support.qq);
  setText('[data-qq-group-name]', siteConfig.support.qqGroupName);
  setText('[data-run-days]', siteConfig.support.runDays);
  setText('[data-hours]', siteConfig.support.hours);
  setText('[data-warranty]', siteConfig.support.warranty);

  setAttr('[data-mirror-link]', 'href', siteConfig.mirror.url);
  setAttr('[data-topup-link]', 'href', siteConfig.topup.url);
  setAttr('[data-qq-group-link]', 'href', siteConfig.support.qqGroupUrl);

  renderTiers('[data-mirror-tiers]', content.tierTitles.mirror, siteConfig.mirror.tiers, siteConfig.mirror.tierNote);
  renderTiers('[data-topup-tiers]', content.tierTitles.topup, siteConfig.topup.tiers, siteConfig.topup.tierNote);

  const plans = { mirror: $('[data-plan="mirror"]'), topup: $('[data-plan="topup"]') };
  const recommendation = $('#recommendation');
  const questionTitle = $('#question-title');
  const quizOptions = $('#quiz-options');
  const quizNext = $('#quiz-next');

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  function highlight(plan, message, { block = 'nearest' } = {}) {
    Object.values(plans).forEach((card) => card && card.classList.remove('highlight'));
    if (recommendation) {
      recommendation.hidden = false;
      recommendation.textContent = message;
    }
    if (plans[plan]) {
      plans[plan].classList.add('highlight');
      const behavior = prefersReducedMotion?.matches ? 'auto' : 'smooth';
      plans[plan].scrollIntoView({ behavior, block });
    }
  }

  function resetQuiz() {
    questionTitle.textContent = content.quiz.q1Title;
    renderOptions(quizOptions, content.quiz.q1Options);
    quizNext.textContent = '';
    $('.progress-dot:nth-child(1)').classList.add('active');
    $('.progress-dot:nth-child(3)').classList.remove('active');
    if (recommendation) recommendation.hidden = true;
    Object.values(plans).forEach((card) => card && card.classList.remove('highlight'));
  }

  function showQuestionTwo() {
    $('.progress-dot:nth-child(3)').classList.add('active');
    questionTitle.textContent = content.quiz.q2Title;
    renderOptions(quizOptions, content.quiz.q2Options);
    quizNext.textContent = '';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'reset-quiz';
    resetBtn.textContent = '重新选择';
    resetBtn.addEventListener('click', resetQuiz);
    quizNext.append(resetBtn);
  }

  $('#quiz').addEventListener('click', (event) => {
    const option = event.target.closest('[data-answer]');
    if (!option) return;
    $$('.quiz-options button').forEach((b) => b.classList.remove('selected'));
    option.classList.add('selected');
    const answer = option.dataset.answer;
    if (answer === 'blocked' || answer === 'value') {
      highlight('mirror', content.quiz.recommendations.mirror);
    } else if (answer === 'pro') {
      highlight('topup', content.quiz.recommendations.topup);
    } else {
      showQuestionTwo();
    }
  });

  $$('[data-route]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const target = button.dataset.route;
      highlight(target, content.quiz.routeHints[target], { block: 'start' });
    });
  });

  function renderSteps(type) {
    const grid = $('#steps-grid');
    grid.textContent = '';
    content.steps[type].forEach(([n, title, body]) => {
      const article = document.createElement('article');
      article.className = 'step';
      const num = document.createElement('div');
      num.className = 'step-number';
      num.textContent = n;
      const h3 = document.createElement('h3');
      h3.textContent = title;
      const p = document.createElement('p');
      p.textContent = body;
      article.append(num, h3, p);
      grid.append(article);
    });
  }

  renderSteps('mirror');
  $$('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSteps(tab.dataset.tab);
    });
  });

  const faqList = $('#faq-list');
  faqList.textContent = '';
  content.faq.forEach(([q, a], i) => {
    const item = document.createElement('div');
    item.className = `faq-item${i === 0 ? ' open' : ''}`;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-question';
    button.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');

    const qSpan = document.createElement('span');
    qSpan.textContent = `Q：${q}`;
    const icon = document.createElement('span');
    icon.textContent = i === 0 ? '−' : '＋';
    button.append(qSpan, icon);

    const ans = document.createElement('div');
    ans.className = 'faq-answer';
    ans.textContent = `A：${a}`;

    item.append(button, ans);
    faqList.append(item);
  });

  faqList.addEventListener('click', (event) => {
    const button = event.target.closest('.faq-question');
    if (!button) return;
    const item = button.parentElement;
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span:last-child').textContent = open ? '−' : '＋';
  });

  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast || !message) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  const copyValues = {
    qq: siteConfig.support.qq,
    qqGroupUrl: siteConfig.support.qqGroupUrl,
  };

  $$('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const key = button.dataset.copy;
      const value = copyValues[key];
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement('input');
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
      }
      showToast(content.toast[key]);
    });
  });
}
