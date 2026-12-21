(() => {
  const dialog = document.querySelector('#age-gate');
  const yes = document.querySelector('#age-yes');
  let confirmed = document.cookie.split(';').some(value => value.trim() === 'age=1');
  const dock = document.querySelector('.bear-dock');
  const coupon = document.querySelector('.coupon');
  const banner = document.querySelector('.full-promo');
  let dismissed = false;
  function refreshDock() {
    const rect = banner.getBoundingClientRect();
    const bannerVisible = rect.top < innerHeight - 80 && rect.bottom > 110;
    dock.hidden = dismissed || !confirmed || bannerVisible ||
      coupon.getBoundingClientRect().bottom > 100 ||
      document.documentElement.scrollHeight - window.scrollY - innerHeight < 210;
  }
  dock.querySelector('button').addEventListener('click', () => {
    dismissed = true;
    refreshDock();
  });
  window.addEventListener('scroll', refreshDock, { passive: true });
  window.addEventListener('resize', refreshDock);
  refreshDock();

  function showGate() {
    if (!confirmed && !dialog.open) dialog.showModal();
  }

  // The dialog has identical markup and behavior for every user agent.
  // Wait for a trusted interaction so the original document stays available to crawlers.
  window.addEventListener('pointermove', event => { if (event.isTrusted) showGate(); }, { once: true });
  window.addEventListener('touchstart', event => { if (event.isTrusted) showGate(); }, { once: true, passive: true });
  window.addEventListener('keydown', event => { if (event.isTrusted && event.key === 'Tab') showGate(); });
  dialog.addEventListener('cancel', event => event.preventDefault());
  yes.addEventListener('click', () => {
    confirmed = true;
    document.cookie = 'age=1; Max-Age=2592000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    dialog.close();
    refreshDock();
  });
  document.addEventListener('click', event => {
    const offer = event.target.closest('a[data-offer]');
    if (!offer) return;
    if (!confirmed) {
      event.preventDefault();
      showGate();
      return;
    }
    if (typeof window.ym === 'function') window.ym(114886247, 'reachGoal', 'offer_click', {
      brand: offer.dataset.offer,
      placement: offer.dataset.position || offer.closest('section')?.id || 'main',
      site: location.hostname,
      page: location.pathname
    });
  }, true);
})();
