import * as THREE from 'three';
import * as TWEEN from '@tweenjs/tween.js';
import { DirectionalLight } from './Environment';
import { camera, cameraResizer } from '../core/Camera';
import { Renderer } from '../core/Renderer';
import { stats, gui } from '../core/Debug';
import { ObjectRegistry } from '../core/ObjectRegistry';
import { createBox } from '../components/Box';

export const scene = new THREE.Scene();

export function initWorld() {
  /**
   * Setup Scene
   */
  const dirLight = DirectionalLight();
  const ambLight = new THREE.AmbientLight(0x404040);
  const renderer = Renderer();
  cameraResizer(camera, renderer);

  scene.add(camera);
  scene.add(dirLight);
  scene.add(ambLight);
  scene.add(new THREE.AxesHelper(8)); // Debug

  // Initialize entities using factory functions
  const box = createBox();
  ObjectRegistry.add(box);

  /**
   * Setup Methods
   */
  function init() {
    renderer.setAnimationLoop(animate);
  }

  /**
   * Global Update Methods
   */
  function animate() {
    stats.begin();
    TWEEN.update();
    ObjectRegistry.updateAll();
    renderer.render(scene, camera);
    stats.end();
  }

  function debug() {
    // Add debug controls
    const boxFolder = gui.addFolder('Green Box');
    boxFolder.add(box.object.position, 'x', -10, 10);
    if (box.object instanceof THREE.Mesh) {
      boxFolder.add(box.object.material, 'wireframe');
    }
  }

  return {
    async start() {
      init();
      debug();
    },
  };
}
