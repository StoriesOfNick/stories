// Add your GoatCounter site's counting endpoint here after creating a site.
// Example: https://your-code.goatcounter.com/count
const GOATCOUNTER_ENDPOINT = 'https://nickstories.goatcounter.com/count';

function initViewCounter() {
  const footer = document.querySelector('.footer-inner');
  if (!footer || footer.querySelector('.view-counter')) return;

  const counter = document.createElement('div');
  counter.className = 'view-counter';
  counter.setAttribute('role', 'status');
  counter.setAttribute('aria-label', 'Total site views');
  counter.innerHTML = `
    <span class="view-counter-mark" aria-hidden="true">✦</span>
    <span class="view-counter-copy">
      <span class="view-counter-label">Total views</span>
      <strong class="view-counter-value" aria-live="polite">—</strong>
    </span>
    <span class="view-counter-caption">All-time visits</span>`;
  footer.insertBefore(counter, footer.lastElementChild);

  const value = counter.querySelector('.view-counter-value');
  const caption = counter.querySelector('.view-counter-caption');
  if (!GOATCOUNTER_ENDPOINT) {
    caption.textContent = 'Counter setup required';
    return;
  }

  let endpoint;
  try {
    endpoint = new URL(GOATCOUNTER_ENDPOINT);
    if (endpoint.protocol !== 'https:' || !endpoint.pathname.endsWith('/count')) throw new Error('Invalid endpoint');
  } catch {
    caption.textContent = 'Counter setup required';
    return;
  }

  const tracker = document.createElement('script');
  tracker.async = true;
  tracker.src = 'https://gc.zgo.at/count.js';
  tracker.dataset.goatcounter = endpoint.href;
  document.head.append(tracker);

  fetch(`${endpoint.origin}/counter/TOTAL.json`, { mode: 'cors', credentials: 'omit', cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('Counter request failed');
      return response.json();
    })
    .then(data => {
      if (typeof data.count !== 'string' && typeof data.count !== 'number') throw new Error('Counter response was invalid');
      value.textContent = data.count.toLocaleString?.() ?? String(data.count);
      caption.textContent = 'All-time visits';
    })
    .catch(() => {
      value.textContent = '—';
      caption.textContent = 'Count temporarily unavailable';
    });
}

function initCommon() {
  const body = document.body;
  const nav = document.querySelector('#mobileLinks');
  const menu = document.querySelector('#menuBtn');
  const themeKey = 'nickstories-theme';
  const savedTheme = localStorage.getItem(themeKey) || localStorage.getItem('storyhaven-theme');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initViewCounter();

  const icon = (name) => {
    const icons = {
      moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6a8.5 8.5 0 1 0 11.5 11.5Z"/></svg>',
      sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
      menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4.5 4.5"/></svg>',
      arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
    };
    return icons[name] || '';
  };

  if (!document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#main-content';
    skip.textContent = 'Skip to main content';
    body.prepend(skip);
  }
  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main-content';

  const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
  let themeMode = savedTheme === 'light' || savedTheme === 'day' ? 'light'
    : savedTheme === 'dark' || savedTheme === 'night' ? 'dark'
    : 'system';

  const applyTheme = () => {
    const useLight = themeMode === 'light' || (themeMode === 'system' && systemTheme.matches);
    body.classList.toggle('day', useLight);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', useLight ? '#f2efe6' : '#10100e');
    document.querySelectorAll('.theme-switch [data-theme-value]').forEach(button => {
      button.classList.toggle('active', button.dataset.themeValue === themeMode);
      button.setAttribute('aria-pressed', String(button.dataset.themeValue === themeMode));
    });
    document.querySelectorAll('[data-theme]:not(.theme-option)').forEach(button => {
      button.setAttribute('aria-label', useLight ? 'Switch to dark theme' : 'Switch to light theme');
      button.setAttribute('aria-pressed', String(useLight));
      button.innerHTML = `<span class="icon" aria-hidden="true">${useLight ? icon('sun') : icon('moon')}</span><span class="theme-label">${useLight ? 'Light' : 'Dark'}</span>`;
    });
  };

  const desktopThemeButton = document.querySelector('.navright [data-theme]');
  if (desktopThemeButton) {
    const switcher = document.createElement('div');
    switcher.className = 'theme-switch';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Theme preference');
    switcher.innerHTML = `
      <button type="button" data-theme-value="system" aria-label="Use system theme"><span>System</span>⌁</button>
      <button type="button" data-theme-value="light" aria-label="Use light theme"><span>Light</span>☀</button>
      <button type="button" data-theme-value="dark" aria-label="Use dark theme"><span>Dark</span>☾</button>`;
    desktopThemeButton.replaceWith(switcher);
  }
  document.querySelectorAll('.theme-switch [data-theme-value]').forEach(button => button.addEventListener('click', () => {
    themeMode = button.dataset.themeValue;
    localStorage.setItem(themeKey, themeMode);
    applyTheme();
  }));
  document.querySelectorAll('[data-theme]:not(.theme-option)').forEach(button => button.addEventListener('click', () => {
    themeMode = body.classList.contains('day') ? 'dark' : 'light';
    localStorage.setItem(themeKey, themeMode);
    applyTheme();
  }));
  systemTheme.addEventListener?.('change', () => { if (themeMode === 'system') applyTheme(); });
  applyTheme();

  if (menu) {
    menu.innerHTML = `<span class="icon" aria-hidden="true">${icon('menu')}</span><span class="sr-only">Toggle navigation</span>`;
  }
  document.querySelectorAll('.search > span').forEach(label => {
    label.innerHTML = icon('search');
  });

  const closeMenu = () => {
    if (!nav || !menu) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.querySelector('.icon').innerHTML = icon('menu');
  };
  if (menu && nav) {
    if (!nav.querySelector('.mobile-start')) {
      const startLink = document.createElement('a');
      startLink.className = 'pill primary mobile-start';
      startLink.href = 'library.html';
      startLink.innerHTML = `<span>Start reading</span><span class="icon" aria-hidden="true">${icon('arrow')}</span>`;
      nav.insertBefore(startLink, nav.querySelector('[data-theme]'));
    }
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      const menuIcon = menu.querySelector('.icon');
      if (menuIcon) menuIcon.innerHTML = open ? icon('close') : icon('menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  const pageName = location.pathname.split('/').pop() || 'index.html';
  body.dataset.page = pageName.replace('.html', '') || 'index';
  document.querySelectorAll('.links a, .mobile-links a').forEach(link => {
    const target = new URL(link.href, location.href).pathname.split('/').pop() || 'index.html';
    const activePage = ['story.html', 'read.html'].includes(pageName) ? 'library.html' : pageName;
    if (target === activePage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const animateTitles = root => {
    const selector = 'main .hero h1, main .page-title, main .story-hero h1, main .reading-page h1, main .portal-copy h2';
    const titles = [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
    titles.forEach(title => {
      if (prefersReducedMotion || title.classList.contains('cinema-ready')) return;
      title.classList.add('cinema-ready');
      const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) textNodes.push(walker.currentNode);
      let wordIndex = 0;
      textNodes.forEach(textNode => {
        const fragment = document.createDocumentFragment();
        textNode.nodeValue.split(/(\s+)/).forEach(part => {
          if (!part || /^\s+$/.test(part)) fragment.append(document.createTextNode(part));
          else {
            const word = document.createElement('span');
            word.className = 'cinema-word';
            word.style.setProperty('--word-order', wordIndex++);
            word.textContent = part;
            fragment.append(word);
          }
        });
        textNode.replaceWith(fragment);
      });
    });
  };
  animateTitles(document);

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  body.append(progress);
  let scrollQueued = false;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .12, rootMargin: '0px 0px -36px 0px' });
    const revealContent = root => {
      const selector = 'main section, main .card, main .story-hero, main .reading-page, main .about-box, main .not-found, main .portal-step';
      const items = [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
      items.forEach((item, index) => {
        if (item.classList.contains('reveal')) return;
        item.classList.add('reveal');
        if (item.classList.contains('card')) item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
        revealObserver.observe(item);
      });
    };
    let revealQueued = false;
    const revealVisible = () => {
      if (document.visibilityState === 'hidden' || revealQueued) return;
      revealQueued = true;
      window.requestAnimationFrame(() => {
        revealQueued = false;
        document.querySelectorAll('main .reveal:not(.is-visible)').forEach(item => {
          const bounds = item.getBoundingClientRect();
          if (bounds.top < window.innerHeight && bounds.bottom > 0) {
            item.classList.add('is-visible');
            revealObserver.unobserve(item);
          }
        });
      });
    };
    revealContent(document);
    const contentObserver = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        revealContent(node);
        animateTitles(node);
        revealVisible();
      }
    })));
    contentObserver.observe(document.querySelector('main') || body, { childList: true, subtree: true });
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('pageshow', revealVisible);
    document.addEventListener('visibilitychange', revealVisible);
    revealVisible();
  }

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let pointerQueued = false;
    let pointerX = 0;
    let pointerY = 0;
    document.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerQueued) {
        pointerQueued = true;
        window.requestAnimationFrame(() => {
          body.style.setProperty('--pointer-x', `${pointerX}px`);
          body.style.setProperty('--pointer-y', `${pointerY}px`);
          pointerQueued = false;
        });
      }
      const card = event.target.closest('.card');
      if (card) {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty('--card-x', `${x * 100}%`);
        card.style.setProperty('--card-y', `${y * 100}%`);
        card.style.setProperty('--tilt-x', `${(x - .5) * 5}deg`);
        card.style.setProperty('--tilt-y', `${(.5 - y) * 5}deg`);
      }
      const scene = event.target.closest('.hero-art, .portal-visual');
      if (scene) {
        const bounds = scene.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        scene.style.setProperty('--scene-x', `${x * 12}deg`);
        scene.style.setProperty('--scene-y', `${-y * 10}deg`);
        scene.style.setProperty('--scene-px', `${x * 8}px`);
        scene.style.setProperty('--scene-py', `${y * 8}px`);
      }
    }, { passive: true });
    document.querySelectorAll('.hero-art, .portal-visual').forEach(scene => scene.addEventListener('pointerleave', () => {
      scene.style.removeProperty('--scene-x');
      scene.style.removeProperty('--scene-y');
      scene.style.removeProperty('--scene-px');
      scene.style.removeProperty('--scene-py');
    }));
    document.querySelectorAll('.actions .btn, .navright .pill.primary').forEach(button => {
      button.classList.add('magnetic');
      button.addEventListener('pointermove', event => {
        const bounds = button.getBoundingClientRect();
        button.style.translate = `${(event.clientX - bounds.left - bounds.width / 2) * .1}px ${(event.clientY - bounds.top - bounds.height / 2) * .12}px`;
      });
      button.addEventListener('pointerleave', () => { button.style.translate = ''; });
    });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || prefersReducedMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || destination.pathname === location.pathname && destination.search === location.search || destination.hash && destination.pathname === location.pathname) return;
    body.classList.add('page-leaving');
  });

  const reader = document.querySelector('.reading-page');
  const prose = document.querySelector('.prose');
  const smaller = document.querySelector('#smaller');
  const larger = document.querySelector('#larger');
  if (prose) {
    const savedSize = Number(localStorage.getItem('nickstories-font-size'));
    if (savedSize >= 16 && savedSize <= 24) prose.style.fontSize = `${savedSize}px`;
    if (smaller) {
      smaller.setAttribute('aria-label', 'Decrease reading font size');
      smaller.textContent = 'A−';
      smaller.addEventListener('click', () => {
        const size = Math.max(16, parseFloat(getComputedStyle(prose).fontSize) - 1);
        prose.style.fontSize = `${size}px`;
        localStorage.setItem('nickstories-font-size', String(size));
      });
    }
    if (larger) {
      larger.setAttribute('aria-label', 'Increase reading font size');
      larger.textContent = 'A+';
      larger.addEventListener('click', () => {
        const size = Math.min(24, parseFloat(getComputedStyle(prose).fontSize) + 1);
        prose.style.fontSize = `${size}px`;
        localStorage.setItem('nickstories-font-size', String(size));
      });
    }
  }

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const canvas = document.createElement('canvas');
    canvas.className = 'ambient-particles';
    canvas.setAttribute('aria-hidden', 'true');
    body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let particles = [];
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = innerWidth * ratio;
      canvas.height = innerHeight * ratio;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.min(42, Math.max(18, Math.floor(innerWidth / 38))) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.1 + .25,
        vx: (Math.random() - .5) * .12,
        vy: (Math.random() - .5) * .12,
        a: Math.random() * .35 + .08
      }));
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = innerWidth + 10;
        if (p.x > innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = innerHeight + 10;
        if (p.y > innerHeight + 10) p.y = -10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(0,245,255,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      window.requestAnimationFrame(draw);
    };
    draw();
  }
}

document.addEventListener('DOMContentLoaded', initCommon);

/* Reliable JavaScript mobile-header layout fallback for desktop CSS cache or cascade conflicts */
const mobileHeader = document.querySelector('[data-mobile-header]');
if (mobileHeader) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mobileHeader.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '-100% 0px 0px 0px' });
  observer.observe(document.querySelector('main'));
}