/* eslint-disable @typescript-eslint/no-explicit-any */
import { Howl } from "howler";

export type SoundType =
  | "stadium-ambience"
  | "crowd-cheer"
  | "ui-click"
  | "whoosh"
  | "bass-drop"
  | "soft-tick";

const soundPaths: Record<SoundType, string> = {
  "stadium-ambience": "/sounds/stadium-ambience.mp3",
  "crowd-cheer": "/sounds/crowd-cheer.mp3",
  "ui-click": "/sounds/ui-click.mp3",
  whoosh: "/sounds/whoosh.mp3",
  "bass-drop": "/sounds/bass-drop.mp3",
  "soft-tick": "/sounds/soft-tick.mp3",
};

const sounds: Partial<Record<SoundType, Howl>> = {};

let isMuted = false;
let volume = 0.5;

function getOrCreateSound(type: SoundType, options?: Record<string, any>): Howl {
  if (!sounds[type]) {
    sounds[type] = new Howl({
      src: [soundPaths[type]],
      volume,
      ...options,
    });
  }
  return sounds[type]!;
}

export function playSound(type: SoundType, options?: Record<string, any>) {
  if (isMuted) return;
  const sound = getOrCreateSound(type, options);
  sound.play();
}

export function stopSound(type: SoundType) {
  const sound = sounds[type];
  if (sound) {
    sound.stop();
  }
}

export function setVolume(v: number) {
  volume = Math.max(0, Math.min(1, v));
  Object.values(sounds).forEach((sound) => {
    if (sound) sound.volume(volume);
  });
}

export function toggleMute(): boolean {
  isMuted = !isMuted;
  if (isMuted) {
    Object.values(sounds).forEach((sound) => {
      if (sound) sound.pause();
    });
  }
  return isMuted;
}

export function getIsMuted(): boolean {
  return isMuted;
}

export function preloadSounds() {
  getOrCreateSound("ui-click");
  getOrCreateSound("whoosh");
  getOrCreateSound("soft-tick");
}
