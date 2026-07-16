/**
 * scroll.js - Scroll Snapping, IntersectionObserver Tracking, and Keyboard Navigation
 */

// Data mapping for active section display in the header
const SECTION_DATA = [
  { id: 'section-1' }, // Home (Header/HUD hidden)
  {
    id: 'section-2',
    event: 'EVENT_02',
    title: 'ABOUT',
    subtitle: 'PERSONNEL DOSSIER',
    counter: '02 / 07'
  },
  {
    id: 'section-3',
    event: 'EVENT_03',
    title: 'SKILLS',
    subtitle: 'CAPABILITY MATRIX',
    counter: '03 / 07'
  },
  {
    id: 'section-4',
    event: 'EVENT_04',
    title: 'PROJECTS',
    subtitle: 'OPERATIONAL ARCHIVE',
    counter: '04 / 07'
  },
  {
    id: 'section-5',
    event: 'EVENT_05',
    title: 'CERTIFICATES',
    subtitle: 'VERIFIED CREDENTIALS',
    counter: '05 / 07'
  },
  {
    id: 'section-6',
    event: 'EVENT_06',
    title: 'EXPERIENCE',
    subtitle: 'DEPLOYMENT TIMELINE',
    counter: '06 / 07'
  },
  {
    id: 'section-7',
    event: 'EVENT_07',
    title: 'CONTACT',
    subtitle: 'COMMS ESTABLISHMENT',
    counter: '07 / 07'
  }
];

/**
 * Triggers a cross-fade transition on a text element only if the value has changed.
 */
function updateTextWithFade(element, newText) {
  if (!element) return;
  if (element.textContent === newText) return;

  // Trigger fade out
  element.style.animation = 'textFadeOut 120ms ease-out forwards';

  // Wait for fade out to complete, swap text, then fade in
  setTimeout(() => {
    element.textContent = newText;
    element.style.animation = 'textFadeIn 120ms ease-in forwards';
  }, 120);
}

export function initScroll() {
  const sections = document.querySelectorAll('.section-viewport');
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  
  const header = document.getElementById('global-header');
  const hud = document.getElementById('global-hud');
  
  const headerEvent = document.getElementById('header-event');
  const headerTitle = document.getElementById('header-title');
  const headerSubtitle = document.getElementById('header-subtitle');
  const headerCounter = document.getElementById('header-counter');
  
  let currentActiveIndex = 0;

  if (sections.length === 0) return;

  // 1. IntersectionObserver to track active section index (center-spy method)
  const observerOptions = {
    root: null,
    rootMargin: "-49% 0px -49% 0px", // Detects sections passing through the vertical center line
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const activeLink = document.querySelector(`.sidebar-item[href="#${id}"]`);
        
        if (activeLink) {
          // Update active states on sidebar items
          sidebarItems.forEach(item => item.classList.remove('active'));
          activeLink.classList.add('active');
          
          // Update active class on viewport section elements
          sections.forEach(sec => sec.classList.remove('active'));
          entry.target.classList.add('active');
          
          const index = parseInt(activeLink.getAttribute('data-section'), 10);
          if (!isNaN(index)) {
            currentActiveIndex = index;
            
            // Header and HUD visibility rules
            if (index === 0) {
              // HOME: Hide Header and Bottom HUD
              if (header) header.classList.remove('visible');
              if (hud) hud.classList.remove('visible');
            } else {
              // ABOUT+: Show Header and Bottom HUD (Slides in)
              if (header) header.classList.add('visible');
              if (hud) hud.classList.add('visible');
              
              // Get data for the active section and animate text transitions
              const data = SECTION_DATA[index];
              if (data) {
                updateTextWithFade(headerEvent, data.event);
                updateTextWithFade(headerTitle, data.title);
                updateTextWithFade(headerSubtitle, data.subtitle);
                updateTextWithFade(headerCounter, data.counter);
              }
            }
          }
        }
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));

  // 2. Smooth Scrolling on Sidebar Navigation Clicks
  sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 3. Keyboard Navigation (ArrowUp/ArrowDown/PageUp/PageDown/Home/End)
  document.addEventListener('keydown', (e) => {
    // Skip hijacking keys if user is focused on interactive inputs
    const activeTagName = document.activeElement.tagName;
    if (activeTagName === 'INPUT' || activeTagName === 'TEXTAREA' || document.activeElement.isContentEditable) {
      return;
    }

    let targetIndex = -1;

    switch (e.key) {
      case 'ArrowDown':
      case 'PageDown':
        if (currentActiveIndex < sections.length - 1) {
          targetIndex = currentActiveIndex + 1;
        }
        e.preventDefault();
        break;
      case 'ArrowUp':
      case 'PageUp':
        if (currentActiveIndex > 0) {
          targetIndex = currentActiveIndex - 1;
        }
        e.preventDefault();
        break;
      case 'Home':
        targetIndex = 0;
        e.preventDefault();
        break;
      case 'End':
        targetIndex = sections.length - 1;
        e.preventDefault();
        break;
      default:
        break;
    }

    if (targetIndex !== -1 && targetIndex !== currentActiveIndex) {
      sections[targetIndex].scrollIntoView({ behavior: 'smooth' });
    }
  });
}
