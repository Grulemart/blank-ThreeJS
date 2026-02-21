import * as THREE from 'three';
import { listener } from './AudioListener';

export const camera = Camera();

function Camera() {
  // Initialize camera with default values (overriden in resizer)
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.add(listener);

  // Set initial position and rotation of the camera
  camera.up.set(0, 0, 1);
  camera.position.set(5, -5, 2);
  camera.lookAt(0, 0, 0);

  return camera;
}

export function cameraResizer(
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer
) {
  const onWindowResize = () => {
    const aspect = window.innerWidth / window.innerHeight;

    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  };

  // Ejecutamos una vez al inicio para asegurar coherencia
  onWindowResize();

  window.addEventListener('resize', onWindowResize);
}
