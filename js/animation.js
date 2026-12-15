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
  
  if (!overlay) {
    playCinematicEntrance();
    return;
  }

  // Mark body as booting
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
  const start = performance.now();
  const duration = 380; // Accelerated 380ms boot loading duration

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const pctVal = Math.floor(progress * 100);
    
    if (progressBar) progressBar.style.width = `${pctVal}%`;
    if (percentage) percentage.textContent = `${pctVal}%`;

    // Append log line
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
      requestAnimationFrame(update);
    } else {
      // Completed loading
      if (verified) {
        verified.textContent = '[ ACCESS GRANTED ]';
        verified.classList.add('active');
      }
      setTimeout(() => {
        if (verified) verified.style.display = 'none';
        if (welcome) welcome.classList.add('visible');
        setTimeout(() => {
          // Fade out overlay
          overlay.classList.add('fade-out');
          document.body.classList.remove('booting');
          setTimeout(() => {
            overlay.remove();
            playCinematicEntrance();
          }, 180);
        }, 120);
      }, 100);
    }
  }
  
  requestAnimationFrame(update);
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
  const image = document.getElementById('about-photo-img');
  
  if (!section || !image) return;
  
  let targetRotateX = 0;
  let targetRotateY = 0;
  let targetTranslateX = 0;
  let targetTranslateY = 0;
  let targetScale = 1.0;
  
  let currentRotateX = 0;
  let currentRotateY = 0;
  let currentTranslateX = 0;
  let currentTranslateY = 0;
  let currentScale = 1.0;
  
  let isActive = false;
  let rafId = null;

  function startLoop() {
    if (!rafId) rafId = requestAnimationFrame(animate);
  }
  
  const onMouseMove = (e) => {
    if (!isActive) return;
    
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = (e.clientY / window.innerHeight) * 2 - 1;
    
    targetRotateX = -normY * 4;
    targetRotateY = normX * 6;
    targetTranslateX = normX * 12;
    targetTranslateY = normY * 8;
    targetScale = 1.05;
    startLoop();
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isActive = true;
        window.addEventListener('mousemove', onMouseMove, { passive: true });
      } else {
        isActive = false;
        window.removeEventListener('mousemove', onMouseMove);
        targetRotateX = 0;
        targetRotateY = 0;
        targetTranslateX = 0;
        targetTranslateY = 0;
        targetScale = 1.0;
        startLoop();
      }
    });
  }, { threshold: 0.1 });
  
  observer.observe(section);
  
  function animate() {
    rafId = null;
    currentRotateX += (targetRotateX - currentRotateX) * 0.08;
    currentRotateY += (targetRotateY - currentRotateY) * 0.08;
    currentTranslateX += (targetTranslateX - currentTranslateX) * 0.08;
    currentTranslateY += (targetTranslateY - currentTranslateY) * 0.08;
    currentScale += (targetScale - currentScale) * 0.08;

    const settled =
      Math.abs(targetRotateX - currentRotateX) < 0.005 &&
      Math.abs(targetRotateY - currentRotateY) < 0.005 &&
      Math.abs(targetTranslateX - currentTranslateX) < 0.01 &&
      Math.abs(targetTranslateY - currentTranslateY) < 0.01 &&
      Math.abs(targetScale - currentScale) < 0.0005;

    if (settled) {
      currentRotateX = targetRotateX;
      currentRotateY = targetRotateY;
      currentTranslateX = targetTranslateX;
      currentTranslateY = targetTranslateY;
      currentScale = targetScale;
    }
    
    image.style.transform = `perspective(1200px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translate3d(${currentTranslateX}px, ${currentTranslateY}px, 0) scale(${currentScale})`;
    
    if (!settled) {
      rafId = requestAnimationFrame(animate);
    }
  }
}

export function initAnimation() {
  runBootSequence();
  
  // Clock update
  setInterval(updateClock, 1000);
  updateClock();
  
  // Activity Log will be initialized inside playCinematicEntrance after intro finishes

  
  // Parallax
  initParallax();

  // About profile photo parallax
  initAboutPhotoParallax();
}
