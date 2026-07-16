/**
 * gallery.js — Projects section tab switching
 */
export function initProjects() {
  const navBtns = document.querySelectorAll('.project-nav__item');
  const cards   = document.querySelectorAll('.project-card');

  if (!navBtns.length) return;

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.project;
      navBtns.forEach(b => b.classList.remove('project-nav__item--active'));
      cards.forEach(c => c.classList.remove('project-card--active'));
      btn.classList.add('project-nav__item--active');
      const target = document.querySelector(`.project-card[data-project="${idx}"]`);
      if (target) target.classList.add('project-card--active');
    });
  });
}
