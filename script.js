const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const dialog = document.querySelector('#detail-dialog');
const dialogType = document.querySelector('#dialog-type');
const dialogTitle = document.querySelector('#dialog-title');
const dialogLead = document.querySelector('#dialog-lead');
const dialogMetrics = document.querySelector('#dialog-metrics');
const dialogBody = document.querySelector('#dialog-body');
const dialogAction = document.querySelector('#dialog-contact');

const defaultTranslations = Object.fromEntries(
  [...document.querySelectorAll('[data-i18n]')].map((element) => [element.dataset.i18n, element.innerHTML])
);

const englishTranslations = {
  skip: 'Skip to main content',
  navFocus: 'Focus',
  navProjects: 'Projects',
  navTeam: 'Team',
  navInsights: 'Insights',
  navContact: 'Contact',
  systemActive: 'SYSTEM ONLINE',
  heroEyebrow: 'Information technology · Research · Development',
  heroLead: 'We turn data-driven research into technology that works in the real world.',
  viewProjects: 'View projects <span aria-hidden="true">→</span>',
  ourFocus: 'Our focus <span aria-hidden="true">↓</span>',
  railResearch: '<b>01</b> Research',
  railData: '<b>02</b> Data',
  railEngineering: '<b>03</b> Engineering',
  focusLabel: '<span>01</span> Our focus',
  focusHeading: 'Define the problem.<br>Test with data.<br><em>Solve with technology.</em>',
  focusSummary: 'We combine research methods, software, and data analysis to create measurable outcomes for organizations and society.',
  focusDataTitle: 'Data and artificial intelligence',
  focusDataText: 'Data modeling, machine learning, and decision-support systems.',
  focusInfraTitle: 'Digital infrastructure',
  focusInfraText: 'Resilient architecture, cloud systems, and information security.',
  focusHumanTitle: 'Human-centered technology',
  focusHumanText: 'User research, accessibility, and digital service design.',
  learnMore: 'Learn more <span>↗</span>',
  projectsLabel: '<span>02</span> Featured projects',
  projectsHeading: 'From research<br><em>to real outcomes.</em>',
  methodLabel: '<span>03</span> Our method',
  methodHeading: 'Open, evidence-driven work.',
  methodSummary: 'At every stage, we work with stakeholders, test assumptions early, and measure outcomes.',
  workTogether: 'Work with us <span>→</span>',
  step1Title: 'Understand the problem',
  step1Text: 'Define the need, context, and success criteria.',
  step2Title: 'Research and validate',
  step2Text: 'Collect evidence and test assumptions through experiments.',
  step3Title: 'Build and test',
  step3Text: 'Create a working solution and evaluate it in use.',
  step4Title: 'Deploy and measure',
  step4Text: 'Deploy sustainably and measure real-world impact.',
  teamLabel: '<span>04</span> Our team',
  teamHeading: 'Many disciplines,<br><em>one purpose.</em>',
  teamSummary: 'Researchers, engineers, and designers approach problems from different angles and build solutions as one team.',
  statProjects: 'projects delivered',
  statFields: 'research fields',
  statPartners: 'partner organizations',
  statOpen: 'open solutions',
  insightsLabel: '<span>05</span> Research and insights',
  insightsHeading: 'An <em>open knowledge</em> repository.',
  insightsSummary: 'Browse reports, articles, and practical guides by topic.',
  filterAll: 'All',
  filterResearch: 'Research',
  filterArticle: 'Articles',
  filterGuide: 'Guides',
  contactLabel: '<span>06</span> Contact',
  contactHeading: 'Good questions<br><em>start great collaborations.</em>',
  contactSummary: 'Tell us about your research, technology project, or idea for collaboration.',
  formName: 'Your name',
  formEmail: 'Email',
  formTopic: 'Topic',
  topicResearch: 'Research collaboration',
  topicTechnology: 'Technology project',
  topicConsulting: 'Consulting',
  topicOther: 'Other',
  formMessage: 'Brief message',
  formSubmit: 'Send message <span>→</span>',
  imageCredit: 'Hero image: <a href="https://wikimediafoundation.org/news/2018/01/09/technology-department-highlights/" target="_blank" rel="noreferrer">Wikimedia Foundation</a>, CC BY-SA'
};

const messages = {
  mn: {
    pageTitle: 'Үндсэн веб — Технологи ба судалгаа',
    pageDescription: 'Үндсэн веб — мэдээллийн технологи, судалгаа, хөгжүүлэлтийн танилцуулга.',
    menuOpen: 'Цэс нээх', menuClose: 'Цэс хаах', nav: 'Үндсэн цэс', language: 'Хэл сонгох',
    heroAlt: 'Орчин үеийн серверийн дэд бүтцийн орчин', focusAria: 'Судалгааны чиглэлүүд', statsAria: 'Үр дүнгийн тоо', filterAria: 'Нийтлэлийг төрлөөр шүүх', close: 'Хаах',
    challenge: 'Сорилт', result: 'Үр дүн', pdfDownload: 'PDF татах', workTogether: 'Хамтран ажиллах', summary: 'Хураангуй үзэх',
    format: 'татах формат', primaryLanguage: 'үндсэн хэл', accessType: 'хандалтын төрөл', open: 'Нээлттэй',
    publicationChallenge: 'Энэ материалын бүрэн эх, зохиогчийн мэдээлэл болон холбогдох өгөгдлийг нийтлэхэд бэлэн бүтэцтэй.',
    publicationReady: 'Бүрэн материалыг доорх товчоор татаж авна уу.',
    publicationPending: 'Одоогоор танилцуулгын хураангуйг харуулж байна. PDF материалыг CMS-д оруулмагц татах товч автоматаар идэвхжинэ.',
    emailSubject: 'Үндсэн веб', emailName: 'Нэр', emailAddress: 'И-мэйл', emailOpening: 'Таны и-мэйл апп нээгдэж байна...'
  },
  en: {
    pageTitle: 'Undsen Web — Technology and Research',
    pageDescription: 'Undsen Web — information technology, research, and development.',
    menuOpen: 'Open menu', menuClose: 'Close menu', nav: 'Main navigation', language: 'Choose language',
    heroAlt: 'Modern server infrastructure environment', focusAria: 'Research focus areas', statsAria: 'Results at a glance', filterAria: 'Filter publications by type', close: 'Close',
    challenge: 'Challenge', result: 'Outcome', pdfDownload: 'Download PDF', workTogether: 'Work with us', summary: 'View summary',
    format: 'download format', primaryLanguage: 'primary language', accessType: 'access type', open: 'Open',
    publicationChallenge: 'The structure is ready for the full publication, author information, and supporting data.',
    publicationReady: 'Download the full publication using the button below.',
    publicationPending: 'This preview currently shows the summary. The download button will activate automatically when a PDF is uploaded in the CMS.',
    emailSubject: 'Undsen Web', emailName: 'Name', emailAddress: 'Email', emailOpening: 'Opening your email app...'
  }
};

let currentLanguage = 'mn';
let projectDetails = {};
let publicationDetails = {};
let contentRequest = 0;

function escapeHTML(value = '') {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]);
}

function safeMediaURL(value = '') {
  const path = String(value).trim();
  return /^\/?assets\/uploads\/[a-z0-9._/-]+$/i.test(path) ? path : '';
}

function t(key) {
  return currentLanguage === 'en' ? englishTranslations[key] : defaultTranslations[key];
}

function message(key) {
  return messages[currentLanguage][key];
}

function categoryLabel(category) {
  return t({ research: 'filterResearch', article: 'filterArticle', guide: 'filterGuide' }[category]);
}

async function setLanguage(language, updateURL = true) {
  currentLanguage = language === 'en' ? 'en' : 'mn';
  document.documentElement.lang = currentLanguage;
  document.title = message('pageTitle');
  document.querySelector('meta[name="description"]').content = message('pageDescription');

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translated = t(element.dataset.i18n);
    if (translated) element.innerHTML = translated;
  });

  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === currentLanguage));
  });
  document.querySelector('.language-switch').setAttribute('aria-label', message('language'));
  nav.setAttribute('aria-label', message('nav'));
  menuButton.setAttribute('aria-label', message('menuOpen'));
  document.querySelector('.hero-image').alt = message('heroAlt');
  document.querySelector('.focus-grid').setAttribute('aria-label', message('focusAria'));
  document.querySelector('.stats').setAttribute('aria-label', message('statsAria'));
  document.querySelector('.publication-toolbar').setAttribute('aria-label', message('filterAria'));
  document.querySelector('.dialog-close').setAttribute('aria-label', message('close'));

  try { localStorage.setItem('undsen-language', currentLanguage); } catch (_) { /* Storage may be disabled. */ }
  if (updateURL) {
    const url = new URL(window.location.href);
    if (currentLanguage === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    history.replaceState({}, '', url);
  }

  await loadCMSContent(currentLanguage);
}

document.querySelector('.language-switch').addEventListener('click', (event) => {
  const button = event.target.closest('[data-language]');
  if (button && button.dataset.language !== currentLanguage) setLanguage(button.dataset.language);
});

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? message('menuOpen') : message('menuClose'));
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', message('menuOpen'));
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

function openDialog(content, action = null) {
  dialogType.textContent = content.type;
  dialogTitle.textContent = content.title;
  dialogLead.textContent = content.lead;
  dialogMetrics.innerHTML = content.metrics.map(({ value, label }) => (
    `<div><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`
  )).join('');
  dialogBody.innerHTML = `<h3>${message('challenge')}</h3><p>${escapeHTML(content.challenge)}</p><h3>${message('result')}</h3><p>${escapeHTML(content.result)}</p>`;

  if (action?.href) {
    dialogAction.href = action.href;
    dialogAction.setAttribute('download', '');
    dialogAction.innerHTML = `${message('pdfDownload')} <span>↓</span>`;
  } else {
    dialogAction.href = '#contact';
    dialogAction.removeAttribute('download');
    dialogAction.innerHTML = `${message('workTogether')} <span>→</span>`;
  }

  dialog.showModal();
}

document.addEventListener('click', (event) => {
  const projectButton = event.target.closest('[data-project]');
  if (projectButton && projectDetails[projectButton.dataset.project]) {
    openDialog(projectDetails[projectButton.dataset.project]);
    return;
  }

  const publicationButton = event.target.closest('.publication-open');
  if (publicationButton) {
    const publication = publicationDetails[publicationButton.dataset.publication];
    if (!publication) return;
    openDialog({
      type: `${categoryLabel(publication.category)} · ${publication.year}`,
      title: publication.title,
      lead: publication.summary,
      metrics: [
        { value: 'PDF', label: message('format') },
        { value: currentLanguage.toUpperCase(), label: message('primaryLanguage') },
        { value: message('open'), label: message('accessType') }
      ],
      challenge: message('publicationChallenge'),
      result: publication.file
        ? message('publicationReady')
        : message('publicationPending')
    }, publication.file ? { href: publication.file } : null);
  }
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialogAction.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector('.publication-toolbar').addEventListener('click', (event) => {
  const button = event.target.closest('.filter-button');
  if (!button) return;

  const filter = button.dataset.filter;
  document.querySelectorAll('.filter-button').forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.publication-card').forEach((item) => {
    item.hidden = filter !== 'all' && item.dataset.category !== filter;
  });
});

function renderProjects(projects) {
  projectDetails = Object.fromEntries(projects.map((project) => [project.slug, {
    type: `${project.type} · ${project.year}`,
    title: project.title,
    lead: project.lead,
    metrics: project.metrics,
    challenge: project.challenge,
    result: project.result
  }]));

  document.querySelector('.project-list').innerHTML = projects.map((project) => `
    <button class="project-row visible" type="button" data-project="${escapeHTML(project.slug)}">
      <span class="project-year">${escapeHTML(project.year)}</span>
      <div><p class="project-type">${escapeHTML(project.type)}</p><h3>${escapeHTML(project.title)}</h3></div>
      <p>${escapeHTML(project.summary)}</p>
      <span class="project-arrow" aria-hidden="true">↗</span>
    </button>
  `).join('');
}

function renderTeam(team) {
  const allowedColors = new Set(['cyan', 'dark', 'red', 'lime']);
  document.querySelector('.team-grid').innerHTML = team.map((member) => {
    const color = allowedColors.has(member.color) ? member.color : 'cyan';
    return `
      <article class="team-member visible">
        <div class="member-portrait portrait-${color}" aria-hidden="true"><span>${escapeHTML(member.initials)}</span><i></i></div>
        <p class="member-role">${escapeHTML(member.role)}</p><h3>${escapeHTML(member.name)}</h3>
        <p>${escapeHTML(member.bio)}</p>
      </article>
    `;
  }).join('');
}

function renderPublications(publications) {
  const allowedArt = new Set(['ai', 'data', 'security', 'network', 'human', 'cloud']);
  publicationDetails = Object.fromEntries(publications.map((publication) => [publication.slug, {
    ...publication,
    file: safeMediaURL(publication.file)
  }]));

  document.querySelector('.publication-grid').innerHTML = publications.map((publication) => {
    const art = allowedArt.has(publication.art) ? publication.art : 'data';
    const category = ['research', 'article', 'guide'].includes(publication.category) ? publication.category : 'article';
    const extraShape = art === 'ai' ? '<i></i><i></i>' : '<i></i>';
    return `
      <article class="publication-card visible" data-category="${category}">
        <div class="publication-art art-${art}" aria-hidden="true"><span>${escapeHTML(publication.mark)}</span>${extraShape}</div>
        <p class="meta">${categoryLabel(category)} · ${escapeHTML(publication.year)}</p>
        <h3>${escapeHTML(publication.title)}</h3>
        <button class="publication-open" type="button" data-publication="${escapeHTML(publication.slug)}">${message('summary')} <span>→</span></button>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.filter-button').forEach((button) => {
    const filter = button.dataset.filter;
    const count = filter === 'all'
      ? publications.length
      : publications.filter((item) => item.category === filter).length;
    button.querySelector('.filter-count').textContent = count;
  });
}

async function loadCMSContent(language = currentLanguage) {
  const request = ++contentRequest;
  try {
    const path = language === 'en' ? 'content/site-en.json' : 'content/site.json';
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
    const content = await response.json();
    if (request !== contentRequest) return;
    renderProjects(content.projects || []);
    renderTeam(content.team || []);
    renderPublications(content.publications || []);
  } catch (error) {
    console.warn('CMS content could not be loaded; using embedded fallback content.', error);
  }
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const stats = document.querySelector('.stats');
const countObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  document.querySelectorAll('[data-count]').forEach((element) => {
    const target = Number(element.dataset.count);
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - started) / 900, 1);
      element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  countObserver.disconnect();
}, { threshold: 0.35 });

countObserver.observe(stats);

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = new FormData(form);
  const subject = encodeURIComponent(`[${message('emailSubject')}] ${values.get('topic')}`);
  const body = encodeURIComponent(`${message('emailName')}: ${values.get('name')}\n${message('emailAddress')}: ${values.get('email')}\n\n${values.get('message')}`);
  form.querySelector('.form-status').textContent = message('emailOpening');
  window.location.href = `mailto:hello@undsen.mn?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
let savedLanguage = 'mn';
try { savedLanguage = localStorage.getItem('undsen-language') || 'mn'; } catch (_) { /* Storage may be disabled. */ }
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
setLanguage(requestedLanguage || savedLanguage, Boolean(requestedLanguage));
