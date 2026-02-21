import * as THREE from 'three';
import { scene } from '../scene/World';
import { disposeObject } from '../core/Utils';

/**
 * Interface for all game entities.
 * We use composition: an entity has a Three.js object and an update function.
 */
export interface GameObject {
  object: THREE.Object3D;
  update?: (delta: number) => void;
  dispose?: () => void;
}

const gameObjects: Set<GameObject> = new Set();
const clock = new THREE.Clock();

/**
 * Registry to manage life cycles without classes.
 */
export const ObjectRegistry = {
  add(entity: GameObject) {
    scene.add(entity.object);
    gameObjects.add(entity);
    return entity;
  },

  remove(entity: GameObject) {
    scene.remove(entity.object);
    gameObjects.delete(entity);
    if (entity.dispose) {
      entity.dispose();
    } else {
      disposeObject(entity.object);
    }
  },

  updateAll() {
    const delta = clock.getDelta();
    gameObjects.forEach((entity) => {
      if (entity.update) entity.update(delta);
    });
  },
};
