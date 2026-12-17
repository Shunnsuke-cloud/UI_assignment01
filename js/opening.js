(() => {
  const hero = document.querySelector('.hero');
  const brandImage = document.querySelector('.brand-image');
  const template = document.querySelector('#opening-template');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'shun-opening-seen';

  if (!hero || !brandImage || !template || motionPreference.matches) return;

  const animateHero = () => hero.classList.add('is-animated');

  try {
    if (window.sessionStorage.getItem(storageKey) === 'true') {
      animateHero();
      return;
    }
  } catch {
    // ストレージが無効でもサイトはそのまま表示する。
  }

  const overlay = template.content.firstElementChild.cloneNode(true);
  const logo = brandImage.cloneNode();
  logo.className = 'opening-logo';
  overlay.append(logo);

  const dismiss = () => {
    window.clearTimeout(heroTimer);
    window.clearTimeout(openingTimer);
    window.removeEventListener('keydown', dismissOnKey);
    motionPreference.removeEventListener('change', dismiss);
    animateHero();
    overlay.classList.add('is-leaving');
    overlay.addEventListener('transitionend', () => overlay.remove(), { once: true });
    window.setTimeout(() => overlay.remove(), 320);
  };

  const dismissOnKey = (event) => {
    if (event.key === 'Escape' || event.key === 'Tab') dismiss();
  };

  logo.addEventListener('error', dismiss, { once: true });
  overlay.addEventListener('click', dismiss, { once: true });
  window.addEventListener('keydown', dismissOnKey);
  motionPreference.addEventListener('change', dismiss, { once: true });
  document.body.append(overlay);

  const heroTimer = window.setTimeout(animateHero, 1030);
  const openingTimer = window.setTimeout(dismiss, 1200);

  try {
    window.sessionStorage.setItem(storageKey, 'true');
  } catch {
    // 再表示の抑制は利用できる場合に限る。
  }
})();
