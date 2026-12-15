/**
 * animation.js — Boot sequence, live clock, session activity logs, mouse parallax
 */

const LOG_ENTRIES = [
  "Portfolio Initialized",
  "Modules Loaded",
  "Mission Archive Ready",
  "Connection Stable",
  "Security Protocol Active",
  "Retrieving Node Data",
  "Memory Buffer Cleared",
  "Latent Threads Terminated",
  "Syncing Time Node",
  "Establishing Secure Link",
  "Telemetry Node Active",
  "Checking Subsystems"
];

function runBootSequence() {
  const overlay = document.getElementById('boot-overlay');
  const progressBar = document.getElementById('boot-progress-bar');
  const percentage = document.getElementById('boot-percentage');
  const statusText = document.querySelector('.boot-overlay__status-text');
  const verified = document.getElementById('boot-verified');
  const welcome = document.getElementById('boot-welcome');
  const logContainer = document.getElementById('boot-log');

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem('pgr_boot_seen') === '1';
  } catch {
    alreadySeen = false;
  }

  // Skip boot animation immediately on revisit in the same tab session or reduced motion
  if (!overlay || alreadySeen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    overlay?.remove();
    document.body.classList.remove('intro-active', 'booting');
    document.body.classList.add('intro-played');
    initActivityLog();
    return;
  }

  try {
    sessionStorage.setItem('pgr_boot_seen', '1');
  } catch {
    // Ignore restricted storage
  }

  document.body.classList.add('booting');

  const logMessages = [
    { pct: 15, msg: '> MOUNTING CORE KERNEL [V2.01]... OK' },
    { pct: 35, msg: '> INITIALIZING INTERFACE MODULES... OK' },
    { pct: 55, msg: '> LOADING TACTICAL BLUEPRINT ENGINE... OK' },
    { pct: 75, msg: '> ESTABLISHING SECURE DIRECT LINK [106.8456° E]... OK' },
    { pct: 90, msg: '> VERIFYING SYSTEM CLEARANCE [LEVEL_09]... OK' },
    { pct: 100, msg: '> BOOT SEQUENCE COMPLETE. ACCESS GRANTED.' }
  ];

  let logIdx = 0;
  let finished = false;
  let rafId = null;
  const timers = [];
  const start = performance.now();
  const duration = 380;

  function cleanupSkipListeners() {
    overlay.removeEventListener('click', skipBoot);
    document.removeEventListener('keydown', onSkipKey);
  }

  function skipBoot() {
    if (finished) return;
    finished = true;
    cleanupSkipListeners();
    if (rafId) cancelAnimationFrame(rafId);
    timers.forEach(clearTimeout);
    overlay.remove();
    document.body.classList.remove('intro-active', 'booting');
    document.body.classList.add('intro-played');
    initActivityLog();
  }

  function onSkipKey(e) {
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      skipBoot();
    }
  }

  overlay.style.cursor = 'pointer';
  overlay.addEventListener('click', skipBoot);
  document.addEventListener('keydown', onSkipKey);

  function update(time) {
    if (finished) return;
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const pctVal = Math.floor(progress * 100);

    if (progressBar) progressBar.style.width = `${pctVal}%`;
    if (percentage) percentage.textContent = `${pctVal}%`;

    if (logIdx < logMessages.length && pctVal >= logMessages[logIdx].pct) {
      const item = logMessages[logIdx];
      logIdx++;
      if (statusText) statusText.textContent = `[ ${item.msg.replace('> ', '')} ]`;

      if (logContainer) {
        const line = document.createElement('div');
        line.className = item.pct === 100 ? 'boot-overlay__log-line--accent' : 'boot-overlay__log-line';
        line.textContent = item.msg;
        logContainer.appendChild(line);
        logContainer.scrollTop = logContainer.scrollHeight;
      }
    }

    if (progress < 1) {
      rafId = requestAnimationFrame(update);
    } else {
      if (verified) {
        verified.textContent = '[ ACCESS GRANTED ]';
        verified.classList.add('active');
      }
      timers.push(setTimeout(() => {
        if (finished) return;
        if (verified) verified.style.display = 'none';
        if (welcome) welcome.classList.add('visible');
        timers.push(setTimeout(() => {
          if (finished) return;
          overlay.classList.add('fade-out');
          document.body.classList.remove('booting');
          timers.push(setTimeout(() => {
            if (finished) return;
            finished = true;
            cleanupSkipListeners();
            overlay.remove();
            playCinematicEntrance();
          }, 180));
        }, 120));
      }, 100));
    }
  }

  rafId = requestAnimationFrame(update);
}

function playCinematicEntrance() {
  const bg = document.querySelector('.g-bg');
  const navToggle = document.getElementById('nav-toggle');
  const hudPanel = document.querySelector('.home__hud-panel');
  const nameLines = document.querySelectorAll('.home__name-line');
  const subtitle = document.querySelector('.home__desc');
  const tagline = document.querySelector('.home__meta');
  const statusInfo = document.querySelector('.home__status');
  const buttons = document.querySelector('.home__cta');
  
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  
  // Set initial styles for entrance animation
  if (bg) {
    bg.style.opacity = '0';
    bg.style.transition = `opacity 200ms ${ease}`;
  }
  if (navToggle) {
    navToggle.style.opacity = '0';
    navToggle.style.transform = 'translateX(-20px)';
    navToggle.style.transition = `opacity 250ms ${ease}, transform 250ms ${ease}`;
  }
  if (hudPanel) {
    hudPanel.style.opacity = '0';
    hudPanel.style.transform = 'translateY(12px)';
    hudPanel.style.transition = `opacity 250ms ${ease}, transform 250ms ${ease}`;
  }
  nameLines.forEach(line => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(20px)';
    line.style.transition = `opacity 300ms ${ease}, transform 300ms ${ease}`;
  });
  if (subtitle) {
    subtitle.style.opacity = '0';
    subtitle.style.transform = 'translateY(10px)';
    subtitle.style.transition = `opacity 250ms ${ease}, transform 250ms ${ease}`;
  }
  if (tagline) {
    tagline.style.opacity = '0';
    tagline.style.transform = 'translateY(8px)';
    tagline.style.transition = `opacity 250ms ${ease}, transform 250ms ${ease}`;
  }
  if (statusInfo) {
    statusInfo.style.opacity = '0';
    statusInfo.style.transition = `opacity 250ms ${ease}`;
  }
  if (buttons) {
    buttons.style.opacity = '0';
    buttons.style.transform = 'translateY(10px)';
    buttons.style.transition = `opacity 250ms ${ease}, transform 250ms ${ease}`;
  }
  
  // Trigger transitions sequentially (fast sequence)
  requestAnimationFrame(() => {
    if (bg) bg.style.opacity = '1';
  });
  
  setTimeout(() => {
    if (navToggle) {
      navToggle.style.opacity = '1';
      navToggle.style.transform = 'translateX(0)';
    }
  }, 20);
  
  setTimeout(() => {
    if (hudPanel) {
      hudPanel.style.opacity = '1';
      hudPanel.style.transform = 'translateY(0)';
    }
  }, 40);
  
  const nameStartDelay = 60;
  nameLines.forEach((line, index) => {
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, nameStartDelay + index * 60);
  });
  
  setTimeout(() => {
    if (subtitle) {
      subtitle.style.opacity = '1';
      subtitle.style.transform = 'translateY(0)';
    }
  }, 140);
  
  setTimeout(() => {
    if (tagline) {
      tagline.style.opacity = '1';
      tagline.style.transform = 'translateY(0)';
    }
  }, 180);
  
  setTimeout(() => {
    if (statusInfo) {
      statusInfo.style.opacity = '1';
    }
  }, 220);
  
  setTimeout(() => {
    if (buttons) {
      buttons.style.opacity = '1';
      buttons.style.transform = 'translateY(0)';
    }
  }, 260);
  
  setTimeout(() => {
    initActivityLog();
    
    document.body.classList.remove('intro-active');
    document.body.classList.add('intro-played');
    
    if (bg) { bg.style.transition = ''; bg.style.opacity = ''; }
    if (navToggle) { navToggle.style.transition = ''; navToggle.style.opacity = ''; navToggle.style.transform = ''; }
    if (hudPanel) { hudPanel.style.transition = ''; hudPanel.style.opacity = ''; hudPanel.style.transform = ''; }
    nameLines.forEach(line => { line.style.transition = ''; line.style.opacity = ''; line.style.transform = ''; });
    if (subtitle) { subtitle.style.transition = ''; subtitle.style.opacity = ''; subtitle.style.transform = ''; }
    if (tagline) { tagline.style.transition = ''; tagline.style.opacity = ''; tagline.style.transform = ''; }
    if (statusInfo) { statusInfo.style.transition = ''; statusInfo.style.opacity = ''; }
    if (buttons) { buttons.style.transition = ''; buttons.style.opacity = ''; buttons.style.transform = ''; }
  }, 400);
}

function updateClock() {
  const clockEl = document.getElementById('hud-live-time');
  if (!clockEl) return;
  const now = new Date();
  
  const pad = (n) => String(n).padStart(2, '0');
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  clockEl.textContent = timeStr;
}

function initActivityLog() {
  const logList = document.getElementById('hud-activity-log');
  if (!logList) return;

  const pad = (n) => String(n).padStart(2, '0');
  
  function getTimestamp() {
    const now = new Date();
    return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  function addEntry(text, highlight = false) {
    const entryEl = document.createElement('div');
    entryEl.className = `hud-log__entry${highlight ? ' highlight' : ''}`;
    entryEl.innerHTML = `<span class="hud-log__time">${getTimestamp()}</span><span class="hud-log__text">${text}</span>`;
    logList.appendChild(entryEl);
    
    // Force reflow and fade in
    setTimeout(() => {
      entryEl.classList.add('visible');
    }, 50);

    // Keep only last 3 active entries (avoid infinite while-loop while async remove is pending)
    const activeEntries = Array.from(logList.children).filter(el => !el.dataset.removing);
    while (activeEntries.length > 3) {
      const oldest = activeEntries.shift();
      if (oldest) {
        oldest.dataset.removing = '1';
        oldest.classList.remove('visible');
        setTimeout(() => {
          oldest.remove();
        }, 300);
      }
    }
  }

  // Add initial entries
  LOG_ENTRIES.slice(0, 3).forEach((text, i) => {
    setTimeout(() => {
      addEntry(text, i === 2);
    }, i * 200);
  });

  // Cycle entries every 3.5 seconds
  let index = 3;
  setInterval(() => {
    const text = LOG_ENTRIES[index % LOG_ENTRIES.length];
    addEntry(text, true);
    index++;
  }, 3500);
}

function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  const bgGrid = document.querySelector('.g-bg__grid');
  const bgBlueprint = document.querySelector('.g-bg__blueprint');
  const bgLighting = document.querySelector('.g-bg__lighting');
  const bgWord = document.querySelector('.home__bg-word-wrap');

  let pendingX = 0;
  let pendingY = 0;
  let rafId = null;

  function applyParallax() {
    rafId = null;
    if (bgGrid) bgGrid.style.transform = `translate3d(${pendingX}px, ${pendingY}px, 0)`;
    if (bgBlueprint) bgBlueprint.style.transform = `translate3d(${pendingX * 0.6}px, ${pendingY * 0.6}px, 0)`;
    if (bgLighting) bgLighting.style.transform = `translate3d(${pendingX * 1.5}px, ${pendingY * 1.5}px, 0)`;
    if (bgWord) bgWord.style.transform = `translate3d(${pendingX * 0.8}px, ${pendingY * 0.8}px, 0)`;
  }

  document.addEventListener('mousemove', (e) => {
    pendingX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2) * 4;
    pendingY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2) * 4;
    if (!rafId) rafId = requestAnimationFrame(applyParallax);
  }, { passive: true });
}

function initAboutPhotoParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  const section = document.getElementById('s2');
  const container = document.getElementById('about-photo-container');
  const stage = document.getElementById('about-photo-stage');
  const subject = document.getElementById('about-photo-subject');
  const fgHud = document.getElementById('about-photo-fg');
  const indexBadge = document.getElementById('about-photo-index');
  const ribbon = document.getElementById('about-photo-ribbon');

  if (!section || !container || !stage) return;

  let targetNx = 0;
  let targetNy = 0;
  let targetRx = 0;
  let targetRy = 0;
  let targetScale = 1.0;

  let curNx = 0;
  let curNy = 0;
  let curRx = 0;
  let curRy = 0;
  let curScale = 1.0;

  let isActive = false;
  let isHoveringCard = false;
  let rafId = null;

  function startLoop() {
    if (!rafId) rafId = requestAnimationFrame(animate);
  }

  function resetTargets() {
    targetNx = 0;
    targetNy = 0;
    targetRx = 0;
    targetRy = 0;
    targetScale = 1.0;
    startLoop();
  }

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const onMouseMove = (e) => {
    if (!isActive) return;

    let nx;
    let ny;
    if (isHoveringCard) {
      const rect = container.getBoundingClientRect();
      nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      targetRx = -ny * 15;
      targetRy = nx * 18;
      targetScale = 1.03;
    } else {
      nx = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      ny = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
      targetRx = -ny * 11;
      targetRy = nx * 14;
      targetScale = 1.01;
    }

    targetNx = nx;
    targetNy = ny;
    startLoop();
  };

  container.addEventListener('mouseenter', () => { isHoveringCard = true; });
  container.addEventListener('mouseleave', () => { isHoveringCard = false; });
  document.addEventListener('mouseleave', () => {
    isHoveringCard = false;
    if (isActive) resetTargets();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isActive = true;
        window.addEventListener('mousemove', onMouseMove, { passive: true });
      } else {
        isActive = false;
        isHoveringCard = false;
        window.removeEventListener('mousemove', onMouseMove);
        resetTargets();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(section);

  function animate() {
    rafId = null;
    const ease = 0.1;
    curNx += (targetNx - curNx) * ease;
    curNy += (targetNy - curNy) * ease;
    curRx += (targetRx - curRx) * ease;
    curRy += (targetRy - curRy) * ease;
    curScale += (targetScale - curScale) * ease;

    const settled =
      Math.abs(targetRx - curRx) < 0.01 &&
      Math.abs(targetRy - curRy) < 0.01 &&
      Math.abs(targetNx - curNx) < 0.002 &&
      Math.abs(targetNy - curNy) < 0.002 &&
      Math.abs(targetScale - curScale) < 0.0005;

    if (settled) {
      curNx = targetNx;
      curNy = targetNy;
      curRx = targetRx;
      curRy = targetRy;
      curScale = targetScale;
    }

    // Whole 3D card stage tilt in shared preserve-3d space
    stage.style.transform = `rotateX(${curRx.toFixed(3)}deg) rotateY(${curRy.toFixed(3)}deg) scale(${curScale.toFixed(4)})`;

    // Differential depth parallax on elevated layers
    if (subject) {
      subject.style.transform = `translate3d(${(curNx * 9).toFixed(2)}px, ${(curNy * 6).toFixed(2)}px, 46px)`;
    }
    if (fgHud) {
      fgHud.style.transform = `translate3d(${(curNx * 13).toFixed(2)}px, ${(curNy * 9).toFixed(2)}px, 60px)`;
    }
    if (indexBadge) {
      indexBadge.style.transform = `translate3d(${(curNx * 15).toFixed(2)}px, ${(curNy * 10).toFixed(2)}px, 74px)`;
    }
    if (ribbon) {
      ribbon.style.transform = `translate3d(${(curNx * 12).toFixed(2)}px, ${(curNy * 8).toFixed(2)}px, 70px)`;
    }

    // Dynamic specular glare & inverse 3D drop-shadow
    const glareX = 50 + curNx * 42;
    const glareY = 38 + curNy * 38;
    const glareOpacity = Math.min(0.38, 0.16 + Math.hypot(curNx, curNy) * 0.16);
    container.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
    container.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
    container.style.setProperty('--glare-opacity', glareOpacity.toFixed(3));
    container.style.setProperty('--shadow-x', `${(-curNx * 16).toFixed(1)}px`);
    container.style.setProperty('--shadow-y', `${(12 - curNy * 9).toFixed(1)}px`);

    if (!settled) {
      rafId = requestAnimationFrame(animate);
    }
  }
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
      } catch {
        return;
      }

      const label = btn.querySelector('.contact-channel__copy-state');
      btn.classList.add('contact-channel--copied');
      if (label) label.textContent = 'COPIED';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('contact-channel--copied');
        if (label) label.textContent = 'COPY';
      }, 1800);
    });
  });
}

export function initAnimation() {
  runBootSequence();

  // Clock update
  setInterval(updateClock, 1000);
  updateClock();

  // Parallax
  initParallax();

  // About profile photo parallax
  initAboutPhotoParallax();

  // Contact one-click copy buttons
  initCopyButtons();
}
