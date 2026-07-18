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
  
  if (!overlay) return;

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
          }, 400);
        }, 300);
      }, 250);
    }
  }
  
  requestAnimationFrame(update);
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
  const container = document.getElementById('about-photo-container');
  const image = document.getElementById('about-photo-img');
  const glow = document.getElementById('about-photo-glow');
  const fg = document.getElementById('about-photo-fg');
  
  if (!container || !image || !glow || !fg) return;
  
  let targetPhotoX = 0;
  let targetPhotoY = 0;
  let targetGlowX = 0;
  let targetGlowY = 0;
  let targetFgX = 0;
  let targetFgY = 0;
  
  let currentPhotoX = 0;
  let currentPhotoY = 0;
  let currentGlowX = 0;
  let currentGlowY = 0;
  let currentFgX = 0;
  let currentFgY = 0;
  
  let inactivityTimeout;
  
  window.addEventListener('mousemove', (e) => {
    // Normalize coordinates relative to window center [-0.5, 0.5]
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;
    
    // Background layer (glow) shifts the least: ±10px / ±8px
    targetGlowX = -normX * 10;
    targetGlowY = -normY * 8;
    
    // Character layer (middle) shifts moderately: ±25px / ±18px
    targetPhotoX = -normX * 25;
    targetPhotoY = -normY * 18;
    
    // Foreground effects layer (dots/crosshairs) shifts the most: ±45px / ±32px
    targetFgX = -normX * 45;
    targetFgY = -normY * 32;
    
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(() => {
      targetPhotoX = 0;
      targetPhotoY = 0;
      targetGlowX = 0;
      targetGlowY = 0;
      targetFgX = 0;
      targetFgY = 0;
    }, 1500);
  });
  
  document.addEventListener('mouseleave', () => {
    clearTimeout(inactivityTimeout);
    targetPhotoX = 0;
    targetPhotoY = 0;
    targetGlowX = 0;
    targetGlowY = 0;
    targetFgX = 0;
    targetFgY = 0;
  });
  
  function animate() {
    currentPhotoX += (targetPhotoX - currentPhotoX) * 0.05;
    currentPhotoY += (targetPhotoY - currentPhotoY) * 0.05;
    currentGlowX += (targetGlowX - currentGlowX) * 0.05;
    currentGlowY += (targetGlowY - currentGlowY) * 0.05;
    currentFgX += (targetFgX - currentFgX) * 0.05;
    currentFgY += (targetFgY - currentFgY) * 0.05;
    
    // Apply GPU-accelerated translate3d to create multi-layer depth-based mouse parallax
    glow.style.transform = `translate3d(${currentGlowX}px, ${currentGlowY}px, 0)`;
    image.style.transform = `translate3d(${currentPhotoX}px, ${currentPhotoY}px, 0)`;
    fg.style.transform = `translate3d(${currentFgX}px, ${currentFgY}px, 0)`;
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

export function initAnimation() {
  runBootSequence();
  
  // Clock update
  setInterval(updateClock, 1000);
  updateClock();
  
  // Activity Log
  initActivityLog();
  
  // Parallax
  initParallax();

  // About profile photo parallax
  initAboutPhotoParallax();
}
