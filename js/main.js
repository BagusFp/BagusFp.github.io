import { initScroll } from './scroll.js?v=10';
import { initModal  } from './modal.js?v=3';
import { initProjects, initCertificates } from './gallery.js?v=8';
import { initAnimation } from './animation.js?v=5';
import { initCanvasBg } from './canvas.js?v=3';
import { initSkillsMatrix } from './skills-matrix.js?v=2';
import { initTunnel } from './tunnel.js?v=2';

document.addEventListener('DOMContentLoaded', () => {
  initCanvasBg();
  initSkillsMatrix();
  initScroll();
  initModal();
  initProjects();
  initCertificates();
  initAnimation();
  initTunnel();
});
