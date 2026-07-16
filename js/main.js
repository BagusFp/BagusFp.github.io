/**
 * main.js - Core Entry Point
 * Imports modules and coordinates initialization.
 */

import { initScroll } from './scroll.js';
import { initAnimation } from './animation.js';
import { initGallery } from './gallery.js';
import { initModal } from './modal.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM fully loaded and parsed. Initializing systems...');
  
  // Initialize modular systems
  initScroll();
  initAnimation();
  initGallery();
  initModal();
});
