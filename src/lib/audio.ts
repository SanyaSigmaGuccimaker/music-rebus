import { audioUrl } from '../data/songs';

let hostAudio: HTMLAudioElement | null = null;

function makeAudio(songId: string): HTMLAudioElement {
  const audio = new Audio(new URL(audioUrl(songId), document.baseURI).href);
  audio.preload = 'auto';
  audio.volume = 0.92;
  return audio;
}

export function playHostSong(songId: string): Promise<void> {
  stopHostSong();
  hostAudio = makeAudio(songId);
  return hostAudio.play().catch(() => undefined);
}

export function stopHostSong() {
  if (hostAudio) {
    hostAudio.pause();
    hostAudio.removeAttribute('src');
    hostAudio.load();
    hostAudio = null;
  }
}

export function preloadSong(songId: string) {
  try {
    const audio = makeAudio(songId);
    audio.preload = 'auto';
    audio.load();
  } catch {
    /* preload is best-effort */
  }
}
