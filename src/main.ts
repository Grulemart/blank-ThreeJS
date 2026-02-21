import './style.css';
import { initWorld } from './scene/World';

async function main() {
  const world = initWorld(); // Factory initialization
  await world.start(); // Start the loop
}

main();
