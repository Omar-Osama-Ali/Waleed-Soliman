(() => {
  'use strict';

  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const themeButton = document.querySelector('.theme-toggle');
  const progress = document.querySelector('.scroll-progress');
  const moreButton = document.querySelector('#projects-more');
  const projects = [...document.querySelectorAll('.project')];
  const filters = [...document.querySelectorAll('.filter-btn')];
  const mobileQuery = window.matchMedia('(max-width: 650px)');
  const header = document.querySelector('.site-header');
  const navCta = nav?.querySelector('.nav-cta');

  function placeThemeControl(isMobile) {
    if (!themeButton || !header || !nav) return;
    if (isMobile) header.insertBefore(themeButton, menuButton);
    else nav.insertBefore(themeButton, navCta || null);
  }
  placeThemeControl(mobileQuery.matches);
  mobileQuery.addEventListener?.('change', event => placeThemeControl(event.matches));

  let expanded = false;
  let currentFilter = 'all';
  let savedScrollY = 0;

  function setMenu(open) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
    if (open) {
      savedScrollY = window.scrollY;
      body.classList.add('menu-open');
      body.style.position = 'fixed';
      body.style.top = `-${savedScrollY}px`;
      body.style.width = '100%';
    } else {
      body.classList.remove('menu-open');
      body.style.position = '';
      body.style.top = '';
      body.style.width = '';
      window.scrollTo(0, savedScrollY);
    }
  }

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('pointerdown', event => {
    if (menuButton?.getAttribute('aria-expanded') === 'true' &&
        !nav.contains(event.target) && !menuButton.contains(event.target)) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
  mobileQuery.addEventListener?.('change', event => {
    if (!event.matches && menuButton?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  function applyTheme(theme, persist = false) {
    const light = theme === 'light';
    body.classList.toggle('light-theme', light);
    document.documentElement.style.colorScheme = light ? 'light' : 'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f3f2ed' : '#17191d');
    themeButton?.setAttribute('aria-pressed', String(light));
    themeButton?.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton?.setAttribute('title', light ? 'Switch to dark theme' : 'Switch to light theme');
    const themeLabel = themeButton?.querySelector('.theme-label');
    if (themeLabel) themeLabel.textContent = light ? 'Light' : 'Dark';
    if (persist) {
      try { localStorage.setItem('waleed-theme', light ? 'light' : 'dark'); } catch (_) {}
    }
  }
  let initialTheme = 'dark';
  try {
    const saved = localStorage.getItem('waleed-theme');
    initialTheme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  } catch (_) {}
  applyTheme(initialTheme);
  themeButton?.addEventListener('click', () => {
    applyTheme(body.classList.contains('light-theme') ? 'dark' : 'light', true);
  });

  const navLinks = [...(nav?.querySelectorAll('a[href^="#"]') || [])];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    sections.forEach(sec => sectionObserver.observe(sec));
  }

  function renderProjects() {
    if (!projects.length) return;
    const matching = projects.filter(project => currentFilter === 'all' || project.dataset.category === currentFilter);
    projects.forEach(project => {
      const matches = matching.includes(project);
      const position = matching.indexOf(project);
      const collapsed = mobileQuery.matches && !expanded && position >= 3;
      project.hidden = !matches || collapsed;
    });
    if (moreButton) {
      const canExpand = mobileQuery.matches && matching.length > 3;
      moreButton.hidden = !canExpand;
      moreButton.setAttribute('aria-expanded', String(expanded));
      moreButton.innerHTML = expanded
        ? 'SHOW LESS <span aria-hidden="true">↑</span>'
        : 'SHOW MORE PROJECTS <span aria-hidden="true">↓</span>';
    }
  }

  filters.forEach(button => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter || 'all';
    expanded = false;
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    renderProjects();
  }));

  moreButton?.addEventListener('click', () => {
    expanded = !expanded;
    renderProjects();
    moreButton.focus({ preventScroll: true });
  });

  mobileQuery.addEventListener?.('change', renderProjects);
  renderProjects();

  const filterRail = document.querySelector('.filters');
  filterRail?.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const buttons = filters.filter(button => !button.hidden);
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    buttons[(index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length].focus();
  });

  let scrollQueued = false;
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      scrollQueued = false;
    });
  }, { passive: true });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const floatingContact = document.querySelector('.floating-whatsapp');
  const heroSection = document.querySelector('#home');
  const contactSection = document.querySelector('#contact');
  if (floatingContact) {
    if (mobileQuery.matches && heroSection && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(entries => {
        floatingContact.classList.toggle('is-before-hero', entries.some(entry => entry.isIntersecting));
      }, { threshold: 0.08 });
      heroObserver.observe(heroSection);
    } else {
      floatingContact.classList.remove('is-before-hero');
    }
    if (contactSection && 'IntersectionObserver' in window) {
      const contactObserver = new IntersectionObserver(entries => {
        floatingContact.classList.toggle('is-obscured', entries.some(entry => entry.isIntersecting));
      }, { threshold: 0.12 });
      contactObserver.observe(contactSection);
    }
    mobileQuery.addEventListener?.('change', event => {
      if (!event.matches) floatingContact.classList.remove('is-before-hero');
      else if (heroSection) {
        floatingContact.classList.toggle('is-before-hero', heroSection.getBoundingClientRect().bottom > 0);
      }
    });
  }
})();
