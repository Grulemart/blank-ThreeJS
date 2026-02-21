import * as THREE from 'three';

export const listener = new THREE.AudioListener();
let isMuted = false;

const audioLoader = new THREE.AudioLoader();

export interface AudioOptions {
  volume?: number;
  detune?: number;
  loop?: boolean;
  onComplete?: () => void;
}

export function toggleMute(): boolean {
  isMuted = !isMuted;
  listener.setMasterVolume(isMuted ? 0 : 1);
  return isMuted;
}

export function loadAudio(path: string, options: AudioOptions = {}) {
  const { volume = 0.5, detune = 0, loop = false, onComplete } = options;

  audioLoader.load(path, (buffer) => {
    const sound = new THREE.Audio(listener);
    sound.setBuffer(buffer);
    sound.setVolume(volume);
    sound.setLoop(loop);
    if (sound.setDetune) {
      sound.setDetune(detune);
    }
    if (onComplete) sound.onEnded = onComplete;
    sound.play();
  });
}

export async function loadAudioSync(
  path: string,
  options: AudioOptions = {}
): Promise<void> {
  const { onComplete } = options;

  return new Promise((resolve) => {
    const onCompleteSync = () => {
      if (onComplete) onComplete();
      resolve();
    };

    loadAudio(path, { ...options, onComplete: onCompleteSync });
  });
}
