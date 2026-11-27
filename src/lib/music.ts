import { wedding } from '../data/wedding';

/**
 * One player shared by the envelope opener and the on-page music control.
 * `playMusic()` is called inside the envelope's click handler so playback
 * starts from a real user gesture (required by mobile autoplay policies).
 */

const TARGET_VOLUME = 0.42;
const listeners = new Set<() => void>();

let audio: HTMLAudioElement | null = null;
let playing = false;
let wanted = false;
let fadeToken = 0;

const emit = () => listeners.forEach((listener) => listener());

let bound = false;

function bind(element: HTMLAudioElement) {
  if (bound) return;
  bound = true;
  element.addEventListener('play', () => {
    playing = true;
    emit();
  });
  element.addEventListener('pause', () => {
    playing = false;
    emit();
  });
}

/** Called by App so the single player is in the DOM from first paint. */
export function registerAudio(element: HTMLAudioElement) {
  if (audio === element) return;
  audio = element;
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;
  bind(element);
}

function player(): HTMLAudioElement | null {
  if (!wedding.audio.src) return null;
  if (!audio) {
    audio = new Audio(wedding.audio.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    bind(audio);
  }
  return audio;
}

function fade(to: number, duration: number, done?: () => void) {
  if (!audio) return;
  const token = ++fadeToken;
  const from = audio.volume;
  const started = performance.now();

  const step = (now: number) => {
    if (token !== fadeToken || !audio) return;
    const progress = Math.min(1, (now - started) / duration);
    const eased = progress * progress * (3 - 2 * progress);
    audio.volume = from + (to - from) * eased;
    if (progress < 1) requestAnimationFrame(step);
    else done?.();
  };
  requestAnimationFrame(step);
}

export function playMusic() {
  const element = player();
  if (!element || playing) return;

  wanted = true;
  element.volume = 0;
  void element.play()
    .then(() => {
      if (wanted) fade(TARGET_VOLUME, 1600);
    })
    .catch(() => {
      playing = false;
      emit();
    });
}

export function stopMusic() {
  const element = audio;
  if (!element || !playing) return;

  // Reflect the user's intent immediately, then ease the sound out.
  wanted = false;
  playing = false;
  emit();
  const token = ++fadeToken;
  const from = element.volume;
  const started = performance.now();
  const step = (now: number) => {
    if (token !== fadeToken) return;
    const progress = Math.min(1, (now - started) / 550);
    element.volume = from * (1 - progress * progress * (3 - 2 * progress));
    if (progress < 1) requestAnimationFrame(step);
    else {
      element.pause();
      element.currentTime = 0;
    }
  };
  requestAnimationFrame(step);
}

export function toggleMusic() {
  if (playing) stopMusic();
  else playMusic();
}

export function subscribeMusic(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getPlaying() {
  return playing;
}
