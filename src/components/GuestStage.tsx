import type { CSSProperties } from 'react';
import {
  CassetteTape, Disc3, MicVocal, Radio, Sparkles, Star, TrendingUp, Martini, Timer, Volume2,
} from 'lucide-react';
import { TOURS, type Song, type Tour } from '../data/songs';
import type { ShowState } from '../lib/show';
import { useNow } from '../lib/show';
import { Logo } from './Logo';
import { TileCard } from './TileCard';

const TOUR_ICONS = [Radio, CassetteTape, Martini, TrendingUp];

function tourVars(tour: Tour): CSSProperties {
  return {
    '--t-accent': tour.accent,
    '--t-accent2': tour.accent2,
    '--t-accent3': tour.accent3,
    '--t-ink': tour.ink,
  } as CSSProperties;
}

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function TopBar({
  tour,
  right,
  tone = 'dark',
}: {
  tour?: Tour;
  right?: React.ReactNode;
  tone?: 'dark' | 'light';
}) {
  return (
    <div className={`stage-topbar stage-topbar--${tone}`}>
      <Logo />
      {tour ? (
        <div className="stage-tour-pill">
          <span className="stage-tour-pill-num">{String(tour.number).padStart(2, '0')}</span>
          <span className="stage-tour-pill-text">{tour.title}</span>
        </div>
      ) : (
        <div className="stage-topbar-center">Шоу-игра · 4 тура · 20 песен</div>
      )}
      <div className="stage-topbar-right">{right}</div>
    </div>
  );
}

function TimerChip({ endsAt }: { endsAt: number | null }) {
  const now = useNow(endsAt !== null);
  if (endsAt === null) return null;
  const remaining = Math.ceil((endsAt - now) / 1000);
  const over = remaining <= 0;
  return (
    <div className={`stage-timer ${over ? 'is-over' : ''}`} aria-live="polite">
      <Timer size={26} strokeWidth={2.6} />
      <span>{over ? 'Время!' : formatTime(remaining)}</span>
    </div>
  );
}

function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="progress-dots" role="img" aria-label={`Загадка ${current + 1} из ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={`progress-dot ${i === current ? 'is-current' : ''} ${i < current ? 'is-done' : ''}`} />
      ))}
    </div>
  );
}

function IdleStage() {
  return (
    <div className="stage-scene stage-idle">
      <div className="stage-noise" />
      <div className="idle-orb idle-orb--one" />
      <div className="idle-orb idle-orb--two" />
      <div className="idle-orb idle-orb--three" />
      <div className="stage-topbar stage-topbar--plain">
        <Logo />
        <div className="idle-status"><span className="live-dot" /> Экран гостей · ожидание</div>
      </div>

      <div className="idle-grid">
        <div className="idle-copy">
          <div className="stage-kicker"><Sparkles size={24} /> Музыкальная шоу-игра</div>
          <h1 className="idle-title">
            <span>Музыкальный</span>
            <em>ребус</em>
          </h1>
          <p className="idle-lead">Четыре картинки. Одна песня. Ноль шансов устоять.</p>
          <div className="idle-stats">
            <span><b>4</b> тура</span>
            <span><b>20</b> хитов</span>
            <span><b>80</b> карточек</span>
          </div>
        </div>

        <div className="idle-visual" aria-hidden="true">
          <div className="idle-ring idle-ring--a" />
          <div className="idle-ring idle-ring--b" />
          <div className="idle-vinyl">
            <div className="vinyl-disc">
              <div className="vinyl-label">
                <span>ХИТ</span>
                <b>РЕБУС</b>
                <i>vol. 1</i>
              </div>
            </div>
            <div className="vinyl-shine" />
          </div>
          <div className="idle-note idle-note--a">♪</div>
          <div className="idle-note idle-note--b">♫</div>
          <div className="idle-note idle-note--c">♪</div>
        </div>
      </div>

      <div className="idle-tours">
        {TOURS.map((tour, i) => {
          const Icon = TOUR_ICONS[i];
          return (
            <div key={tour.id} className={`idle-tour idle-tour--${i + 1}`} style={{ '--tour-accent': tour.accent, '--tour-accent2': tour.accent2 } as CSSProperties}>
              <div className="idle-tour-head">
                <span className="idle-tour-num">{String(tour.number).padStart(2, '0')}</span>
                <Icon size={34} strokeWidth={2.4} />
              </div>
              <div className="idle-tour-title">{tour.title}</div>
              <div className="idle-tour-sub">{tour.subtitle}</div>
            </div>
          );
        })}
      </div>

      <div className="idle-bottom">
        <span>Ведущий скоро начнёт игру</span>
        <span className="idle-bottom-sep">•</span>
        <span>Приготовьте аплодисменты</span>
      </div>
    </div>
  );
}

function TourIntroStage({ tour }: { tour: Tour }) {
  return (
    <div className="stage-scene stage-tour-intro" style={tourVars(tour)}>
      <div className="stage-noise" />
      <div className="stage-beam stage-beam--a" />
      <div className="stage-beam stage-beam--b" />
      <TopBar tour={tour} right={<div className="stage-chip">Тур {tour.number} из {TOURS.length}</div>} />

      <div className="tour-intro-grid">
        <div className="tour-intro-copy">
          <div className="stage-kicker stage-kicker--accent"><Star size={24} /> {tour.subtitle}</div>
          <h1 className="tour-intro-title">{tour.title}</h1>
          <p className="tour-intro-desc">{tour.description}</p>
          <div className="tour-intro-rules">
            <span><b>5</b> песен</span>
            <span><b>4</b> картинки</span>
            <span><b>60</b> секунд</span>
          </div>
        </div>

        <div className="tour-intro-visual" aria-hidden="true">
          <div className="tour-big-num">{String(tour.number).padStart(2, '0')}</div>
          <div className="tour-disc">
            <div className="tour-disc-inner">
              <span>ТУР</span>
              <b>{tour.number}</b>
              <i>{tour.title}</i>
            </div>
          </div>
          <div className="tour-intro-sticker">Слушаем · думаем · угадываем</div>
        </div>
      </div>

      <div className="tour-intro-bottom">
        <span>Загадка 1 из 5</span>
        <ProgressDots total={5} current={0} />
        <span>Включаем музыку</span>
      </div>
    </div>
  );
}

function PuzzleStage({ tour, song, songIndex, timerEndsAt }: { tour: Tour; song: Song; songIndex: number; timerEndsAt: number | null }) {
  const total = tour.songs.length;
  return (
    <div className="stage-scene stage-puzzle" style={tourVars(tour)}>
      <div className="stage-noise" />
      <div className="stage-beam stage-beam--a" />
      <div className="stage-beam stage-beam--b" />
      <div className="puzzle-watermark">{String(tour.number).padStart(2, '0')}</div>
      <TopBar
        tour={tour}
        right={
          <>
            <div className="stage-chip">Загадка {songIndex + 1} / {total}</div>
            <TimerChip endsAt={timerEndsAt} />
          </>
        }
      />

      <div className="puzzle-head">
        <div className="stage-kicker stage-kicker--accent"><MicVocal size={24} /> Что за песня?</div>
        <h1 className="puzzle-title">Соберите название из четырёх картинок</h1>
      </div>

      <div className="puzzle-tiles" key={`${tour.id}-${song.id}`}>
        {song.tiles.map((tile, i) => (
          <TileCard key={i} tile={tile} index={i} delay={i * 110} />
        ))}
      </div>

      <div className="puzzle-bottom">
        <ProgressDots total={total} current={songIndex} />
        <div className="puzzle-hint">Читайте слева направо · знаки «+», «−» и «×» меняют слово</div>
        <div className="puzzle-sound"><Volume2 size={22} /> Припев прозвучит после ответа</div>
      </div>
    </div>
  );
}

function AnswerStage({ tour, song, songIndex }: { tour: Tour; song: Song; songIndex: number }) {
  const titleLength = song.title.length;
  const titleClass = titleLength > 22 ? 'is-xlong' : titleLength > 11 ? 'is-long' : '';
  return (
    <div className="stage-scene stage-answer" style={tourVars(tour)}>
      <div className="stage-noise" />
      <div className="stage-beam stage-beam--a" />
      <div className="stage-beam stage-beam--b" />
      <div className="answer-watermark">ОТВЕТ</div>
      <TopBar
        tour={tour}
        right={
          <>
            <div className="stage-chip">Загадка {songIndex + 1} / {tour.songs.length}</div>
            <div className="stage-chip stage-chip--answer">Ответ</div>
          </>
        }
      />

      <div className="answer-grid">
        <div className="answer-copy">
          <div className="answer-kicker"><span className="live-dot" /> Правильный ответ</div>
          <h1 className={`answer-title ${titleClass}`}>{song.title}</h1>
          <div className="answer-artist">
            <span className="answer-artist-icon"><MicVocal size={30} strokeWidth={2.5} /></span>
            <span className="answer-artist-name">{song.artist}</span>
            <span className="answer-year">{song.year}</span>
          </div>
          <p className="answer-context">{song.context}</p>
          <div className="answer-derivation">
            <div className="answer-derivation-label">Как читать ребус</div>
            <p>{song.derivation}</p>
          </div>
        </div>

        <div className="answer-art" aria-hidden="true">
          <div className="answer-vinyl">
            <div className="vinyl-disc vinyl-disc--answer">
              <div className="vinyl-label vinyl-label--answer">
                <Disc3 size={46} strokeWidth={2.2} />
                <span>СЛУШАЕМ</span>
                <b>ОРИГИНАЛ</b>
              </div>
            </div>
          </div>
          <div className="answer-sleeve">
            <div className="answer-tiles" key={`${tour.id}-${song.id}-tiles`}>
              {song.tiles.map((tile, i) => (
                <TileCard key={i} tile={tile} index={i} delay={i * 90} size="small" />
              ))}
            </div>
            <div className="answer-sleeve-row">
              <span className="answer-eq"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>
              <span className="answer-sleeve-caption">Хит · {tour.title}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="answer-bottom">
        <ProgressDots total={tour.songs.length} current={songIndex} />
        <span className="answer-bottom-note">Звучит оригинальный фрагмент песни</span>
      </div>
    </div>
  );
}

export function GuestStage({ state, preview = false }: { state: ShowState; preview?: boolean }) {
  const tour = TOURS[state.tourIndex] ?? TOURS[0];
  const song = tour.songs[state.songIndex] ?? tour.songs[0];
  return (
    <div className={`guest-stage ${preview ? 'guest-stage--preview' : ''}`} data-screen={state.screen}>
      <div className="stage-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="stage-sweep" aria-hidden="true" />
      {state.screen === 'idle' && <IdleStage />}
      {state.screen === 'tourIntro' && <TourIntroStage tour={tour} />}
      {state.screen === 'puzzle' && (
        <PuzzleStage key={`${tour.id}-${song.id}`} tour={tour} song={song} songIndex={state.songIndex} timerEndsAt={state.timerEndsAt} />
      )}
      {state.screen === 'answer' && (
        <AnswerStage key={`${tour.id}-${song.id}`} tour={tour} song={song} songIndex={state.songIndex} />
      )}
    </div>
  );
}
