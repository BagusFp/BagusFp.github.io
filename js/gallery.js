/**
 * gallery.js — Projects section (Mission Archive) automatic loader & switcher
 */

const PROJECT_DATA = [
  {
    num: "MSN-001",
    title: "MYANIMEGW",
    category: "Web App — Anime Streaming",
    desc: "Personal anime streaming web app built with Next.js and TypeScript, deployed on Vercel. Features ongoing and completed catalogs, episode pages, and video playback with multiple stream sources and Indonesian subtitles.",
    url: "https://antiravity.vercel.app/",
    embed: true,
    github: "https://github.com/BagusFp/Antiravity",
    tags: ["Next.js", "TypeScript", "Vercel", "REST API"],
    fallbackTitle: "MYANIMEGW",
    fallbackDesc: "Anime streaming web app, live on Vercel."
  },
  {
    num: "MSN-002",
    title: "MYTIFY",
    category: "Web App — Music Streaming",
    desc: "Music streaming web app deployed on Vercel, with trending music, search, favorites, listening history, and a personal library.",
    url: "https://mytify-app.vercel.app/",
    embed: true,
    github: "https://github.com/BagusFp",
    tags: ["Web App", "Vercel", "Music Streaming"],
    fallbackTitle: "MYTIFY",
    fallbackDesc: "Music streaming web app, live on Vercel."
  },
  {
    num: "MSN-003",
    title: "MERATRIP",
    category: "Mobile App — Merapi Ecotourism",
    desc: "Flutter application for tourism in the Merapi area, with a destination catalog, live weather, trip planner, expense tracker, interactive map with location services, and scheduled notifications. Built with Supabase authentication and offline-first local storage.",
    url: "https://github.com/BagusFp/project-MobilePrak",
    github: "https://github.com/BagusFp/project-MobilePrak",
    tags: ["Flutter", "Dart", "Supabase", "Hive", "SQLite"],
    fallbackTitle: "MERATRIP",
    fallbackDesc: "Flutter app for Merapi ecotourism."
  },
  {
    num: "MSN-004",
    title: "SIMRS",
    category: "Web System — Hospital Management",
    desc: "Hospital management information system built with PHP and MariaDB, covering patient admission and cashier workflows, with black-box and white-box testing documented for the software quality assurance course.",
    url: "https://github.com/BagusFp/Rbpl",
    github: "https://github.com/BagusFp/Rbpl",
    tags: ["PHP", "MariaDB", "MySQL", "Black-Box Testing"],
    fallbackTitle: "SIMRS",
    fallbackDesc: "Hospital management information system."
  },
  {
    num: "MSN-005",
    title: "PLTS SOLAR ANALYSIS",
    category: "Data Analytics — Solar Radiation",
    desc: "Analysis of consecutive low solar radiation periods across Java using NASA POWER and BMKG data. K-Means clustering identified three radiation zones, and an XGBoost model was honestly evaluated against a monthly climatology baseline for solar power plant storage planning.",
    url: "https://www.linkedin.com/in/bagus-fajjar-pambudi/details/projects/",
    github: "https://github.com/BagusFp",
    tags: ["Python", "XGBoost", "K-Means", "PostgreSQL", "Power BI"],
    fallbackTitle: "PLTS SOLAR ANALYSIS",
    fallbackDesc: "Solar radiation analysis for Java."
  },
  {
    num: "MSN-006",
    title: "WEDPLAN",
    category: "UX Design — Wedding Planning App",
    desc: "Budget-based wedding planning app design, from user research and information architecture to wireframes, mockups, and an interactive Figma prototype covering vendor search, booking, and preparation checklists.",
    url: "https://www.linkedin.com/in/bagus-fajjar-pambudi/details/projects/",
    github: "https://github.com/BagusFp",
    tags: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
    fallbackTitle: "WEDPLAN",
    fallbackDesc: "Wedding planning app design."
  }
];

export function initProjects() {
  const items = document.querySelectorAll('.selector-item');
  const iframe = document.getElementById('p-iframe');
  const fallback = document.getElementById('p-fallback');
  const browserContent = document.querySelector('.browser-window__content');
  const iframeGuard = document.getElementById('p-iframe-guard');
  const showcase = document.querySelector('.projects__showcase');
  const infoPanel = document.querySelector('.projects__info-panel');
  const secProjects = document.getElementById('s4');
  const prevBtn = document.getElementById('p-prev');
  const nextBtn = document.getElementById('p-next');
  const counterEl = document.getElementById('p-counter');

  if (!items.length) return;

  let loaded = false;
  let currentIdx = 0;
  let swapTimer = null;

  // Render embedded sites as a scaled-down 1440px full desktop mini-browser
  const VIRTUAL_WIDTH = 1440;
  function fitIframeScale() {
    if (!iframe || !browserContent) return;
    const cw = browserContent.clientWidth;
    const ch = browserContent.clientHeight;
    if (!cw || !ch) return;
    const scale = cw / VIRTUAL_WIDTH;
    iframe.style.width = `${VIRTUAL_WIDTH}px`;
    iframe.style.height = `${Math.ceil(ch / scale)}px`;
    iframe.style.transform = `scale(${scale})`;
  }

  if (browserContent && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(fitIframeScale).observe(browserContent);
  }
  window.addEventListener('resize', fitIframeScale, { passive: true });
  fitIframeScale();

  // Prevent cross-origin iframe from trapping page wheel scrolling until user clicks preview
  function setIframeInteractive(active) {
    if (!browserContent) return;
    browserContent.classList.toggle('is-interactive', active);
  }

  iframeGuard?.addEventListener('click', () => setIframeInteractive(true));
  browserContent?.addEventListener('mouseleave', () => setIframeInteractive(false));

  function applyProject(idx) {
    const data = PROJECT_DATA[idx];
    if (!data) return;

    setIframeInteractive(false);

    // Hosted projects embed live in the mini browser; others show fallback
    if (data.embed && iframe) {
      fitIframeScale();
      iframe.src = data.url;
      iframe.classList.remove('hidden');
      fallback.classList.add('hidden');
      fallback.style.display = 'none';
      iframeGuard?.classList.remove('hidden');
    } else {
      if (iframe) {
        iframe.classList.add('hidden');
        iframe.removeAttribute('src');
      }
      iframeGuard?.classList.add('hidden');
      fallback.classList.remove('hidden');
      fallback.style.display = '';
    }

    const decorEl2 = fallback.querySelector('.fallback-decor');
    if (decorEl2) decorEl2.textContent = "ARCHIVE // EXTERNAL";
    const statusEl = document.getElementById('p-status-indicator');
    if (statusEl) {
      statusEl.textContent = "USE LINKS ON RIGHT PANEL";
      statusEl.className = "fallback-status";
    }
    const fTitle2 = document.getElementById('p-fallback-title');
    if (fTitle2) fTitle2.textContent = data.fallbackTitle;
    const fDesc2 = document.getElementById('p-fallback-desc');
    if (fDesc2) fDesc2.textContent = data.fallbackDesc;

    // Update domain/URL address bar
    const domain = data.url.replace('https://', '').replace(/\/$/, '');
    const urlEl = document.getElementById('p-url-display');
    if (urlEl) {
      urlEl.textContent = domain;
      urlEl.title = data.url;
    }

    // Update Info Panel
    const missionEl = document.getElementById('p-mission-num');
    const titleEl = document.getElementById('p-title');
    const catEl = document.getElementById('p-category');
    const descEl = document.getElementById('p-desc');
    const tagsEl = document.getElementById('p-tags');
    const liveEl = document.getElementById('p-link-live');
    const githubEl = document.getElementById('p-link-github');

    if (missionEl) missionEl.textContent = data.num;
    if (titleEl) titleEl.textContent = data.title;
    if (catEl) catEl.textContent = data.category;
    if (descEl) descEl.textContent = data.desc;

    if (tagsEl) {
      tagsEl.innerHTML = '';
      data.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }

    if (liveEl) liveEl.href = data.url;
    if (githubEl) githubEl.href = data.github;

    showcase?.classList.remove('projects-fade-out', 'projects-fade-out--prev');
    infoPanel?.classList.remove('projects-fade-out', 'projects-fade-out--prev');
  }

  function updateControls(idx) {
    items.forEach((btn, i) => btn.classList.toggle('selector-item--active', i === idx));
    if (counterEl) {
      const cur = String(idx + 1).padStart(2, '0');
      const tot = String(PROJECT_DATA.length).padStart(2, '0');
      counterEl.textContent = `${cur} / ${tot}`;
    }
  }

  function loadProject(idx, animate = false, dir = 1) {
    currentIdx = idx;
    updateControls(idx);

    if (swapTimer) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }
    if (!animate) {
      applyProject(idx);
      return;
    }
    const outClass = dir < 0 ? 'projects-fade-out--prev' : 'projects-fade-out';
    showcase?.classList.remove('projects-fade-out', 'projects-fade-out--prev');
    infoPanel?.classList.remove('projects-fade-out', 'projects-fade-out--prev');
    showcase?.classList.add(outClass);
    infoPanel?.classList.add(outClass);
    swapTimer = setTimeout(() => {
      applyProject(idx);
      swapTimer = null;
    }, 150);
  }

  function stepProject(delta) {
    const next = (currentIdx + delta + PROJECT_DATA.length) % PROJECT_DATA.length;
    loadProject(next, true, delta);
  }

  // Monitor Projects Section active state to auto-trigger the first load & reset scroll lock when leaving
  if (secProjects) {
    if (secProjects.classList.contains('is-active') && !loaded) {
      loaded = true;
      loadProject(0, false);
    }

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          if (secProjects.classList.contains('is-active')) {
            if (!loaded) {
              loaded = true;
              loadProject(0, false);
            }
          } else {
            setIframeInteractive(false);
          }
        }
      });
    });
    observer.observe(secProjects, { attributes: true });
  }

  // Switch handler for manual selection
  items.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.project, 10);
      if (idx === currentIdx) return;
      loadProject(idx, true, idx > currentIdx ? 1 : -1);
    });
  });

  prevBtn?.addEventListener('click', () => stepProject(-1));
  nextBtn?.addEventListener('click', () => stepProject(1));

  // Keyboard Left/Right navigation while viewing Projects section
  document.addEventListener('keydown', (e) => {
    if (!secProjects?.classList.contains('is-active')) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepProject(-1);
    }
  });
}

/**
 * Certificates PGR News 2-column switcher + category filter tabs.
 * Clicking any certificate row updates the featured preview image/card on the left.
 */
export function initCertificates() {
  const list = document.getElementById('certs-list');
  const preview = document.getElementById('cert-preview');
  const previewImg = document.getElementById('cert-preview-img');
  const previewIssuer = document.getElementById('cert-preview-issuer');
  const previewTitle = document.getElementById('cert-preview-title');
  const previewLink = document.getElementById('cert-preview-link');

  const fbBadge = document.getElementById('cert-fb-badge');
  const fbCode = document.getElementById('cert-fb-code');
  const fbDate = document.getElementById('cert-fb-date');
  const fbIssuer = document.getElementById('cert-fb-issuer');
  const fbTitle = document.getElementById('cert-fb-title');
  const fbSlot = document.getElementById('cert-fb-slot');

  if (!list || !preview) return;

  const rows = Array.from(list.querySelectorAll('.cert-row'));
  const tabs = Array.from(document.querySelectorAll('.certs__tab[data-cert-filter]'));
  if (!rows.length) return;

  let swapTimer = null;
  let activeRow = null;

  // Toggle between real certificate image and PGR tactical fallback card automatically
  if (previewImg) {
    previewImg.addEventListener('load', () => {
      if (previewImg.naturalWidth > 0) {
        preview.classList.remove('is-fallback');
      }
    });
    previewImg.addEventListener('error', () => {
      preview.classList.add('is-fallback');
    });
  }

  function applyCertificate(row) {
    const {
      code = '',
      slot = '',
      badge = '',
      title = '',
      issuer = '',
      date = '',
      img = '',
      url = '#'
    } = row.dataset;

    if (fbBadge) fbBadge.textContent = badge;
    if (fbCode) fbCode.textContent = code;
    if (fbDate) fbDate.textContent = date.toUpperCase();
    if (fbIssuer) fbIssuer.textContent = issuer;
    if (fbTitle) fbTitle.textContent = title;
    if (fbSlot) fbSlot.textContent = slot;

    if (previewIssuer) previewIssuer.textContent = `${issuer} • ${date}`;
    if (previewTitle) previewTitle.textContent = title;
    if (previewLink) previewLink.href = url;

    if (previewImg) {
      preview.classList.add('is-fallback');
      previewImg.alt = `${title} — ${issuer}`;
      if (img) {
        previewImg.src = img;
        // Cached image already loaded
        if (previewImg.complete && previewImg.naturalWidth > 0) {
          preview.classList.remove('is-fallback');
        }
      } else {
        previewImg.removeAttribute('src');
      }
    }

    preview.classList.remove('is-swapping');
  }

  function selectRow(row, animate = true) {
    if (!row || row === activeRow) return;
    activeRow = row;

    rows.forEach((r) => r.classList.toggle('is-active', r === row));

    if (swapTimer) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }

    if (!animate) {
      applyCertificate(row);
      return;
    }

    preview.classList.add('is-swapping');
    swapTimer = setTimeout(() => {
      applyCertificate(row);
      swapTimer = null;
    }, 110);
  }

  rows.forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('.cert-row__link')) return;
      selectRow(row, true);
    });
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectRow(row, true);
      }
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.certFilter || 'all';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      let firstVisible = null;
      rows.forEach((row) => {
        const match = filter === 'all' || row.dataset.category === filter;
        row.classList.toggle('is-hidden', !match);
        if (match && !firstVisible) firstVisible = row;
      });

      // Keep left preview synced with visible category
      if (firstVisible && (!activeRow || activeRow.classList.contains('is-hidden'))) {
        selectRow(firstVisible, true);
      }
    });
  });

  // Initialize first certificate immediately
  selectRow(rows[0], false);
}
