/**
 * modal.js - Overlay management and keyboard accessibility (focus trapping)
 */

export function initModal() {
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar-nav');
  const backdrop = document.getElementById('sidebar-backdrop');
  
  if (!toggleBtn || !sidebar || !backdrop) return;
  
  let isOpen = false;
  let focusTrapHandler = null;

  const openSidebar = () => {
    isOpen = true;
    sidebar.classList.add('open');
    backdrop.classList.add('open');
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    sidebar.setAttribute('aria-hidden', 'false');
    
    // Trap focus inside the sidebar
    focusTrapHandler = enableFocusTrap(sidebar, toggleBtn);
  };
  
  const closeSidebar = () => {
    isOpen = false;
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    sidebar.setAttribute('aria-hidden', 'true');
    
    // Release focus trap
    if (focusTrapHandler) {
      sidebar.removeEventListener('keydown', focusTrapHandler);
      focusTrapHandler = null;
    }
    
    // Focus returns to the toggle button
    toggleBtn.focus();
  };
  
  toggleBtn.addEventListener('click', () => {
    if (isOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });
  
  backdrop.addEventListener('click', closeSidebar);
  
  // Dismiss sidebar on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeSidebar();
    }
  });
  
  // Close sidebar on link clicks before scrolling begins
  const menuItems = sidebar.querySelectorAll('.sidebar-item');
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      if (isOpen) {
        closeSidebar();
      }
    });
  });
}

/**
 * Traps Tab focus cycles within a given container element.
 */
function enableFocusTrap(container, triggerElement) {
  const focusableSelectors = 'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select';
  
  // Include the toggle trigger button as part of the focus cycle for easy toggling
  const getFocusableElements = () => {
    const list = Array.from(container.querySelectorAll(focusableSelectors));
    list.unshift(triggerElement); // Add trigger button to start of loop
    return list;
  };
  
  const handleKeyDown = (e) => {
    if (e.key !== 'Tab') return;
    
    const focusableElements = getFocusableElements();
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      // Shift + Tab: Cycle backward
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      // Tab: Cycle forward
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  };
  
  container.addEventListener('keydown', handleKeyDown);
  
  // Focus the first interactive element inside the sidebar when opened
  const sidebarFocusables = container.querySelectorAll(focusableSelectors);
  if (sidebarFocusables.length > 0) {
    setTimeout(() => sidebarFocusables[0].focus(), 50);
  }
  
  return handleKeyDown;
}
