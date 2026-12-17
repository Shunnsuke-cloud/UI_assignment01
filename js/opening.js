(() => {
  const hero = document.querySelector('.hero');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const splashDuration = 1250;

  if (!hero || motionPreference.matches) return;

  const hasSeenOpening = () => {
    try { return window.sessionStorage.getItem('shun-opening-seen') === 'true'; }
    catch { return false; }
  };

  const rememberOpening = () => {
    try { window.sessionStorage.setItem('shun-opening-seen', 'true'); }
    catch { /* Storage may be disabled; the page still continues normally. */ }
  };

  const finishOpening = (overlay) => {
    if (!overlay || overlay.dataset.finished === 'true') return;
    overlay.dataset.finished = 'true';
    overlay.classList.add('is-leaving');
    window.setTimeout(() => {
      overlay.remove();
      delete hero.dataset.openingCheck;
      hero.classList.add('is-animated');
    }, 360);
  };

  const loadLogoPath = async () => {
    try {
      const response = await fetch('assets/images/assets.json');
      if (!response.ok) return null;
      const assets = await response.json();
      return typeof assets.logo === 'string' && assets.logo ? assets.logo : null;
    } catch {
      return null;
    }
  };

  const startOpening = (logoPath) => {
    hero.classList.remove('is-animated');
    const overlay = document.createElement('div');
    overlay.className = 'opening-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `<span class="slash-trail"></span><span class="slash-glow"></span><span class="slash-core"></span><img class="opening-logo" src="${logoPath}" width="220" height="220" alt="">`;
    document.body.append(overlay);

    const logo = overlay.querySelector('.opening-logo');
    logo.addEventListener('error', () => finishOpening(overlay), { once: true });
    window.setTimeout(() => finishOpening(overlay), 2300);
    window.setTimeout(() => finishOpening(overlay), splashDuration);
  };

  if (hasSeenOpening()) return;

  hero.dataset.openingCheck = 'true';
  loadLogoPath().then((logoPath) => {
    if (!logoPath) {
      delete hero.dataset.openingCheck;
      hero.classList.add('is-animated');
      return;
    }
    rememberOpening();
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.href = logoPath;
    document.head.append(favicon);
    startOpening(logoPath);
  }).catch(() => {
    delete hero.dataset.openingCheck;
    hero.classList.add('is-animated');
  });
})();
