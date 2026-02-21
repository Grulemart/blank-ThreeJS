import Stats from 'stats.js';
import GUI from 'lil-gui';

/**
 * Performance Monitor
 */
export const stats = new Stats();
stats.showPanel(0); // 0: fps, 1: ms, 2: mb, 3+: custom
if (typeof document !== 'undefined') {
  document.body.appendChild(stats.dom);
  // Position it better
  stats.dom.style.left = '0px';
  stats.dom.style.top = '0px';
}

/**
 * Debug GUI (lil-gui)
 * Usage: gui.add(object, 'property', min, max, step)
 */
export const gui = new GUI({
  title: 'Debug Menu',
});

// Optionally hide it in production
if (import.meta.env.PROD) {
  gui.hide();
  stats.dom.style.display = 'none';
}
