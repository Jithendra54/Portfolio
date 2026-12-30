/* Jithendra Vishnu — Portfolio */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const linkedin = 'https://www.linkedin.com/in/jithendra-vishnu-a48143313';
  const linkedinCerts = linkedin + '/details/certifications/';

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function safeUrl(value, fallback = 'https://github.com/Jithendra54') {
    try {
      const url = new URL(value);
      return (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : fallback;
    } catch {
      return fallback;
    }
  }

  /* ------------------------------------------------------------------------
     Selected work — curated from repository READMEs, enriched with live GitHub API
     ------------------------------------------------------------------------ */

  const projects = [
    {
      repo: 'car-game',
      title: 'Apex Neon — 3D Street Racing',
      meta: 'Android game · 2026',
      desc: 'Neon-soaked 3D street racing, natively on Android.',
      tags: ['Kotlin', 'Jetpack Compose', 'OpenGL ES 3.0'],
      cover: './assets/car_hero.jpg',
      coverAlt: 'Apex Neon hypercar racing through a neon-lit city at night',
      featured: true,
      demo: { label: 'Download APK', url: 'https://github.com/Jithendra54/car-game/releases/latest/download/apex-neon-android.apk' },
      repoUrl: 'https://github.com/Jithendra54/car-game'
    },
    {
      repo: 'Online_C-compiler',
      title: 'C Forge — Online C Compiler',
      meta: 'Web app · 2025',
      desc: 'Write, compile, and run C right in the browser.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Vite', 'Judge0 CE'],
      cover: './assets/work-cforge.png',
      coverAlt: 'C Forge online C compiler interface',
      featured: true,
      demo: { label: 'Live demo', url: 'https://jithendra54.github.io/Online_C-compiler/' },
      repoUrl: 'https://github.com/Jithendra54/Online_C-compiler'
    },
    {
      repo: 'mountain-pass',
      title: 'Mountain Pass',
      meta: 'Web 3D · 2026',
      desc: 'A monsoon hill-road driving game in your browser.',
      tags: ['Three.js', 'JavaScript', 'ES Modules'],
      cover: './assets/work-mountain-pass.svg',
      coverAlt: 'Mountain Pass — hill road winding through misty mountains',
      demo: { label: 'Play online', url: 'https://jithendra54.github.io/mountain-pass/' },
      repoUrl: 'https://github.com/Jithendra54/mountain-pass'
    },
    {
      repo: 'Ai-Medical-Chatbot',
      title: 'CareGuide — Health Info Chatbot',
      meta: 'Python · AI · 2025',
      desc: 'Trusted health answers, with sources attached.',
      tags: ['Python', 'Streamlit', 'MedlinePlus API'],
      cover: './assets/work-careguide.svg',
      coverAlt: 'CareGuide chat window with cited health sources',
      repoUrl: 'https://github.com/Jithendra54/Ai-Medical-Chatbot'
    },
    {
      repo: 'block-runner-arena',
      title: 'Block Runner Arena',
      meta: 'Browser game · 2025',
      desc: 'A fast offline runner you can install as an app.',
      tags: ['React', 'TypeScript', 'Vite', 'Canvas'],
      cover: './assets/work-block-runner.svg',
      coverAlt: 'Block Runner Arena — jumping block on a neon grid',
      repoUrl: 'https://github.com/Jithendra54/block-runner-arena'
    },
    {
      repo: 'nids-robustness-study',
      title: 'NIDS Robustness Study',
      meta: 'Research · 2025',
      desc: 'How easily can evasion fool an intrusion detector?',
      tags: ['Python', 'scikit-learn', 'UNSW-NB15'],
      cover: './assets/work-nids.svg',
      coverAlt: 'Chart showing intrusion-detection accuracy falling under query-limited evasion',
      repoUrl: 'https://github.com/Jithendra54/nids-robustness-study'
    }
  ];

  function renderWork(items) {
    const list = $('#work-list');
    if (!list) return;
    list.innerHTML = items.map((project, index) => {
      const num = String(index + 1).padStart(2, '0');
      const tags = (project.tags || []).map(tag => '<span>' + esc(tag) + '</span>').join('');
      const primaryUrl = project.demo ? project.demo.url : project.repoUrl;
      const actions = (project.demo
        ? '<a class="card-btn primary" href="' + esc(safeUrl(project.demo.url)) + '" target="_blank" rel="noreferrer">' + esc(project.demo.label) + ' <span aria-hidden="true">↗</span></a>'
        : '') +
        '<a class="card-btn" href="' + esc(safeUrl(project.repoUrl)) + '" target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a>';
      return '<article class="work-card' + (project.featured ? ' featured' : '') + '" data-repo="' + esc(project.repo) + '">' +
        '<a class="work-cover" href="' + esc(safeUrl(primaryUrl)) + '" target="_blank" rel="noreferrer" aria-label="' + esc(project.title) + '">' +
          '<img src="' + esc(project.cover) + '" alt="' + esc(project.coverAlt || project.title) + '" loading="lazy" decoding="async">' +
          '<span class="work-index">' + num + '</span>' +
          (project.featured ? '<span class="work-flag">Featured</span>' : '') +
          '<span class="work-open" aria-hidden="true">Open <span>↗</span></span>' +
        '</a>' +
        '<div class="work-body">' +
          '<p class="work-meta">' + esc(project.meta) + '</p>' +
          '<h3>' + esc(project.title) + '</h3>' +
          '<p class="work-desc">' + esc(project.desc) + '</p>' +
          '<div class="work-tags">' + tags + '</div>' +
          '<div class="work-actions">' + actions + '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    setupReveal($$('.work-card', list));
  }

  async function syncGitHub() {
    const statusEl = $('#status');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch('https://api.github.com/users/Jithendra54/repos?type=owner&sort=updated&per_page=100', { signal: controller.signal });
      if (!response.ok) throw new Error('GitHub API unavailable');
      const repos = await response.json();
      const publicRepos = repos.filter(repo => !repo.fork && !repo.archived);
      const byName = new Map(publicRepos.map(repo => [repo.name, repo]));

      projects.forEach(project => {
        const repo = byName.get(project.repo);
        if (!repo || !repo.stargazers_count) return;
        const card = $(`.work-card[data-repo="${project.repo}"] .work-tags`);
        if (card && !card.querySelector('.star-count')) {
          const star = document.createElement('span');
          star.className = 'star-count';
          star.textContent = '★ ' + repo.stargazers_count;
          card.appendChild(star);
        }
      });

      if (statusEl) statusEl.textContent = 'Synced with GitHub · ' + publicRepos.length + ' public repositories';
    } catch {
      if (statusEl) statusEl.textContent = 'Selected projects · GitHub API unavailable right now';
    } finally {
      clearTimeout(timer);
    }
  }

  /* ------------------------------------------------------------------------
     Credentials — verified against public LinkedIn profile
     ------------------------------------------------------------------------ */

  const credentials = [
    { name: 'CS50 — Introduction to Computer Science', issuer: 'Harvard University', date: 'Mar 2026', url: 'https://cs50.harvard.edu/certificates/61323837-6f53-473e-9f99-9c38b938a0a5', label: 'Verify ↗' },
    { name: 'Indian Space Academy', issuer: 'ISRO · ISTRAC', date: 'Feb 2026', url: linkedinCerts, label: 'LinkedIn ↗' },
    { name: 'Google Analytics Individual Qualification', issuer: 'Google Skillshop', date: 'Nov 2025', url: 'https://skillshop.credential.net/392e1cd7-fc14-4611-97da-afb46b709d7d#acc.EbHrqyXM', label: 'Verify ↗' },
    { name: 'Legacy Responsive Web Design V8', issuer: 'freeCodeCamp', date: 'Nov 2025', url: 'https://www.freecodecamp.org/certification/fcc-8d0cccc0-5340-4566-b1c1-f0e9635b9d0a/responsive-web-design', label: 'Verify ↗' },
    { name: 'IIT Ropar Workshop', issuer: 'Indian Institute of Technology, Ropar', date: 'Oct 2025', url: linkedinCerts, label: 'LinkedIn ↗' },
    { name: 'Corizo Training Certificate', issuer: 'Corizo Edutech', date: 'Jul 2025', url: 'https://credentials.corizo.in/credential/c5e9d41d-8e21-4e39-9624-88fdabc5b29d', label: 'Verify ↗' },
    { name: 'Deloitte Australia — Data Analytics Job Simulation', issuer: 'Forage', date: 'Jul 2025', url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_LkkYyxWHSeLLZwhmS_1753903198269_completion_certificate.pdf', label: 'Verify ↗' },
    { name: 'Introduction to MongoDB', issuer: 'MongoDB', date: 'Apr 2025', url: 'https://learn.mongodb.com/c/zMJZuOL5ST6dZtOXyBWy6Q', label: 'Verify ↗' },
    { name: 'Microsoft IT Support Specialist', issuer: 'Microsoft · Coursera', date: '—', url: 'https://coursera.org/account/accomplishments/professional-cert/certificate/L3SZTQ0O37XN', label: 'Verify ↗' }
  ];

  const certTable = $('#cert-table');
  if (certTable) {
    certTable.innerHTML = credentials.map(item =>
      '<div class="cert-row">' +
        '<span class="cert-name">' + esc(item.name) + '</span>' +
        '<span class="cert-issuer">' + esc(item.issuer) + '</span>' +
        '<span class="cert-date">' + esc(item.date) + '</span>' +
        '<a class="cert-link" href="' + esc(safeUrl(item.url, linkedinCerts)) + '" target="_blank" rel="noreferrer">' + esc(item.label) + '</a>' +
      '</div>'
    ).join('');
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */

  const revealObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    : null;

  function setupReveal(elements) {
    if (reduceMotion || !revealObserver) return;
    elements.forEach((el, index) => {
      if (el.classList.contains('reveal')) return;
      el.classList.add('reveal');
      if (el.matches('.column, .work-card, .stack-col')) {
        el.style.transitionDelay = ((index % 4) * 70) + 'ms';
      }
      revealObserver.observe(el);
    });
  }

  setupReveal($$('.section-head, .column, .work-card, .row, .stack-col, .cert-row, .footer .wrap > *'));

  /* ------------------------------------------------------------------------
     Hero spotlight (pointer-aware glow)
     ------------------------------------------------------------------------ */

  const hero = $('.hero');
  if (hero && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let heroTick = false;
    hero.addEventListener('pointermove', event => {
      if (heroTick) return;
      heroTick = true;
      window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width * 100).toFixed(1) + '%');
        hero.style.setProperty('--my', ((event.clientY - rect.top) / rect.height * 100).toFixed(1) + '%');
        heroTick = false;
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Navigation & scroll UI
     ------------------------------------------------------------------------ */

  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');

  function closeNav() {
    if (!navLinks || !navLinks.classList.contains('open')) return;
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }

  navToggle?.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.addEventListener('click', event => {
    if (event.target.closest('a')) closeNav();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('header')) closeNav();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeNav();
  });

  const progressBar = $('#scroll-progress-bar');
  let ticking = false;
  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const amount = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    if (progressBar) progressBar.style.width = amount + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  updateScrollUI();

  const spyLinks = $$('.links a[href^="#"]');
  const spySections = spyLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && spySections.length) {
    const spyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target === hero) {
          if (entry.isIntersecting) spyLinks.forEach(link => link.classList.remove('active'));
          return;
        }
        if (!entry.isIntersecting) return;
        spyLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    spySections.forEach(section => spyObserver.observe(section));
    if (hero) spyObserver.observe(hero);
  }

  renderWork(projects);
  syncGitHub();
})();
