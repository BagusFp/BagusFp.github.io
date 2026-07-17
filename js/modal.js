/**
 * modal.js — Sidebar open/close, focus trap, backdrop, Escape key
 */

export function initModal() {
  const toggle   = document.getElementById('nav-toggle');
  const sidebar  = document.getElementById('sidebar-nav');
  const backdrop = document.getElementById('sidebar-backdrop');
  const closeBtn = document.getElementById('nav-close');

  if (!toggle || !sidebar) return;

  const isDesktop = () => window.innerWidth >= 1024;
  let isOpen = isDesktop();
  let focusHandler = null;

  if (isOpen) {
    sidebar.classList.add('is-open');
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    sidebar.setAttribute('aria-hidden', 'false');
  } else {
    toggle.classList.add('is-active');
  }

  const open = () => {
    isOpen = true;
    sidebar.classList.add('is-open');
    if (!isDesktop()) {
      backdrop?.classList.add('is-open');
      focusHandler = trapFocus(sidebar, toggle);
    }
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    sidebar.setAttribute('aria-hidden', 'false');
  };

  const close = () => {
    isOpen = false;
    sidebar.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    toggle.classList.add('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    sidebar.setAttribute('aria-hidden', 'true');
    if (focusHandler) {
      sidebar.removeEventListener('keydown', focusHandler);
      focusHandler = null;
    }
    toggle.focus();
  };

  toggle.addEventListener('click', () => isOpen ? close() : open());
  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen && !isDesktop()) close();
  });

  // Close on nav item click
  sidebar.querySelectorAll('.sidebar__item').forEach(item => {
    item.addEventListener('click', () => { if (isOpen && !isDesktop()) close(); });
  });
}

function trapFocus(container, trigger) {
  const sel = 'a[href],button,input,textarea,select,[tabindex]:not([tabindex="-1"])';
  const handler = e => {
    if (e.key !== 'Tab') return;
    const els = [trigger, ...container.querySelectorAll(sel)].filter(el => !el.disabled);
    const first = els[0];
    const last  = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  };
  container.addEventListener('keydown', handler);
  const focusables = container.querySelectorAll(sel);
  if (focusables.length) setTimeout(() => focusables[0].focus(), 50);
  return handler;
}
