import { initScroll } from './scroll.js';
import { initModal  } from './modal.js?v=2';
import { initProjects } from './gallery.js?v=4';
import { initAnimation } from './animation.js?v=2';
import { initCanvasBg } from './canvas.js';
import { initSkillsMatrix } from './skills-matrix.js';

document.addEventListener('DOMContentLoaded', () => {
  initCanvasBg();
  initSkillsMatrix();
  initScroll();
  initModal();
  initProjects();
  initAnimation();
});
