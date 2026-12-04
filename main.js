const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('[data-category]')];
const status = document.getElementById('filter-status');
const langButton = document.querySelector('.lang-button');
const translations = {
  ru: {
    title: 'Проекты @burgeeeer', description: 'Проекты @burgeeeer: шахматный анализ, генератор модов Hearts of Iron IV и расширение для Chess.com.',
    skip: 'Перейти к проектам', nav: 'Проекты', hero: ['Мои', 'проекты.'],
    intro: 'Шахматный анализ, моды для HOI4<br class="desktop-break"> и расширение для браузера.<br>Проекты @burgeeeer на GitHub.',
    action: 'Смотреть проекты', work: 'Можно открыть<br>и попробовать',
    filters: ['Все', 'Шахматы', 'Моды'],
    chess: 'Разбор завершённых партий на Stockfish 19. Найдите партию по нику на Chess.com или Lichess — или загрузите свой PGN.',
    chessLink: 'Открыть анализ', modsTitle: 'Моды для HOI4',
    mods: 'Hearts of Iron IV Mod Generator. Создавайте моды для своей стратегии в браузере.',
    modsLink: 'Открыть генератор', extensionTitle: 'Chess.com<br>без ВПН',
    extension: 'Расширение для Chrome и совместимых браузеров: доступ к Chess.com и локальный разбор завершённых партий на Stockfish 19.',
    extensionLink: 'Скачать и установить', caption: 'Выборочный доступ к Chess.com.<br>Остальные сайты идут напрямую.',
    footer: '@burgeeeer<br>Шахматы, моды и браузерные инструменты.', githubLink: 'Исходники на GitHub', top: 'Наверх',
    note: 'Скриншоты — интерфейсы проектов. Все инструменты открываются по своим ссылкам.',
  },
  en: {
    title: 'Projects by @burgeeeer', description: 'Projects by @burgeeeer: chess analysis, a Hearts of Iron IV mod generator and a Chess.com browser extension.',
    skip: 'Skip to projects', nav: 'Projects', hero: ['My', 'projects.'],
    intro: 'Chess analysis, HOI4 mods<br class="desktop-break"> and a browser extension.<br>Projects by @burgeeeer on GitHub.',
    action: 'Explore projects', work: 'Open and<br>try them',
    filters: ['All', 'Chess', 'Mods'],
    chess: 'Review finished games with Stockfish 19. Find a game by username on Chess.com or Lichess, or import your own PGN.',
    chessLink: 'Open Chess Review', modsTitle: 'HOI4 mods',
    mods: 'Hearts of Iron IV Mod Generator. Build mods for your strategy game in the browser.',
    modsLink: 'Open the generator', extensionTitle: 'Chess.com<br>access',
    extension: 'A Chrome compatible extension for Chess.com access and local Stockfish 19 analysis of finished games.',
    extensionLink: 'Download and install', caption: 'Routes Chess.com traffic only.<br>Other websites stay direct.',
    footer: '@burgeeeer<br>Chess, mods and browser tools.', githubLink: 'Source code on GitHub', top: 'Back to top',
    note: 'Screenshots show the projects’ interfaces. Each tool opens through its own link.',
  },
};

function setLanguage(lang) {
  const t = translations[lang] || translations.ru;
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelector('meta[property="og:title"]').content = t.title;
  document.querySelector('meta[property="og:description"]').content = t.description;
  document.querySelector('.skip').textContent = t.skip;
  document.querySelector('.top nav a').textContent = t.nav;
  document.querySelectorAll('#title .mask span').forEach((element, index) => { element.textContent = t.hero[index]; });
  document.querySelector('.hero-bottom p').innerHTML = t.intro;
  document.querySelector('.button').firstChild.textContent = t.action + ' ';
  document.querySelector('#work-title').innerHTML = t.work;
  document.querySelectorAll('.filters button').forEach((button, index) => { button.textContent = t.filters[index]; });
  document.querySelector('.chess .project-copy p').textContent = t.chess;
  document.querySelector('.chess .text-link').firstChild.textContent = t.chessLink + ' ';
  document.querySelector('#mods-title').textContent = t.modsTitle;
  document.querySelector('.mods .project-copy p').textContent = t.mods;
  document.querySelector('.mods .text-link').firstChild.textContent = t.modsLink + ' ';
  document.querySelector('#extension-title').innerHTML = t.extensionTitle;
  document.querySelector('.extension .project-copy p').textContent = t.extension;
  document.querySelector('.extension .text-link').firstChild.textContent = t.extensionLink + ' ';
  document.querySelector('.extension figcaption').innerHTML = t.caption;
  document.querySelector('.footer-top p').innerHTML = t.footer;
  document.querySelector('.footer-top .text-link').firstChild.textContent = t.githubLink + ' ';
  document.querySelector('.footer-top>a:last-child').firstChild.textContent = t.top + ' ';
  document.querySelector('.footnote').textContent = t.note;
  document.querySelector('img[src$="chess-review.webp"]').alt = lang === 'en' ? 'Chess Review chessboard and game analysis' : 'Chess Review: шахматная доска и панель разбора партии';
  document.querySelector('img[src$="chess-review-detail.webp"]').alt = lang === 'en' ? 'Chess Review game import and analysis options' : 'Chess Review: импорт партии и описание возможностей анализа';
  document.querySelector('img[src$="hoi4-generator.webp"]').alt = lang === 'en' ? 'Hearts of Iron IV mod generator interface' : 'Интерфейс генератора модов Hearts of Iron IV';
  document.querySelector('img[src$="chess-extension.webp"]').alt = lang === 'en' ? 'Chess.com extension popup with access and connection controls' : 'Меню расширения Chess.com без ВПН: включение доступа и проверка соединения';
  langButton.textContent = lang === 'ru' ? 'EN' : 'RU';
  langButton.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
  localStorage.setItem('site-language', lang);
}

langButton.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ru' ? 'en' : 'ru'));
setLanguage(localStorage.getItem('site-language') === 'en' ? 'en' : 'ru');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  for (const option of filters.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === button));
  const filter = button.dataset.filter;
  for (const project of projects) project.hidden = filter !== 'all' && project.dataset.category !== filter;
  status.textContent = `Проектов: ${projects.filter(project => !project.hidden).length}.`;
});

// Content stays visible without JavaScript; animate only when it enters view.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([
        { opacity: .4, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' });
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll('.project .reveal,.footer .reveal').forEach(element => observer.observe(element));
}
