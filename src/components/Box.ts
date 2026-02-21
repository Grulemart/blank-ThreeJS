import * as THREE from 'three';
import type { GameObject } from '../core/ObjectRegistry';

/**
 * Example of creation of a 3D object
 */
export function createBox(): GameObject {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.set(0, 0, 0.5);

  return {
    object: mesh,
    update(delta: number) {
      mesh.rotation.x += delta * 1.0;
      mesh.rotation.y += delta * 0.5;
    },
  };
}
