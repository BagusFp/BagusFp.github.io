/**
 * gallery.js — Projects section (Mission Archive) automatic loader & switcher
 */

const PROJECT_DATA = [
  {
    num: "MSN-001",
    title: "MYTIFY",
    category: "Music Streaming Platform",
    desc: "High-fidelity audio streaming client designed for low-latency playback and minimal memory footprints. Features dynamic queueing algorithms, custom audio visualizer node, and seamless offline sync protocols.",
    url: "https://mytify-app.vercel.app/",
    github: "#",
    tags: ["React.js", "Redux Toolkit", "Web Audio API", "Node.js", "Express", "MongoDB"],
    fallbackTitle: "MYTIFY PLAYBACK TERMINAL"
  },
  {
    num: "MSN-002",
    title: "ANTIRAVITY",
    category: "Anime Streaming Platform",
    desc: "Cinematic content delivery system optimized for high-bitrate video decoding. Features custom canvas-accelerated video rendering, metadata indexing, and user preference recommendation nodes.",
    url: "https://antiravity.vercel.app/",
    github: "#",
    tags: ["Vue.js", "Pinia", "HLS.js", "PostgreSQL", "TailwindCSS", "Docker"],
    fallbackTitle: "ANTIRAVITY SYSTEM NODE"
  }
];

export function initProjects() {
  const items = document.querySelectorAll('.selector-item');
  const iframe = document.getElementById('p-iframe');
  const fallback = document.getElementById('p-fallback');
  const showcase = document.querySelector('.projects__showcase');
  const infoPanel = document.querySelector('.projects__info-panel');
  const secProjects = document.getElementById('s4');

  if (!items.length) return;

  let loaded = false;

  function loadProject(idx) {
    const data = PROJECT_DATA[idx];
    if (!data) return;

    // Show loading state
    if (iframe && fallback) {
      fallback.style.display = ''; // Reset inline display
      iframe.classList.add('hidden');
      fallback.classList.remove('hidden');

      const fTitleEl = document.getElementById('p-fallback-title');
      const fDescEl = document.getElementById('p-fallback-desc');
      const decorEl = fallback.querySelector('.fallback-decor');
      const statusIndicator = document.getElementById('p-status-indicator');

      if (fTitleEl) fTitleEl.textContent = "INITIALIZING...";
      if (fDescEl) fDescEl.textContent = `Establishing link to ${data.title} node...`;
      if (decorEl) decorEl.textContent = "SYSTEM: CONNECTING";
      if (statusIndicator) {
        statusIndicator.textContent = "CONNECTING...";
        statusIndicator.className = "fallback-status fallback-status--loading";
      }

      // Fade out current panel/preview
      showcase?.classList.add('projects-fade-out');
      infoPanel?.classList.add('projects-fade-out');

      setTimeout(() => {
        // Set onload handler BEFORE setting src to avoid race conditions
        iframe.onload = () => {
          iframe.classList.remove('hidden');
          fallback.classList.add('hidden');
          // Fully remove after fade-out transition (300ms)
          setTimeout(() => {
            if (fallback.classList.contains('hidden')) {
              fallback.style.display = 'none';
            }
          }, 300);
        };

        // Set new URL and load
        iframe.src = data.url;
        
        // Safety timeout
        setTimeout(() => {
          if (iframe.src === data.url && fallback.style.display !== 'none') {
            iframe.classList.remove('hidden');
            fallback.classList.add('hidden');
            setTimeout(() => {
              if (fallback.classList.contains('hidden')) {
                fallback.style.display = 'none';
              }
            }, 300);
          }
        }, 3000);

        // Update domain/URL address bar
        const domain = data.url.replace('https://', '').replace('/', '');
        const urlEl = document.getElementById('p-url-display');
        if (urlEl) urlEl.textContent = domain;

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

        // Fade back in
        showcase?.classList.remove('projects-fade-out');
        infoPanel?.classList.remove('projects-fade-out');
      }, 400); // 400ms loading duration
    }
  }

  // Monitor Projects Section active state to auto-trigger the first load
  if (secProjects) {
    // If it starts active
    if (secProjects.classList.contains('is-active') && !loaded) {
      loaded = true;
      loadProject(0);
    }

    // Observe class mutation
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          if (secProjects.classList.contains('is-active') && !loaded) {
            loaded = true;
            loadProject(0);
          }
        }
      });
    });
    observer.observe(secProjects, { attributes: true });
  }

  // Switch handler for manual selection
  items.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('selector-item--active')) return;

      const idx = parseInt(btn.dataset.project, 10);

      // Update active nav button
      items.forEach(i => i.classList.remove('selector-item--active'));
      btn.classList.add('selector-item--active');

      loadProject(idx);
    });
  });
}
