import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { TOURS, audioUrl } from '../data/songs';
import { useGuestShow } from '../lib/show';
import { GuestStage } from './GuestStage';
import { StageFrame } from './StageFrame';

function initialMuted(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('sound') === '0' || params.get('mute') === '1';
}

export function GuestScreen() {
  const state = useGuestShow();
  const [muted, setMuted] = useState(initialMuted);
  const [blocked, setBlocked] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingKey = useRef('');

  const tour = TOURS[state.tourIndex] ?? TOURS[0];
  const song = tour.songs[state.songIndex] ?? tour.songs[0];
  const answerKey = state.screen === 'answer' ? `${tour.id}-${song.id}-${state.revealNonce}` : '';

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    }
    playingKey.current = '';
  }, []);

  const playCurrent = useCallback(async () => {
    const currentTour = TOURS[state.tourIndex] ?? TOURS[0];
    const currentSong = currentTour.songs[state.songIndex] ?? currentTour.songs[0];
    stopAudio();
    const audio = new Audio(new URL(audioUrl(currentSong.id), document.baseURI).href);
    audio.volume = 0.94;
    audioRef.current = audio;
    playingKey.current = answerKey;
    try {
      await audio.play();
      setBlocked(false);
    } catch {
      setBlocked(true);
    }
  }, [answerKey, state.songIndex, state.tourIndex, stopAudio]);

  useEffect(() => {
    if (!answerKey || muted) {
      stopAudio();
      return;
    }
    if (playingKey.current === answerKey) return;
    void playCurrent();
  }, [answerKey, muted, playCurrent, stopAudio]);

  useEffect(() => () => stopAudio(), [stopAudio]);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const enableSound = async () => {
    setMuted(false);
    setBlocked(false);
    if (state.screen === 'answer') {
      await playCurrent();
    }
  };

  const toggleSound = async () => {
    if (muted) {
      await enableSound();
    } else {
      setMuted(true);
      stopAudio();
      setBlocked(false);
    }
  };

  const toggleFullscreen = async () => {
    const desktop = (window as unknown as { rebusDesktop?: { toggleFullscreen?: () => Promise<unknown> } }).rebusDesktop;
    if (desktop?.toggleFullscreen) {
      await desktop.toggleFullscreen();
      return;
    }
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      /* fullscreen may be unavailable in the embedded window */
    }
  };

  return (
    <div className="guest-screen">
      <StageFrame>
        <GuestStage state={state} />
      </StageFrame>

      <div className="guest-controls">
        <button type="button" className="guest-control" onClick={toggleSound} aria-label={muted ? 'Включить звук' : 'Выключить звук'} title={muted ? 'Включить звук' : 'Выключить звук'}>
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <button type="button" className="guest-control" onClick={toggleFullscreen} aria-label={fullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'} title={fullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'}>
          {fullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
      </div>

      {blocked && state.screen === 'answer' && !muted && (
        <button type="button" className="guest-sound-prompt" onClick={() => void enableSound()}>
          <Volume2 size={22} />
          <span>Нажмите, чтобы включить звук ответа</span>
        </button>
      )}
      {muted && state.screen === 'answer' && (
        <button type="button" className="guest-sound-prompt guest-sound-prompt--muted" onClick={() => void enableSound()}>
          <VolumeX size={20} />
          <span>Звук выключен · включить</span>
        </button>
      )}
    </div>
  );
}
