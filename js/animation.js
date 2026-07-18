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
  const verified = document.getElementById('boot-verified');
  const welcome = document.getElementById('boot-welcome');
  
  if (!overlay) {
    playCinematicEntrance();
    return;
  }

  // Mark body as booting
  document.body.classList.add('booting');

  const start = performance.now();
  const duration = 1000; // 1000ms duration

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    
    if (progressBar) progressBar.style.width = `${progress * 100}%`;
    if (percentage) percentage.textContent = `${Math.floor(progress * 100)}%`;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      // Completed loading
      if (verified) verified.classList.add('visible');
      setTimeout(() => {
        if (welcome) welcome.classList.add('visible');
        setTimeout(() => {
          // Fade out overlay
          overlay.classList.add('fade-out');
          document.body.classList.remove('booting');
          setTimeout(() => {
            overlay.remove();
            playCinematicEntrance();
          }, 400);
        }, 300);
      }, 250);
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
    bg.style.transition = `opacity 300ms ${ease}`;
  }
  if (navToggle) {
    navToggle.style.opacity = '0';
    navToggle.style.transform = 'translateX(-20px)';
    navToggle.style.transition = `opacity 400ms ${ease}, transform 400ms ${ease}`;
  }
  if (hudPanel) {
    hudPanel.style.opacity = '0';
    hudPanel.style.transform = 'translateY(12px)';
    hudPanel.style.transition = `opacity 450ms ${ease}, transform 450ms ${ease}`;
  }
  nameLines.forEach(line => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(30px)';
    line.style.transition = `opacity 550ms ${ease}, transform 550ms ${ease}`;
  });
  if (subtitle) {
    subtitle.style.opacity = '0';
    subtitle.style.transform = 'translateY(10px)';
    subtitle.style.transition = `opacity 450ms ${ease}, transform 450ms ${ease}`;
  }
  if (tagline) {
    tagline.style.opacity = '0';
    tagline.style.transform = 'translateY(8px)';
    tagline.style.transition = `opacity 400ms ${ease}, transform 400ms ${ease}`;
  }
  if (statusInfo) {
    statusInfo.style.opacity = '0';
    statusInfo.style.transition = `opacity 350ms ${ease}`;
  }
  if (buttons) {
    buttons.style.opacity = '0';
    buttons.style.transform = 'translateY(10px)';
    buttons.style.transition = `opacity 350ms ${ease}, transform 350ms ${ease}`;
  }
  
  // Trigger transitions sequentially
  // ① Background (immediate)
  requestAnimationFrame(() => {
    if (bg) bg.style.opacity = '1';
  });
  
  // ② Left Navigation (immediate)
  setTimeout(() => {
    if (navToggle) {
      navToggle.style.opacity = '1';
      navToggle.style.transform = 'translateX(0)';
    }
  }, 50);
  
  // ③ Right System Panel (delay 150ms)
  setTimeout(() => {
    if (hudPanel) {
      hudPanel.style.opacity = '1';
      hudPanel.style.transform = 'translateY(0)';
    }
  }, 150);
  
  // ④ Main Heading (animated line-by-line)
  // Sequence: BAGUS -> FAJJAR -> PAMBUDI
  // Delay between lines: 170ms
  const nameStartDelay = 250;
  nameLines.forEach((line, index) => {
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, nameStartDelay + index * 170);
  });
  
  // ⑤ Subtitle (delay: 850ms)
  setTimeout(() => {
    if (subtitle) {
      subtitle.style.opacity = '1';
      subtitle.style.transform = 'translateY(0)';
    }
  }, 850);
  
  // ⑥ Tagline (delay: 970ms)
  setTimeout(() => {
    if (tagline) {
      tagline.style.opacity = '1';
      tagline.style.transform = 'translateY(0)';
    }
  }, 970);
  
  // ⑦ Status Information (delay: 1070ms)
  setTimeout(() => {
    if (statusInfo) {
      statusInfo.style.opacity = '1';
    }
  }, 1070);
  
  // ⑧ Buttons (delay: 1170ms)
  setTimeout(() => {
    if (buttons) {
      buttons.style.opacity = '1';
      buttons.style.transform = 'translateY(0)';
    }
  }, 1170);
  
  // ⑨ Activity Log (start updating only AFTER all entrance animations finish: 1500ms)
  setTimeout(() => {
    initActivityLog();
    
    // Clean up classes and inline styles to fallback to CSS transitions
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
  }, 1550);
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

    // Keep only last 3
    while (logList.children.length > 3) {
      const first = logList.firstChild;
      if (first) {
        first.classList.remove('visible');
        setTimeout(() => {
          first.remove();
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
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2) * 4; // max 4px
    const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2) * 4; // max 4px
    
    const bgGrid = document.querySelector('.g-bg__grid');
    const bgBlueprint = document.querySelector('.g-bg__blueprint');
    const bgGlows = document.querySelectorAll('.g-bg__glow');
    const bgWord = document.querySelector('.home__bg-word-wrap');
    
    if (bgGrid) {
      bgGrid.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    if (bgBlueprint) {
      bgBlueprint.style.transform = `translate3d(${x * 0.6}px, ${y * 0.6}px, 0)`;
    }
    bgGlows.forEach(glow => {
      glow.style.transform = `translate3d(${x * 1.5}px, ${y * 1.5}px, 0)`;
    });
    if (bgWord) {
      bgWord.style.transform = `translate(-50%, -50%) translate3d(${x * 0.8}px, ${y * 0.8}px, 0)`;
    }
  }, { passive: true });
}

function initAboutPhotoParallax() {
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
  
  const onMouseMove = (e) => {
    if (!isActive) return;
    
    // Normalize coordinates relative to window viewport [-1, 1]
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = (e.clientY / window.innerHeight) * 2 - 1;
    
    // Map normalized coordinates to 2.5D rotation and translation limits
    targetRotateX = -normY * 4;   // Max ±4°
    targetRotateY = normX * 6;    // Max ±6°
    targetTranslateX = normX * 12; // Max ±12px
    targetTranslateY = normY * 8;  // Max ±8px
    targetScale = 1.05;            // Scale active
  };
  
  // Set up intersection observer to detect when About section is in viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isActive = true;
        window.addEventListener('mousemove', onMouseMove);
      } else {
        isActive = false;
        window.removeEventListener('mousemove', onMouseMove);
        // Smoothly reset back to neutral values
        targetRotateX = 0;
        targetRotateY = 0;
        targetTranslateX = 0;
        targetTranslateY = 0;
        targetScale = 1.0;
      }
    });
  }, { threshold: 0.1 });
  
  observer.observe(section);
  
  function animate() {
    // Smooth linear interpolation (easing factor 0.08)
    currentRotateX += (targetRotateX - currentRotateX) * 0.08;
    currentRotateY += (targetRotateY - currentRotateY) * 0.08;
    currentTranslateX += (targetTranslateX - currentTranslateX) * 0.08;
    currentTranslateY += (targetTranslateY - currentTranslateY) * 0.08;
    currentScale += (targetScale - currentScale) * 0.08;
    
    // Combine 3D perspective transforms into a single declaration
    image.style.transform = `perspective(1200px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translate3d(${currentTranslateX}px, ${currentTranslateY}px, 0) scale(${currentScale})`;
    
    requestAnimationFrame(animate);
  }
  
  animate();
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
