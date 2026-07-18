/**
 * main.js — Entry point. Initializes all modules.
 */
import { initScroll } from './scroll.js';
import { initModal  } from './modal.js';
import { initProjects } from './gallery.js';
import { initAnimation } from './animation.js';

document.addEventListener('DOMContentLoaded', () => {
  initScroll();
  initModal();
  initProjects();
  initAnimation();
});
