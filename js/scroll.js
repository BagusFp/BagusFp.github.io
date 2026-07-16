/**
 * scroll.js - Scroll Snapping, IntersectionObserver Tracking, and Keyboard Navigation
 */

export function initScroll() {
  const sections = document.querySelectorAll('.section-viewport');
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  let currentActiveIndex = 0;

  if (sections.length === 0) return;

  // 1. IntersectionObserver to track active section index
  const observerOptions = {
    root: null, // viewport
    threshold: 0.51 // trigger when section dominates the viewport (slightly >50% to prevent dual triggers)
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const activeLink = document.querySelector(`.sidebar-item[href="#${id}"]`);
        
        if (activeLink) {
          // Remove active class from all items
          sidebarItems.forEach(item => item.classList.remove('active'));
          // Set active class on target item
          activeLink.classList.add('active');
          
          // Update current active tracker index
          const index = parseInt(activeLink.getAttribute('data-section'), 10);
          if (!isNaN(index)) {
            currentActiveIndex = index;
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
    // Skip hijacking keys if user is focused on interactive inputs (for future safety)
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
