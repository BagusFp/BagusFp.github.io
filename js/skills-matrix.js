/**
 * skills-matrix.js — Capability Matrix Engineering OS System
 * Controls section initialization, capability verification lines, scanlines, and automated OS analysis.
 */

let skillsInitialized = false;
let analysisTimer = null;
let scanlineTimer = null;

export function initSkillsMatrix() {
  const skillsSection = document.getElementById('s3');
  if (!skillsSection) return;

  // Initialize bars on load if needed or when activated
  setupSkillItems();
  setupTimers();
}

function setupSkillItems() {
  const skillItems = document.querySelectorAll('#s3 .skill-item');
  skillItems.forEach(item => {
    const levelEl = item.querySelector('.skill-item__level');
    const barEl = item.querySelector('.skill-item__bar');
    const level = levelEl ? levelEl.dataset.level || '75' : '75';
    if (barEl) {
      barEl.style.setProperty('--target-level', `${level}%`);
    }
  });
}

export function onSkillsSectionActivate() {
  const skillsSection = document.getElementById('s3');
  if (!skillsSection) return;

  if (!skillsInitialized) {
    runInitialCapabilitySequence();
  } else {
    // If already initialized once, ensure categories & bars remain loaded
    revealCategories();
    animateCapabilityLines();
  }
}

function runInitialCapabilitySequence() {
  skillsInitialized = true;

  const initBanner = document.getElementById('skills-init-banner');
  const modBackend = document.getElementById('skills-mod-backend');
  const modFrontend = document.getElementById('skills-mod-frontend');
  const modSystems = document.getElementById('skills-mod-systems');
  const titleScan = document.getElementById('skills-title-scan');

  // Step 1: Banner display
  if (initBanner) {
    initBanner.classList.add('visible');

    setTimeout(() => {
      if (modBackend) modBackend.querySelector('.mod-state').classList.add('ready');
      if (modBackend) modBackend.querySelector('.mod-state').textContent = 'READY';
    }, 220);

    setTimeout(() => {
      if (modFrontend) modFrontend.querySelector('.mod-state').classList.add('ready');
      if (modFrontend) modFrontend.querySelector('.mod-state').textContent = 'READY';
    }, 440);

    setTimeout(() => {
      if (modSystems) modSystems.querySelector('.mod-state').classList.add('ready');
      if (modSystems) modSystems.querySelector('.mod-state').textContent = 'READY';
    }, 660);

    setTimeout(() => {
      initBanner.classList.remove('visible');
      // After banner fades, launch title scan & category reveal
      setTimeout(() => {
        if (titleScan) {
          titleScan.classList.remove('scanning');
          void titleScan.offsetWidth; // trigger reflow
          titleScan.classList.add('scanning');
        }
        revealCategories();
        animateCapabilityLines();
      }, 200);
    }, 900);
  } else {
    if (titleScan) {
      titleScan.classList.add('scanning');
    }
    revealCategories();
    animateCapabilityLines();
  }
}

function revealCategories() {
  const categories = document.querySelectorAll('#s3 .skill-category');
  categories.forEach((cat, idx) => {
    setTimeout(() => {
      cat.classList.add('loaded');
    }, idx * 140);
  });
}

function animateCapabilityLines() {
  const skillItems = document.querySelectorAll('#s3 .skill-item');
  skillItems.forEach((item, idx) => {
    const barEl = item.querySelector('.skill-item__bar');
    const levelEl = item.querySelector('.skill-item__level');
    const targetLevel = levelEl ? levelEl.dataset.level || '75' : '75';

    if (barEl) {
      setTimeout(() => {
        barEl.style.width = `${targetLevel}%`;
      }, 150 + idx * 40);
    }
  });
}

function setupTimers() {
  // Occasional scanline highlight (every 18-24 seconds)
  if (!scanlineTimer) {
    scanlineTimer = setInterval(() => {
      if (document.body.classList.contains('intro-active')) return;
      triggerOccasionalScan();
    }, 20000);
  }

  // Advanced Capability Analysis (every 25-35 seconds)
  if (!analysisTimer) {
    analysisTimer = setInterval(() => {
      const skillsSection = document.getElementById('s3');
      if (!skillsSection || !skillsSection.classList.contains('is-active')) return;
      triggerRandomSkillAnalysis();
    }, 28000);
  }
}

function triggerOccasionalScan() {
  const scanElements = document.querySelectorAll('#s3 .skill-item__scan');
  scanElements.forEach((scan, idx) => {
    setTimeout(() => {
      scan.classList.remove('scanning');
      void scan.offsetWidth;
      scan.classList.add('scanning');
    }, idx * 60);
  });
}

function triggerRandomSkillAnalysis() {
  const skillItems = Array.from(document.querySelectorAll('#s3 .skill-item'));
  if (!skillItems.length) return;

  const randomIndex = Math.floor(Math.random() * skillItems.length);
  const targetItem = skillItems[randomIndex];
  const badgeEl = targetItem.querySelector('.skill-item__badge');
  const scanEl = targetItem.querySelector('.skill-item__scan');
  
  if (!badgeEl) return;

  const originalBadge = targetItem.dataset.badge || badgeEl.textContent;

  // Phase 1: Analyzing
  targetItem.classList.add('is-analyzing');
  badgeEl.textContent = 'ANALYZING...';

  if (scanEl) {
    scanEl.classList.remove('scanning');
    void scanEl.offsetWidth;
    scanEl.classList.add('scanning');
  }

  // Phase 2: Verified
  setTimeout(() => {
    badgeEl.textContent = 'VERIFIED';
  }, 420);

  // Phase 3: Return to normal
  setTimeout(() => {
    targetItem.classList.remove('is-analyzing');
    badgeEl.textContent = originalBadge;
  }, 850);
}
