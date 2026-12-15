import { initScroll } from './scroll.js?v=5';
import { initModal  } from './modal.js?v=3';
import { initProjects } from './gallery.js?v=7';
import { initAnimation } from './animation.js?v=5';
import { initCanvasBg } from './canvas.js?v=3';
import { initSkillsMatrix } from './skills-matrix.js?v=2';

document.addEventListener('DOMContentLoaded', () => {
  initCanvasBg();
  initSkillsMatrix();
  initScroll();
  initModal();
  initProjects();
  initAnimation();
});
