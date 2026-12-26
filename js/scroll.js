import { onSkillsSectionActivate } from './skills-matrix.js?v=2';
import { setSkillsCanvasActive, setCanvasSectionIndex } from './canvas.js?v=3';
import { getTunnelProgress, setTunnelProgress, setTunnelActive, autoAdvanceTunnel, isAutoAdvancing } from './tunnel.js?v=2';

const SECTIONS = [
  { id: 's1', event: '',         title: '',           sub: '',            page: '01 / 07', hud: 'HOME' },
  { id: 's2', event: 'EVENT 02', title: 'ABOUT',      sub: 'BIOGRAPHY',   page: '02 / 07', hud: 'ABOUT' },
  { id: 's3', event: 'EVENT 03', title: 'SKILLS',     sub: 'TECH STACK',  page: '03 / 07', hud: 'SKILLS' },
  { id: 's4', event: 'EVENT 04', title: 'PROJECTS',   sub: 'ARCHIVE',     page: '04 / 07', hud: 'PROJECTS' },
  { id: 's5', event: 'EVENT 05', title: 'CERTS',      sub: 'CREDENTIALS', page: '05 / 07', hud: 'CERTIFICATES' },
  { id: 's6', event: 'EVENT 06', title: 'EXPERIENCE', sub: 'HISTORY',     page: '06 / 07', hud: 'EXPERIENCE' },
  { id: 's7', event: 'EVENT 07', title: 'CONTACT',    sub: 'COMMS',       page: '07 / 07', hud: 'CONTACT' },
];

const TRANSITION_MS = 600;       // Matches pgr.kurogame.net Swiper speed: 600ms ease
const WHEEL_IDLE_RESET_MS = 140; // Silence window to end a trackpad inertia tail

function fadeText(el, newText) {
  if (!el || el.textContent === newText) return;
  el.style.transition = 'opacity 80ms ease';
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = newText;
    el.style.transition = 'opacity 120ms ease';
    el.style.opacity = '1';
  }, 80);
}

export function initScroll() {
  const scrollRoot   = document.getElementById('scroll-root');
  const scrollTrack  = document.getElementById('scroll-track');
  const sections     = Array.from(document.querySelectorAll('.section'));
  const sideItems    = document.querySelectorAll('.sidebar__item');
  const railItems    = document.querySelectorAll('.section-rail__item');
  const sidebar      = document.getElementById('sidebar-nav');
  const header       = document.getElementById('g-header');
  const hud          = document.getElementById('g-hud');
  const hEvent       = document.getElementById('h-event');
  const hTitle       = document.getElementById('h-title');
  const hSub         = document.getElementById('h-sub');
  const hPage        = document.getElementById('h-page');
  const hudLabel     = document.getElementById('hud-label');
  const glowElements = document.querySelectorAll('.g-bg__glow[data-glow-section]');
  const homeVideo    = document.getElementById('home-hero-video');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!scrollRoot || !scrollTrack || !sections.length) return;

  let current = -1;
  let isAnimating = false;
  let animTimer = null;

  // Anti-multi-skip wheel momentum state
  let wheelGestureLocked = false;
  let tunnelExitLockUntil = 0;
  let wheelIdleTimer = null;
  let lastWheelTime = 0;
  let lastWheelDelta = 0;
  let lastWheelDir = 0;

  function syncHomeVideo(isHomeActive) {
    if (!homeVideo) return;
    if (prefersReducedMotion || document.hidden || !isHomeActive) {
      homeVideo.pause();
    } else if (homeVideo.paused) {
      homeVideo.play().catch(() => {});
    }
  }

  if (homeVideo) {
    if (prefersReducedMotion) homeVideo.pause();
    document.addEventListener('visibilitychange', () => {
      syncHomeVideo(current === 0);
    });
  }

  function isMobileDrawerOpen() {
    return window.innerWidth <= 900 && sidebar?.classList.contains('is-open');
  }

  function getEdgeState(sec) {
    if (!sec) return { atTop: true, atBottom: true, overflows: false };
    const overflows = sec.scrollHeight > sec.clientHeight + 2;
    if (!overflows) return { atTop: true, atBottom: true, overflows: false };
    return {
      atTop: sec.scrollTop <= 2,
      atBottom: sec.scrollTop + sec.clientHeight >= sec.scrollHeight - 2,
      overflows: true,
    };
  }

  function goToSection(index, { immediate = false, updateHash = true } = {}) {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    if (clamped === current) return false;

    const prevSection = current;
    // Leaving the tunnel: no upward track slide, About emerges from center.
    const duration = immediate || prefersReducedMotion || (prevSection === 0 && clamped === 1) ? 0 : TRANSITION_MS;
    current = clamped;
    document.body.classList.toggle('from-tunnel', prevSection === 0 && current === 1 && !immediate);

    // Reset target section's inner scroll to top so user always enters cleanly at the top
    const targetSec = sections[current];
    if (targetSec && targetSec.scrollTop > 0) {
      targetSec.scrollTop = 0;
    }

    scrollTrack.style.transitionDuration = `${duration}ms`;
    scrollTrack.style.transform = `translate3d(0, -${current * 100}%, 0)`;

    if (animTimer) clearTimeout(animTimer);
    if (duration > 0) {
      isAnimating = true;
      animTimer = setTimeout(() => {
        isAnimating = false;
        animTimer = null;
      }, duration);
    } else {
      isAnimating = false;
    }

    // Sidebar & right-edge rail active state
    sideItems.forEach((item, i) => {
      item.classList.toggle('sidebar__item--active', i === current);
    });
    railItems.forEach((item, i) => {
      const active = i === current;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });

    // Section active class
    sections.forEach((sec, i) => sec.classList.toggle('is-active', i === current));
    document.body.classList.toggle('past-home', current > 0);
    if (current > 0) {
      document.querySelectorAll('.g-header, .g-hud, .sidebar, .nav-toggle, .section-rail')
        .forEach(el => { el.classList.remove('chrome-enter'); void el.offsetWidth; el.classList.add('chrome-enter'); });
    }
    setTunnelActive(current === 0);
    if (current > 0) setTunnelProgress(1);

    // Hero video auto-pause off-screen + canvas parallax sync
    syncHomeVideo(current === 0);
    setCanvasSectionIndex(current);

    // Skills Matrix trigger
    const isSkills = current === 2;
    setSkillsCanvasActive(isSkills);
    if (isSkills) onSkillsSectionActivate();

    // Ambient Lighting Zone switch
    const activeSecId = `s${current + 1}`;
    glowElements.forEach(glow => {
      glow.classList.toggle('active', glow.getAttribute('data-glow-section') === activeSecId);
    });

    // Global Header & Bottom HUD
    const data = SECTIONS[current];
    if (current === 0) {
      header?.classList.remove('is-visible');
      hud?.classList.remove('is-visible');
    } else {
      header?.classList.add('is-visible');
      hud?.classList.add('is-visible');
      if (hEvent) hEvent.textContent = data.event;
      fadeText(hTitle, data.title);
      fadeText(hSub, data.sub);
      fadeText(hPage, data.page);
      if (hudLabel) hudLabel.textContent = data.hud;
    }

    // Sync URL hash (supports Back/Forward like pgr.kurogame.net)
    if (updateHash) {
      const nextHash = `#${data.id}`;
      if (window.location.hash !== nextHash) {
        try {
          history.pushState({ section: current }, '', nextHash);
        } catch {
          // Ignore on restricted origins
        }
      }
    }

    return true;
  }

  // ── Desktop Mouse Wheel & Trackpad Lock Controller ──
  scrollRoot.addEventListener('wheel', (e) => {
    if (isMobileDrawerOpen() || document.body.classList.contains('booting')) return;
    if (Math.abs(e.deltaY) < 1) return;

    // Home is the tunnel: wheel drives the camera in before About.
    // A small scroll past the threshold auto-glides to the end.
    if (current === 0) {
      e.preventDefault();
      if (isAutoAdvancing() && e.deltaY > 0) return; // let it glide
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1;
      const next = getTunnelProgress() + (e.deltaY * unit) / 2400;
      if (next >= 1) { setTunnelProgress(1); tunnelExitLockUntil = performance.now() + 1700; wheelGestureLocked = true; goToSection(1); }
      else {
        setTunnelProgress(Math.max(0, next));
        if (e.deltaY > 0 && next > 0.14) {
          autoAdvanceTunnel(() => {
            if (current !== 0) return;
            tunnelExitLockUntil = performance.now() + 1700;
            wheelGestureLocked = true;
            goToSection(1);
          });
        }
      }
      return;
    }
    if (performance.now() < tunnelExitLockUntil) { e.preventDefault(); return; }
    if (current === 1 && e.deltaY < 0 && getEdgeState(sections[1]).atTop) {
      e.preventDefault();
      goToSection(0);
      setTunnelProgress(0.999);
      return;
    }

    const dir = e.deltaY > 0 ? 1 : -1;
    const innerList = e.target.closest?.('.certs__list');
    if (innerList) {
      const innerEdge = getEdgeState(innerList);
      if (innerEdge.overflows && ((dir > 0 && !innerEdge.atBottom) || (dir < 0 && !innerEdge.atTop))) {
        return;
      }
    }

    const activeSec = sections[current];
    const { atTop, atBottom, overflows } = getEdgeState(activeSec);

    // Allow native scrolling inside an overflowing section until it reaches its edge
    if (overflows && ((dir > 0 && !atBottom) || (dir < 0 && !atTop))) {
      return;
    }

    e.preventDefault();

    const now = performance.now();
    const dt = now - lastWheelTime;
    const absDelta = Math.abs(e.deltaY);
    const prevDelta = lastWheelDelta;
    lastWheelTime = now;
    lastWheelDelta = absDelta;

    if (wheelIdleTimer) clearTimeout(wheelIdleTimer);
    wheelIdleTimer = setTimeout(() => {
      wheelGestureLocked = false;
      lastWheelDelta = 0;
      lastWheelDir = 0;
    }, WHEEL_IDLE_RESET_MS);

    if (isAnimating) return;

    if (wheelGestureLocked) {
      // Unlock early only on a deliberate direction flip or sharp new flick after decay
      const reversed = dir !== lastWheelDir;
      const sharpNewFlick = dt < WHEEL_IDLE_RESET_MS && prevDelta > 0 && absDelta > prevDelta * 2.2 && absDelta >= 35;
      if (!reversed && !sharpNewFlick) return;
    }

    const nextIdx = current + dir;
    if (nextIdx < 0 || nextIdx >= sections.length) return;

    wheelGestureLocked = true;
    lastWheelDir = dir;
    goToSection(nextIdx);
  }, { passive: false });

  // ── Mobile Touch Swipe Controller (PGR followFinger: false feel) ──
  let touchStartY = 0;
  let touchStartX = 0;
  let touchStartTime = 0;
  let startedAtTop = true;
  let startedAtBottom = true;
  let touchLockedForSwipe = false;
  let touchLastY = 0;

  scrollRoot.addEventListener('touchstart', (e) => {
    if (isMobileDrawerOpen() || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartY = t.clientY;
    touchLastY = t.clientY;
    touchStartX = t.clientX;
    touchStartTime = performance.now();
    const edge = getEdgeState(sections[current]);
    startedAtTop = edge.atTop;
    startedAtBottom = edge.atBottom;
    touchLockedForSwipe = false;
  }, { passive: true });

  scrollRoot.addEventListener('touchmove', (e) => {
    if (isMobileDrawerOpen() || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dy = touchStartY - t.clientY;
    const dx = touchStartX - t.clientX;
    if (Math.abs(dx) > Math.abs(dy)) return; // Let horizontal gestures pass
    if (current === 0) {
      e.preventDefault();
      const step = (touchLastY - t.clientY) / (window.innerHeight * 1.7);
      touchLastY = t.clientY;
      if (isAutoAdvancing() && step > 0) { touchLastY = t.clientY; return; }
      const next = getTunnelProgress() + step;
      if (next >= 1) { setTunnelProgress(1); goToSection(1); }
      else {
        setTunnelProgress(Math.max(0, next));
        if (step > 0 && next > 0.14) {
          autoAdvanceTunnel(() => { if (current === 0) goToSection(1); });
        }
      }
      return;
    }

    const swipingNext = dy > 0 && startedAtBottom;
    const swipingPrev = dy < 0 && startedAtTop;
    if (swipingNext || swipingPrev) {
      touchLockedForSwipe = true;
      e.preventDefault(); // Crisp mechanical PGR feel (no rubber-band drag)
    }
  }, { passive: false });

  scrollRoot.addEventListener('touchend', (e) => {
    if (isMobileDrawerOpen() || isAnimating || !e.changedTouches.length) return;
    const t = e.changedTouches[0];
    const dy = touchStartY - t.clientY;
    const dx = touchStartX - t.clientX;
    const dt = performance.now() - touchStartTime;

    if (Math.abs(dx) > Math.abs(dy)) return;
    if (!touchLockedForSwipe) return;

    if (current === 0) return;
    const dir = dy > 0 ? 1 : -1;
    const canAdvance = (dir > 0 && startedAtBottom) || (dir < 0 && startedAtTop);
    if (!canAdvance) return;
    if (current === 1 && dir < 0) { goToSection(0); setTunnelProgress(0.999); return; }

    // PGR empirical thresholds: quick flick (>=30px in <300ms) OR deliberate drag (>=25% viewport)
    const isQuickFlick = dt < 300 && Math.abs(dy) >= 30;
    const isLongSwipe = Math.abs(dy) >= window.innerHeight * 0.25;
    if (isQuickFlick || isLongSwipe) {
      goToSection(current + dir);
    }
  }, { passive: true });

  // ── In-page section anchor links (Sidebar + Home CTAs + Right Rail) ──
  railItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.railIndex, 10);
      if (!Number.isNaN(idx)) { if (idx === 0) setTunnelProgress(0); goToSection(idx); }
    });
  });

  document.querySelectorAll('a[href^="#s"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      const idx = SECTIONS.findIndex(s => s.id === targetId);
      if (idx === -1) return;
      e.preventDefault();
      if (idx === 0) setTunnelProgress(0);
      goToSection(idx);
    });
  });

  // ── Browser Back / Forward hash sync ──
  window.addEventListener('hashchange', () => {
    const targetId = window.location.hash.slice(1);
    const idx = SECTIONS.findIndex(s => s.id === targetId);
    if (idx !== -1 && idx !== current) {
      goToSection(idx, { updateHash: false });
    }
  });

  // ── Keyboard navigation ──
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (isAnimating) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      if (current === 0) {
        if (!isAutoAdvancing()) {
          setTunnelProgress(Math.min(1, getTunnelProgress() + 0.18));
          autoAdvanceTunnel(() => { if (current === 0) goToSection(1); });
        }
      } else goToSection(current + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      if (current === 0) setTunnelProgress(Math.max(0, getTunnelProgress() - 0.18));
      else if (current === 1) { goToSection(0); setTunnelProgress(0.999); }
      else goToSection(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSection(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSection(sections.length - 1);
    }
  });

  // ── Initial section activation (honor URL hash if present) ──
  const initialHashId = window.location.hash.slice(1);
  const initialIdx = SECTIONS.findIndex(s => s.id === initialHashId);
  goToSection(initialIdx >= 0 ? initialIdx : 0, { immediate: true, updateHash: false });
}
