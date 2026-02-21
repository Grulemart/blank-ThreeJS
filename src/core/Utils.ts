import * as THREE from 'three';

/**
 * Awaits the number of milliseconds specified in an async function
 */
export async function waitMilliSeconds(milliseconds: number) {
  await new Promise<void>((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Bounds a value between a minimum and maximum.
 */
export const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

/**
 * Linear interpolation between two numbers.
 */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Returns a random number between min and max.
 */
export const randomRange = (min: number, max: number) =>
  Math.random() * (max - min) + min;

/**
 * Properly disposes of a Three.js object and its hierarchy to prevent memory leaks.
 */
export function disposeObject(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }
  });
}

/**
 * Recursively set opacity on a Three.js object.
 */
export function setOpacity(obj: THREE.Object3D, opacity: number) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => {
          m.transparent = true;
          m.opacity = opacity;
        });
      } else {
        child.material.transparent = true;
        child.material.opacity = opacity;
      }
    }
  });
}
