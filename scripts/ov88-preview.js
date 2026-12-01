(() => {
  'use strict';

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Mở menu');
  }));

  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.game-card[data-category]')];
  filters.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('selected', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    });
  }));

  const modal = document.getElementById('account-notice');
  const closeButtons = modal?.querySelectorAll('.notice-close, .notice-confirm');
  const openNotice = event => {
    const link = event.target.closest('a[href="#login"], a[href="#register"]');
    if (!link) return;
    event.preventDefault();
    if (modal) {
      modal.hidden = false;
      modal.querySelector('.notice-confirm')?.focus();
    }
  };
  document.addEventListener('click', openNotice);
  closeButtons?.forEach(button => button.addEventListener('click', () => {
    modal.hidden = true;
  }));
  modal?.addEventListener('click', event => {
    if (event.target === modal) modal.hidden = true;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) modal.hidden = true;
  });
})();
