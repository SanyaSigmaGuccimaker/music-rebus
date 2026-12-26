import { useCallback, useEffect, useRef, useState } from 'react';
import { TOURS } from '../data/songs';

export type ScreenMode = 'idle' | 'tourIntro' | 'puzzle' | 'answer';

export interface ShowState {
  screen: ScreenMode;
  tourIndex: number;
  songIndex: number;
  timerEndsAt: number | null;
  revealNonce: number;
  updatedAt: number;
}

export const INITIAL_STATE: ShowState = {
  screen: 'idle',
  tourIndex: 0,
  songIndex: 0,
  timerEndsAt: null,
  revealNonce: 0,
  updatedAt: 0,
};

export const STORAGE_KEY = 'music-rebus.show.v1';
const CHANNEL_NAME = 'music-rebus.sync.v1';

const SCREENS: ScreenMode[] = ['idle', 'tourIntro', 'puzzle', 'answer'];

export function normalizeState(raw: unknown): ShowState {
  if (!raw || typeof raw !== 'object') return INITIAL_STATE;
  const r = raw as Partial<ShowState>;
  const screen = SCREENS.includes(r.screen as ScreenMode) ? (r.screen as ScreenMode) : 'idle';
  const tourIndex = Number.isInteger(r.tourIndex) ? Math.min(Math.max(Number(r.tourIndex), 0), TOURS.length - 1) : 0;
  const songCount = TOURS[tourIndex].songs.length;
  const songIndex = Number.isInteger(r.songIndex) ? Math.min(Math.max(Number(r.songIndex), 0), songCount - 1) : 0;
  return {
    screen,
    tourIndex,
    songIndex,
    timerEndsAt: typeof r.timerEndsAt === 'number' && r.timerEndsAt > 0 ? r.timerEndsAt : null,
    revealNonce: Number.isInteger(r.revealNonce) ? Number(r.revealNonce) : 0,
    updatedAt: typeof r.updatedAt === 'number' ? r.updatedAt : 0,
  };
}

function readStored(): ShowState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : INITIAL_STATE;
  } catch {
    return INITIAL_STATE;
  }
}

export function useHostShow() {
  const [state, setState] = useState<ShowState>(() => readStored());
  const channelRef = useRef<BroadcastChannel | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = ch;
    ch.onmessage = (event) => {
      if (event.data?.type === 'hello') {
        ch.postMessage({ type: 'state', state: stateRef.current });
      }
    };
    ch.postMessage({ type: 'state', state: stateRef.current });
    return () => {
      ch.close();
      channelRef.current = null;
    };
  }, []);

  const commit = useCallback((updater: (prev: ShowState) => ShowState) => {
    setState((prev) => {
      const next = normalizeState({ ...updater(prev), updatedAt: Date.now() });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* localStorage may be unavailable in private mode */
      }
      channelRef.current?.postMessage({ type: 'state', state: next });
      return next;
    });
  }, []);

  return { state, commit };
}

export function useGuestShow() {
  const [state, setState] = useState<ShowState>(() => readStored());

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        setState(normalizeState(JSON.parse(event.newValue)));
      } catch {
        /* ignore malformed payloads */
      }
    };
    window.addEventListener('storage', onStorage);

    let ch: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      ch = new BroadcastChannel(CHANNEL_NAME);
      ch.onmessage = (event) => {
        if (event.data?.type === 'state') setState(normalizeState(event.data.state));
      };
      ch.postMessage({ type: 'hello' });
    }
    return () => {
      window.removeEventListener('storage', onStorage);
      ch?.close();
    };
  }, []);

  return state;
}

export function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [active]);
  return now;
}
