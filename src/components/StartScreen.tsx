import { ArrowRight, Clapperboard, Disc3, MonitorPlay, Play, Radio, Sparkles, Star, Tv } from 'lucide-react';
import { TOURS, TOTAL_SONGS } from '../data/songs';
import { Logo } from './Logo';
import { TileCard } from './TileCard';

const HERO_TILES = [
  { tile: { img: 'stock/bee-flower.jpg', label: 'пчела', op: '+', tone: 'amber' as const }, cls: 'c1', delay: 0 },
  { tile: { img: 'stock/red-roses.jpg', label: 'розы', op: '=', tone: 'coral' as const }, cls: 'c2', delay: 120 },
  { tile: { img: 'stock/cassette-tape.jpg', label: 'кассета', tone: 'violet' as const }, cls: 'c3', delay: 240 },
  { tile: { img: 'stock/rave-party.jpg', label: 'рейв', op: '+', tone: 'mint' as const }, cls: 'c4', delay: 360 },
];

const MARQUEE_ITEMS = ['4 тура', '20 хитов', '80 карточек', 'Европа Плюс', 'Хиты 90-х', 'Ресторан и кабаре', 'TikTok-вирус'];

export function StartScreen() {
  return (
    <div className="start-screen">
      <div className="start-intro" aria-hidden="true">
        <div className="start-intro-curtain start-intro-curtain--l" />
        <div className="start-intro-curtain start-intro-curtain--r" />
        <div className="start-intro-core">
          <div className="start-intro-vinyl">
            <div className="start-intro-disc" />
            <div className="start-intro-label">РЕБУС</div>
            <div className="start-intro-shine" />
          </div>
          <div className="start-intro-word">
            <span>Музыкальный</span>
            <b>РЕБУС</b>
          </div>
          <div className="start-intro-bars">
            {Array.from({ length: 9 }).map((_, i) => <i key={i} style={{ animationDelay: `${i * 0.09}s` }} />)}
          </div>
        </div>
        <div className="start-intro-flash" />
      </div>

      <div className="start-aurora start-aurora--a" />
      <div className="start-aurora start-aurora--b" />
      <div className="start-aurora start-aurora--c" />
      <div className="start-beam start-beam--a" />
      <div className="start-beam start-beam--b" />
      <div className="start-grain" />
      <div className="start-lines" aria-hidden="true" />

      <header className="start-header">
        <Logo />
        <div className="start-header-note">
          <Sparkles size={16} />
          Шоу-игра для большой компании
        </div>
      </header>

      <main className="start-hero">
        <section className="start-copy">
          <div className="start-eyebrow">
            <span className="live-dot" />
            <span>4 тура · {TOTAL_SONGS} хитов · 80 карточек</span>
          </div>

          <h1 className="start-title" aria-label="Музыкальный ребус">
            <span className="start-title-top">Музыкальный</span>
            <span className="start-title-main">
              <span>Р</span><span>Е</span><span>Б</span><span>У</span><span>С</span>
            </span>
          </h1>

          <p className="start-lead">
            Четыре картинки. Одна песня.<br />
            <em>Ноль шансов устоять.</em>
          </p>
          <p className="start-sub">
            Угадайте хит по ребусу, откройте оригинальный припев и проверьте, кто в зале настоящий меломан.
            Европа Плюс, девяностые, кабаре и TikTok — всё в одной игре.
          </p>

          <div className="start-actions">
            <a href="#/host" className="btn btn--primary btn--xl">
              <Clapperboard size={24} />
              <span>Я ведущий</span>
              <ArrowRight size={22} />
            </a>
            <a href="#/guest" className="btn btn--ghost btn--xl">
              <Tv size={24} />
              <span>Экран для гостей</span>
            </a>
          </div>

          <div className="start-meta">
            <span><MonitorPlay size={18} /> Два экрана синхронизируются</span>
            <span><Disc3 size={18} /> Оригинальные припевы</span>
            <span><Play size={18} /> Готово к запуску</span>
          </div>
        </section>

        <section className="start-visual" aria-hidden="true">
          <div className="start-glow" />
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-vinyl">
            <div className="vinyl-disc vinyl-disc--hero">
              <div className="vinyl-label vinyl-label--hero">
                <span className="vinyl-label-kicker">ШОУ-ИГРА</span>
                <b>РЕБУС</b>
                <span className="vinyl-label-bottom">4 тура · 20 песен</span>
                <span className="vinyl-label-stars"><Star size={11} fill="currentColor" /><Star size={11} fill="currentColor" /><Star size={11} fill="currentColor" /></span>
              </div>
            </div>
            <div className="vinyl-shine" />
            <div className="hero-tonearm">
              <div className="hero-tonearm-pivot" />
              <div className="hero-tonearm-arm" />
              <div className="hero-tonearm-head" />
            </div>
          </div>

          {HERO_TILES.map(({ tile, cls, delay }) => (
            <div key={cls} className={`hero-card hero-card--${cls}`} style={{ animationDelay: `${delay}ms` }}>
              <TileCard tile={tile} index={Number(cls.slice(1)) - 1} />
            </div>
          ))}

          <div className="hero-sticker hero-sticker--one">
            <span>4 картинки</span>
            <b>=</b>
            <span>1 песня</span>
          </div>
          <div className="hero-sticker hero-sticker--two">
            <Radio size={18} />
            <span>Хит за хитом</span>
          </div>

          <div className="hero-eq">
            {Array.from({ length: 22 }).map((_, i) => (
              <i key={i} style={{ animationDelay: `${(i % 7) * 0.11}s`, height: `${18 + ((i * 13) % 38)}px` }} />
            ))}
          </div>
        </section>
      </main>

      <section className="start-tours" aria-label="Туры игры">
        {TOURS.map((tour) => (
          <a key={tour.id} href="#/host" className="start-tour" style={{ ['--tour-accent' as string]: tour.accent, ['--tour-accent2' as string]: tour.accent2 }}>
            <span className="start-tour-num">{String(tour.number).padStart(2, '0')}</span>
            <span className="start-tour-body">
              <b>{tour.title}</b>
              <small>{tour.subtitle}</small>
            </span>
            <span className="start-tour-arrow"><ArrowRight size={18} /></span>
          </a>
        ))}
      </section>

      <div className="start-marquee" aria-hidden="true">
        <div className="start-marquee-track">
          {[0, 1].map((k) => (
            <div className="start-marquee-group" key={k}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={item}><Star size={13} fill="currentColor" />{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="start-footer">
        <span>© Музыкальный ребус</span>
        <span>Ведущему — пульт, гостям — большой экран</span>
      </footer>
    </div>
  );
}
