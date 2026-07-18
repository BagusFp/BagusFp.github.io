/**
 * scroll.js — Section tracking, header/HUD visibility, keyboard navigation
 */

const SECTIONS = [
  { event: '',         title: '',          sub: '',          page: '01 / 07', hud: 'HOME' },
  { event: 'EVENT 02', title: 'ABOUT',     sub: 'BIOGRAPHY', page: '02 / 07', hud: 'ABOUT' },
  { event: 'EVENT 03', title: 'SKILLS',    sub: 'TECH STACK', page: '03 / 07', hud: 'SKILLS' },
  { event: 'EVENT 04', title: 'PROJECTS',  sub: 'ARCHIVE',   page: '04 / 07', hud: 'PROJECTS' },
  { event: 'EVENT 05', title: 'CERTS',     sub: 'CREDENTIALS', page: '05 / 07', hud: 'CERTIFICATES' },
  { event: 'EVENT 06', title: 'EXPERIENCE',sub: 'HISTORY',   page: '06 / 07', hud: 'EXPERIENCE' },
  { event: 'EVENT 07', title: 'CONTACT',   sub: 'COMMS',     page: '07 / 07', hud: 'CONTACT' },
];

function fadeText(el, newText) {
  if (!el || el.textContent === newText) return;
  el.style.transition = 'opacity 80ms ease';
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = newText;
    el.style.transition = 'opacity 120ms ease';
    el.style.opacity = '1';
  }, 80);
}

function scrambleText(element, finalString, duration = 1000) {
  if (!element) return;
  const chars = '!@#$%^&*()_+~`|}{[]:;?><,./-';
  const start = performance.now();
  const targetText = finalString.replace(/<br\s*\/?>/gi, '\n');
  
  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    
    let result = '';
    for (let i = 0; i < targetText.length; i++) {
      if (targetText[i] === '\n') {
        result += '<br>';
      } else if (targetText[i] === ' ') {
        result += ' ';
      } else if (progress === 1) {
        result += targetText[i];
      } else {
        const charProgress = i / targetText.length;
        if (progress > charProgress) {
          result += targetText[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
    }
    
    element.innerHTML = result;
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

export function initScroll() {
  const scrollRoot = document.getElementById('scroll-root');
  const sections   = document.querySelectorAll('.section');
  const sideItems  = document.querySelectorAll('.sidebar__item');
  const header     = document.getElementById('g-header');
  const hud        = document.getElementById('g-hud');
  const hEvent     = document.getElementById('h-event');
  const hTitle     = document.getElementById('h-title');
  const hSub       = document.getElementById('h-sub');
  const hPage      = document.getElementById('h-page');
  const hudLabel   = document.getElementById('hud-label');

  if (!scrollRoot || !sections.length) return;

  // Prevent scrolling up when at the very top (Home section)
  scrollRoot.addEventListener('wheel', (e) => {
    if (scrollRoot.scrollTop <= 0 && e.deltaY < 0) {
      e.preventDefault();
    }
  }, { passive: false });

  let touchStartY = 0;
  scrollRoot.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  scrollRoot.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY;
    const deltaY = touchStartY - touchY;
    if (scrollRoot.scrollTop <= 0 && deltaY < 0) {
      e.preventDefault();
    }
  }, { passive: false });

  let current = 0;

  function activate(index) {
    if (index === current && index !== 0) return;
    current = index;

    // Sidebar active state
    sideItems.forEach((item, i) => {
      item.classList.toggle('sidebar__item--active', i === index);
    });

    // Section active class
    sections.forEach((sec, i) => sec.classList.toggle('is-active', i === index));

    const data = SECTIONS[index];
    if (index === 0) {
      header?.classList.remove('is-visible');
      hud?.classList.remove('is-visible');
      
      // Trigger Scramble Text on Home Name
      const homeName = document.querySelector('.home__name');
      if (homeName) {
        if (!homeName.dataset.original) {
          homeName.dataset.original = homeName.innerHTML;
        }
        scrambleText(homeName, homeName.dataset.original);
      }
    } else {
      header?.classList.add('is-visible');
      hud?.classList.add('is-visible');
      if (hEvent) hEvent.textContent = data.event;
      fadeText(hTitle, data.title);
      fadeText(hSub,   data.sub);
      fadeText(hPage,  data.page);
      if (hudLabel) hudLabel.textContent = data.hud;
    }
  }

  // IntersectionObserver — center-spy
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.dataset.section, 10);
        if (!isNaN(idx)) activate(idx);
      }
    });
  }, { root: scrollRoot, rootMargin: '-49% 0px -49% 0px', threshold: 0 });

  sections.forEach(sec => observer.observe(sec));

  // Sidebar nav click — smooth scroll
  sideItems.forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(item.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      if (current < sections.length - 1) sections[current + 1].scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      if (current > 0) sections[current - 1].scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'Home') { e.preventDefault(); sections[0].scrollIntoView({ behavior: 'smooth' }); }
    if (e.key === 'End')  { e.preventDefault(); sections[sections.length - 1].scrollIntoView({ behavior: 'smooth' }); }
  });
}
