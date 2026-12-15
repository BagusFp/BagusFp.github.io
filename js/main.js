import { initScroll } from './scroll.js?v=3';
import { initModal  } from './modal.js?v=3';
import { initProjects } from './gallery.js?v=5';
import { initAnimation } from './animation.js?v=3';
import { initCanvasBg } from './canvas.js?v=3';
import { initSkillsMatrix } from './skills-matrix.js';

document.addEventListener('DOMContentLoaded', () => {
  initCanvasBg();
  initSkillsMatrix();
  initScroll();
  initModal();
  initProjects();
  initAnimation();
});
