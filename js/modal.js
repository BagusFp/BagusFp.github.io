/**
 * modal.js — Sidebar open/close, focus trap, backdrop, Escape key
 */

export function initModal() {
  const toggle   = document.getElementById('nav-toggle');
  const sidebar  = document.getElementById('sidebar-nav');
  const backdrop = document.getElementById('sidebar-backdrop');
  const closeBtn = document.getElementById('nav-close');

  if (!toggle || !sidebar) return;

  const isDesktop = () => window.innerWidth > 900;
  let isOpen = isDesktop();
  let focusHandler = null;

  function syncToggleUi() {
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    sidebar.setAttribute('aria-hidden', String(!isOpen));
  }

  sidebar.classList.toggle('is-open', isOpen);
  syncToggleUi();

  const open = () => {
    isOpen = true;
    sidebar.classList.add('is-open');
    if (!isDesktop()) {
      backdrop?.classList.add('is-open');
      focusHandler = trapFocus(sidebar, toggle);
    }
    syncToggleUi();
  };

  const close = (restoreFocus = false) => {
    isOpen = false;
    if (sidebar.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    sidebar.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    syncToggleUi();
    if (focusHandler) {
      sidebar.removeEventListener('keydown', focusHandler);
      focusHandler = null;
    }
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => (isOpen ? close(false) : open()));
  closeBtn?.addEventListener('click', () => close(false));
  backdrop?.addEventListener('click', () => close(false));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen && !isDesktop()) close(true);
  });

  // Close drawer on nav item click on mobile/tablet
  sidebar.querySelectorAll('.sidebar__item').forEach(item => {
    item.addEventListener('click', () => {
      if (isOpen && !isDesktop()) close(false);
    });
  });

  // Keep drawer state consistent when crossing desktop/mobile breakpoint
  let wasDesktop = isDesktop();
  window.addEventListener('resize', () => {
    const nowDesktop = isDesktop();
    if (nowDesktop === wasDesktop) return;
    wasDesktop = nowDesktop;
    if (nowDesktop) {
      backdrop?.classList.remove('is-open');
      if (focusHandler) {
        sidebar.removeEventListener('keydown', focusHandler);
        focusHandler = null;
      }
      open();
    } else {
      close(false);
    }
  }, { passive: true });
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
