(() => {
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-navigation');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = window.matchMedia('(max-width: 640px)');
  const visuals = document.querySelectorAll('.project-visual');

  if (!header || !progress || !menuButton || !navigation) return;

  if (window.location.protocol !== 'file:') {
    fetch('assets/images/assets.json')
      .then((response) => response.ok ? response.json() : {})
      .then((assets) => {
        document.querySelectorAll('[data-asset-key]').forEach((image) => {
          const assetPath = assets[image.dataset.assetKey];
          if (typeof assetPath !== 'string' || !assetPath) return;
          image.addEventListener('load', () => {
            const visual = image.closest('figure');
            image.closest('.dashboard-preview, .phone-screen')?.classList.add('has-real-image');
            image.closest('[aria-hidden="true"]')?.removeAttribute('aria-hidden');
            if (visual && !visual.querySelector('[aria-hidden="true"] .optional-project-image')) {
              visual.classList.add('has-real-image');
              visual.removeAttribute('aria-label');
            }
          }, { once: true });
          image.src = assetPath;
        });
      })
      .catch(() => {});
  }

  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'メニューを開く');
    navigation.hidden = mobileLayout.matches;
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
    navigation.hidden = isOpen;
  });

  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link && mobileLayout.matches) {
      document.querySelector(link.hash)?.focus({ preventScroll: true });
      closeMenu();
    }
  });

  mobileLayout.addEventListener('change', closeMenu);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  closeMenu();
  header.classList.add('menu-enabled');

  let scrollQueued = false;
  const updateScrollState = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
    header.classList.toggle('is-scrolled', window.scrollY > 24);

    visuals.forEach((visual) => {
      if (reducedMotion.matches || mobileLayout.matches) {
        visual.style.removeProperty('--parallax-y');
        return;
      }
      const centerOffset = (visual.offsetTop + visual.offsetHeight / 2 +
        visual.offsetParent.getBoundingClientRect().top - window.innerHeight / 2) / window.innerHeight;
      visual.style.setProperty('--parallax-y', `${Math.max(-8, Math.min(8, centerOffset * -8))}px`);
    });
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });
  reducedMotion.addEventListener('change', updateScrollState);
  updateScrollState();

  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-enabled');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -20px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const sectionLinks = [...document.querySelectorAll('.primary-navigation a[href^="#"]')];
  const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

})();
