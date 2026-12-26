import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  BookOpen, ChevronLeft, ChevronRight, Clapperboard, Eye, EyeOff, ExternalLink, Maximize2, Minimize2, Play, RotateCcw,
  Timer, Volume2, VolumeX,
} from 'lucide-react';
import { TOURS } from '../data/songs';
import { playHostSong, stopHostSong } from '../lib/audio';
import { INITIAL_STATE, useHostShow, type ShowState } from '../lib/show';
import { GuestStage } from './GuestStage';
import { Logo } from './Logo';
import { StageFrame } from './StageFrame';

type NeutralinoLike = {
  window?: {
    create?: (url: string, options?: Record<string, unknown>) => Promise<unknown>;
  };
};

type DesktopBridge = {
  openGuest?: (sound: boolean) => Promise<unknown>;
  toggleFullscreen?: () => Promise<unknown>;
};

const SCREEN_LABELS: Record<ShowState['screen'], string> = {
  idle: 'Заставка',
  tourIntro: 'Интро тура',
  puzzle: 'Загадка',
  answer: 'Ответ',
};

function tourStyle(accent: string, accent2: string): CSSProperties {
  return { '--tour-accent': accent, '--tour-accent2': accent2 } as CSSProperties;
}

export function HostScreen() {
  const { state, commit } = useHostShow();
  const [soundOn, setSoundOn] = useState(true);
  const [showScript, setShowScript] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const tour = TOURS[state.tourIndex] ?? TOURS[0];
  const song = tour.songs[state.songIndex] ?? tour.songs[0];
  const isIdle = state.screen === 'idle';
  const isIntro = state.screen === 'tourIntro';
  const isPuzzle = state.screen === 'puzzle';
  const isAnswer = state.screen === 'answer';
  const isFirst = state.tourIndex === 0 && state.songIndex === 0;
  const isLastInTour = state.songIndex === tour.songs.length - 1;
  const isLastTour = state.tourIndex === TOURS.length - 1;
  const timerActive = state.timerEndsAt !== null && isPuzzle;

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 5000);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    stopHostSong();
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const selectSong = useCallback((tourIndex: number, songIndex: number) => {
    stopHostSong();
    commit((prev) => ({
      ...prev,
      screen: 'puzzle',
      tourIndex,
      songIndex,
      timerEndsAt: null,
      revealNonce: prev.revealNonce + 1,
    }));
  }, [commit]);

  const openTourIntro = useCallback((tourIndex: number) => {
    stopHostSong();
    commit((prev) => ({
      ...prev,
      screen: 'tourIntro',
      tourIndex,
      songIndex: 0,
      timerEndsAt: null,
      revealNonce: prev.revealNonce + 1,
    }));
  }, [commit]);

  const revealAnswer = useCallback(() => {
    if (isAnswer) return;
    if (soundOn) void playHostSong(song.id);
    commit((prev) => ({
      ...prev,
      screen: 'answer',
      timerEndsAt: null,
      revealNonce: prev.revealNonce + 1,
    }));
  }, [commit, isAnswer, song.id, soundOn]);

  const replayAnswer = useCallback(() => {
    if (soundOn) void playHostSong(song.id);
  }, [song.id, soundOn]);

  const hideAnswer = useCallback(() => {
    stopHostSong();
    commit((prev) => ({
      ...prev,
      screen: 'puzzle',
      timerEndsAt: null,
    }));
  }, [commit]);

  const startTimer = useCallback(() => {
    if (isAnswer || isIdle || isIntro) return;
    commit((prev) => ({ ...prev, timerEndsAt: Date.now() + 60_000 }));
  }, [commit, isAnswer, isIdle, isIntro]);

  const resetTimer = useCallback(() => {
    commit((prev) => ({ ...prev, timerEndsAt: null }));
  }, [commit]);

  const primaryAction = useCallback(() => {
    if (isIdle) {
      selectSong(0, 0);
    } else if (isIntro) {
      selectSong(state.tourIndex, 0);
    } else if (isPuzzle) {
      revealAnswer();
    } else {
      replayAnswer();
    }
  }, [isIdle, isIntro, isPuzzle, replayAnswer, revealAnswer, selectSong, state.tourIndex]);

  const goNext = useCallback(() => {
    if (isIdle) {
      selectSong(0, 0);
      return;
    }
    if (isIntro) {
      selectSong(state.tourIndex, 0);
      return;
    }
    if (!isLastInTour) {
      selectSong(state.tourIndex, state.songIndex + 1);
      return;
    }
    if (!isLastTour) {
      openTourIntro(state.tourIndex + 1);
      return;
    }
    stopHostSong();
    commit((prev) => ({ ...INITIAL_STATE, revealNonce: prev.revealNonce + 1 }));
  }, [commit, isIdle, isIntro, isLastInTour, isLastTour, openTourIntro, selectSong, state.songIndex, state.tourIndex]);

  const goPrev = useCallback(() => {
    if (isIdle) return;
    if (state.songIndex > 0) {
      selectSong(state.tourIndex, state.songIndex - 1);
      return;
    }
    if (state.tourIndex > 0) openTourIntro(state.tourIndex - 1);
  }, [isIdle, openTourIntro, selectSong, state.songIndex, state.tourIndex]);

  const resetShow = useCallback(() => {
    stopHostSong();
    commit((prev) => ({ ...INITIAL_STATE, revealNonce: prev.revealNonce + 1 }));
    showToast('Игра сброшена. Экран гостей показывает заставку.');
  }, [commit, showToast]);

  const toggleSound = () => {
    setSoundOn((prev) => {
      if (prev) stopHostSong();
      return !prev;
    });
  };

  const toggleFullscreen = async () => {
    const desktop = (window as unknown as { rebusDesktop?: DesktopBridge }).rebusDesktop;
    if (desktop?.toggleFullscreen) {
      await desktop.toggleFullscreen();
      return;
    }
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      showToast('Полноэкранный режим недоступен в этом окне.');
    }
  };

  const openGuestWindow = async (sound: boolean) => {
    const desktop = (window as unknown as { rebusDesktop?: DesktopBridge }).rebusDesktop;
    if (desktop?.openGuest) {
      try {
        await desktop.openGuest(sound);
        showToast(sound ? 'Экран гостей открыт в отдельном окне.' : 'Экран гостей открыт без звука.');
      } catch {
        showToast('Не удалось открыть окно гостей.');
      }
      return;
    }

    const n = (window as unknown as { Neutralino?: NeutralinoLike }).Neutralino;
    if (n?.window?.create) {
      try {
        await n.window.create(`/index.html?screen=guest&sound=${sound ? '1' : '0'}`, {
          width: 1280,
          height: 720,
          title: 'Музыкальный ребус — экран гостей',
        });
        showToast(sound ? 'Экран гостей открыт в отдельном окне.' : 'Экран гостей открыт без звука.');
        return;
      } catch {
        /* fall through to the browser window */
      }
    }

    const base = window.location.href.split('#')[0].split('?')[0];
    const url = `${base}?screen=guest&sound=${sound ? '1' : '0'}#/guest`;
    const win = window.open(url, 'music-rebus-guest', 'popup=yes,width=1280,height=720');
    if (!win) {
      showToast('Окно не открылось: разрешите всплывающие окна или нажмите ещё раз.');
      return;
    }
    showToast(sound ? 'Экран гостей открыт в новом окне.' : 'Экран гостей открыт без звука.');
  };

  const primaryLabel = isIdle
    ? 'Начать игру'
    : isIntro
      ? 'К первой загадке'
      : isPuzzle
        ? 'Показать ответ'
        : 'Повторить припев';
  const PrimaryIcon = isIdle || isIntro ? Play : isPuzzle ? Eye : Volume2;
  const nextLabel = isIdle
    ? 'Начать с тура 1'
    : isIntro
      ? 'Начать тур'
      : isLastInTour
        ? isLastTour
          ? 'Завершить игру'
          : 'Следующий тур'
        : 'Следующая загадка';

  return (
    <div className="host-app">
      <div className="motion-bg" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="host-header">
        <div className="host-header-left">
          <a className="host-brand" href="#/" aria-label="На стартовый экран">
            <Logo />
          </a>
          <span className="host-role">Пульт ведущего</span>
        </div>
        <div className="host-header-center">
          <span className={`host-air ${isAnswer ? 'is-answer' : ''}`}>
            <span className="live-dot" />
            {SCREEN_LABELS[state.screen]}
          </span>
          {!isIdle && <span className="host-header-song">Тур {tour.number} · {state.songIndex + 1}/{tour.songs.length}</span>}
        </div>
        <div className="host-header-actions">
          <button type="button" className="host-icon-btn" onClick={toggleSound} title={soundOn ? 'Выключить звук на пульте' : 'Включить звук на пульте'} aria-label={soundOn ? 'Выключить звук на пульте' : 'Включить звук на пульте'}>
            {soundOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>
          <button type="button" className="host-btn host-btn--ghost host-btn--hide-sm" onClick={() => void openGuestWindow(false)} title="Открыть экран гостей без звука — звук останется на пульте">
            <VolumeX size={18} />
            <span>Без звука</span>
          </button>
          <button type="button" className="host-btn host-btn--accent" onClick={() => void openGuestWindow(true)}>
            <ExternalLink size={18} />
            <span>Открыть экран гостей</span>
          </button>
          <button type="button" className="host-icon-btn" onClick={() => void toggleFullscreen()} title={fullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'} aria-label={fullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'}>
            {fullscreen ? <Minimize2 size={19} /> : <Maximize2 size={19} />}
          </button>
        </div>
      </header>

      <div className="host-layout">
        <aside className="host-tours" aria-label="Туры и загадки">
          <div className="host-panel-head">
            <span>Туры и загадки</span>
            <b>{TOURS.length} × 5</b>
          </div>
          <div className="host-tour-list">
            {TOURS.map((t, ti) => {
              const active = ti === state.tourIndex;
              return (
                <section key={t.id} className={`host-tour ${active ? 'is-active' : ''}`} style={tourStyle(t.accent, t.accent2)}>
                  <button type="button" className="host-tour-head" onClick={() => openTourIntro(ti)}>
                    <span className="host-tour-num">{String(t.number).padStart(2, '0')}</span>
                    <span className="host-tour-names">
                      <b>{t.title}</b>
                      <small>{t.subtitle}</small>
                    </span>
                    <span className="host-tour-count">5</span>
                  </button>
                  {active && (
                    <ol className="host-song-list">
                      {t.songs.map((s, si) => {
                        const current = ti === state.tourIndex && si === state.songIndex;
                        return (
                          <li key={s.id}>
                            <button
                              type="button"
                              className={`host-song ${current ? 'is-current' : ''}`}
                              onClick={() => selectSong(ti, si)}
                              aria-current={current ? 'true' : undefined}
                            >
                              <span className="host-song-num">{si + 1}</span>
                              <span className="host-song-text">
                                <b>{s.title}</b>
                                <small>{s.artist}</small>
                              </span>
                              {current && <span className="host-song-live">{isAnswer ? 'ответ' : isIntro ? 'интро' : 'в эфире'}</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </section>
              );
            })}
          </div>
          <button type="button" className="host-reset" onClick={resetShow}>
            <RotateCcw size={16} />
            <span>Сбросить игру</span>
          </button>
        </aside>

        <main className="host-center">
          <section className="host-preview" aria-label="Предпросмотр экрана гостей">
            <div className="host-preview-head">
              <span className="host-preview-title"><span className="live-dot" /> Предпросмотр экрана гостей</span>
              <span className="host-preview-mode">{SCREEN_LABELS[state.screen]}</span>
            </div>
            <div className="host-preview-box">
              <StageFrame>
                <GuestStage state={state} preview />
              </StageFrame>
            </div>
          </section>

          <section className="host-controls" aria-label="Управление показом">
            <div className="host-controls-main">
              <button type="button" className="host-ctrl host-ctrl--icon" onClick={goPrev} disabled={isFirst || isIdle} aria-label="Предыдущая загадка" title="Предыдущая загадка">
                <ChevronLeft size={26} />
              </button>
              <button type="button" className={`host-ctrl host-ctrl--primary ${isAnswer ? 'is-answer' : ''}`} onClick={primaryAction}>
                <PrimaryIcon size={24} />
                <span>{primaryLabel}</span>
              </button>
              <button type="button" className="host-ctrl host-ctrl--next" onClick={goNext}>
                <span>{nextLabel}</span>
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="host-controls-minor">
              <button type="button" className="host-mini-btn" onClick={() => openTourIntro(state.tourIndex)} disabled={isIntro && state.songIndex === 0}>
                <Clapperboard size={17} />
                <span>Интро тура</span>
              </button>
              {isAnswer ? (
                <button type="button" className="host-mini-btn" onClick={hideAnswer}>
                  <EyeOff size={17} />
                  <span>Вернуть загадку</span>
                </button>
              ) : (
                <button type="button" className="host-mini-btn" onClick={timerActive ? resetTimer : startTimer} disabled={!isPuzzle}>
                  <Timer size={17} />
                  <span>{timerActive ? 'Сбросить таймер' : 'Таймер 60 секунд'}</span>
                </button>
              )}
              <button type="button" className={`host-mini-btn ${showScript ? 'is-active' : ''}`} onClick={() => setShowScript((v) => !v)} aria-pressed={showScript}>
                <BookOpen size={17} />
                <span>Сценарий тура</span>
              </button>
            </div>
            {toast && <div className="host-toast" role="status">{toast}</div>}
          </section>
        </main>

        <aside className="host-cheat" aria-label="Шпаргалка ведущего">
          <div className="cheat-head" style={tourStyle(tour.accent, tour.accent2)}>
            <div className="cheat-kicker">Шпаргалка ведущего</div>
            <div className="cheat-tour-line">
              <span className="cheat-tour-dot" />
              Тур {tour.number} · {tour.title} · загадка {state.songIndex + 1} из {tour.songs.length}
            </div>
            <h2 className="cheat-answer">{song.title}</h2>
            <div className="cheat-artist">
              <span>{song.artist}</span>
              <b>{song.year}</b>
            </div>
          </div>

          <div className="cheat-blocks">
            <div className="cheat-block">
              <span className="cheat-label">Коротко о песне</span>
              <p>{song.context}</p>
            </div>
            <div className="cheat-block cheat-block--rebus">
              <span className="cheat-label">Разбор ребуса</span>
              <p>{song.derivation}</p>
            </div>
            <div className="cheat-block cheat-block--hint">
              <span className="cheat-label">Если зал застрял</span>
              <p>{song.hook}</p>
            </div>
            <div className="cheat-block cheat-block--script">
              <span className="cheat-label">Реплика ведущего</span>
              <p>«{song.hostScript}»</p>
            </div>
            {showScript && (
              <div className="cheat-scenario">
                <span className="cheat-label">Сценарий тура · {tour.title}</span>
                <p className="cheat-scenario-text">«{tour.intro}»</p>
                <ol className="cheat-rules">
                  {tour.rules.map((rule, i) => <li key={i}>{rule}</li>)}
                </ol>
                <p className="cheat-scenario-text cheat-scenario-text--outro">«{tour.outro}»</p>
              </div>
            )}
          </div>

          <div className="cheat-audio">
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{soundOn ? 'Звук на пульте включён' : 'Звук на пульте выключен'} · {isAnswer ? 'играет припев' : 'припев ждёт ответа'}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
