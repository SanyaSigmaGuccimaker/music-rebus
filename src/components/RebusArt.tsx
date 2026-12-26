import type { ReactNode } from 'react';
import type { TileArt } from '../data/songs';

const C = {
  ink: '#181420',
  coral: '#ff6a4d',
  amber: '#ffc857',
  mint: '#58e0b5',
  sky: '#62b6ff',
  violet: '#9b7bff',
  rose: '#ff7ea8',
  lime: '#c9f25c',
  cream: '#fff8ea',
  paper: '#ffe8c2',
  white: '#ffffff',
  brown: '#9a5a2e',
  green: '#2f9e6b',
  red: '#e5484d',
  grey: '#c8c4d8',
};

const S = {
  stroke: C.ink,
  strokeWidth: 7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const T = {
  fontFamily: 'Unbounded, Onest, sans-serif',
  fontWeight: 900,
  fill: C.ink,
};

function Star({ x, y, r = 9, fill = C.amber }: { x: number; y: number; r?: number; fill?: string }) {
  return (
    <path
      d={`M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z`}
      fill={fill}
      stroke={C.ink}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  );
}

const ART: Record<TileArt, ReactNode> = {
  bee: (
    <>
      <ellipse cx="103" cy="70" rx="34" ry="22" fill={C.white} opacity="0.9" transform="rotate(-28 103 70)" {...S} />
      <ellipse cx="144" cy="68" rx="34" ry="22" fill={C.white} opacity="0.9" transform="rotate(24 144 68)" {...S} />
      <path d="M82 128 L56 142 L80 142 Z" fill={C.ink} {...S} />
      <ellipse cx="126" cy="112" rx="56" ry="38" fill={C.amber} {...S} />
      <path d="M100 77 Q112 112 100 147" fill="none" stroke={C.ink} strokeWidth="13" strokeLinecap="round" />
      <path d="M134 76 Q146 112 134 148" fill="none" stroke={C.ink} strokeWidth="13" strokeLinecap="round" />
      <path d="M168 80 Q180 112 168 144" fill="none" stroke={C.ink} strokeWidth="12" strokeLinecap="round" />
      <circle cx="166" cy="112" r="27" fill={C.ink} />
      <circle cx="176" cy="105" r="5" fill={C.white} />
      <path d="M174 74 Q180 52 198 48" fill="none" {...S} strokeWidth="6" />
      <circle cx="200" cy="47" r="6" fill={C.coral} {...S} strokeWidth="4" />
      <path d="M92 92 Q80 78 68 82" fill="none" {...S} strokeWidth="6" />
      <path d="M72 48 l8 8 M52 58 l10 4 M84 36 l2 10" stroke={C.coral} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  hive: (
    <>
      <ellipse cx="120" cy="180" rx="76" ry="10" fill={C.ink} opacity="0.18" />
      <rect x="62" y="142" width="116" height="34" rx="17" fill={C.coral} {...S} />
      <rect x="58" y="106" width="124" height="36" rx="18" fill={C.amber} {...S} />
      <rect x="66" y="70" width="108" height="36" rx="18" fill={C.coral} {...S} />
      <rect x="78" y="36" width="84" height="34" rx="17" fill={C.amber} {...S} />
      <path d="M72 136 H168 M68 101 H172 M76 66 H164" stroke={C.ink} strokeWidth="5" opacity="0.35" />
      <ellipse cx="120" cy="164" rx="22" ry="12" fill={C.ink} />
      <path d="M104 22 Q120 4 136 22" fill="none" {...S} />
      <circle cx="150" cy="48" r="6" fill={C.ink} />
      <path d="M188 148 q14 -10 24 0 q-10 12 -24 0Z" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  honey: (
    <>
      <ellipse cx="120" cy="182" rx="66" ry="9" fill={C.ink} opacity="0.16" />
      <path d="M72 72 H168 L156 170 Q120 184 84 170 Z" fill={C.amber} {...S} />
      <path d="M66 72 H174 L166 48 H74 Z" fill={C.coral} {...S} />
      <path d="M96 94 Q92 128 98 158" fill="none" stroke={C.white} strokeWidth="8" strokeLinecap="round" opacity="0.7" />
      <rect x="94" y="108" width="52" height="40" rx="10" fill={C.cream} {...S} strokeWidth="5" />
      <path d="M106 128 q8 -12 16 0 q8 12 16 0" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M178 60 Q200 44 208 66 Q192 82 178 60Z" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M190 44 Q196 28 210 28" fill="none" {...S} strokeWidth="5" />
    </>
  ),
  sun: (
    <>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const x1 = 120 + Math.cos(a) * 62;
        const y1 = 100 + Math.sin(a) * 62;
        const x2 = 120 + Math.cos(a) * 84;
        const y2 = 100 + Math.sin(a) * 84;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.amber} strokeWidth="11" strokeLinecap="round" />;
      })}
      <circle cx="120" cy="100" r="48" fill={C.amber} {...S} />
      <circle cx="120" cy="100" r="33" fill="none" stroke={C.white} strokeWidth="6" strokeDasharray="4 14" opacity="0.7" />
      <path d="M96 112 Q120 134 144 112" fill="none" {...S} strokeWidth="6" />
      <circle cx="102" cy="92" r="5" fill={C.ink} />
      <circle cx="138" cy="92" r="5" fill={C.ink} />
    </>
  ),
  monaco: (
    <>
      <path d="M62 168 V34" fill="none" {...S} strokeWidth="8" />
      <circle cx="62" cy="28" r="8" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M62 44 Q104 28 152 44 Q182 54 204 42 L204 118 Q180 130 150 120 Q104 104 62 120 Z" fill={C.white} {...S} />
      <path d="M62 44 Q104 28 152 44 Q182 54 204 42 L204 80 Q180 92 150 82 Q104 66 62 82 Z" fill={C.coral} {...S} />
      <path d="M62 172 H198" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <Star x={196} y={150} r={12} fill={C.amber} />
    </>
  ),
  roulette: (
    <>
      <circle cx="120" cy="100" r="72" fill={C.violet} {...S} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={120 + Math.cos(a) * 22}
            y1={100 + Math.sin(a) * 22}
            x2={120 + Math.cos(a) * 68}
            y2={100 + Math.sin(a) * 68}
            stroke={i % 2 ? C.amber : C.cream}
            strokeWidth="5"
          />
        );
      })}
      <circle cx="120" cy="100" r="72" fill="none" {...S} />
      <circle cx="120" cy="100" r="24" fill={C.coral} {...S} strokeWidth="6" />
      <circle cx="120" cy="100" r="7" fill={C.amber} />
      <circle cx="172" cy="48" r="11" fill={C.cream} {...S} strokeWidth="5" />
      <path d="M66 176 H174" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  yacht: (
    <>
      <path d="M34 148 Q68 134 100 148 T166 148 T222 148" fill="none" stroke={C.sky} strokeWidth="10" strokeLinecap="round" />
      <path d="M48 118 H190 L164 152 H76 Z" fill={C.white} {...S} />
      <path d="M76 152 H164" stroke={C.coral} strokeWidth="9" strokeLinecap="round" />
      <path d="M122 116 V30" fill="none" {...S} strokeWidth="7" />
      <path d="M130 38 L180 108 H130 Z" fill={C.amber} {...S} />
      <path d="M114 52 L72 108 H114 Z" fill={C.coral} {...S} />
      <path d="M124 24 L150 32 L124 42 Z" fill={C.mint} {...S} strokeWidth="5" />
      <circle cx="202" cy="42" r="15" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  cry: (
    <>
      <circle cx="120" cy="96" r="58" fill={C.sky} {...S} />
      <path d="M84 82 Q96 92 108 82 M132 82 Q144 92 156 82" fill="none" {...S} strokeWidth="7" />
      <path d="M98 126 Q120 106 142 126" fill="none" {...S} strokeWidth="7" />
      <path d="M88 100 Q80 126 84 154 Q88 170 100 154 Q104 128 96 100 Z" fill={C.white} {...S} strokeWidth="5" />
      <path d="M152 100 Q160 126 156 154 Q152 170 140 154 Q136 128 144 100 Z" fill={C.white} {...S} strokeWidth="5" />
      <path d="M64 54 Q58 70 66 78 Q74 70 64 54Z" fill={C.sky} {...S} strokeWidth="4" />
    </>
  ),
  bread: (
    <>
      <path d="M44 130 Q34 86 74 72 Q120 52 166 72 Q206 88 196 130 Q190 160 120 162 Q50 160 44 130 Z" fill={C.amber} {...S} />
      <path d="M74 116 Q86 88 108 86 M110 120 Q122 92 146 90 M146 122 Q158 98 176 100" fill="none" stroke={C.brown} strokeWidth="8" strokeLinecap="round" />
      <path d="M60 150 Q120 166 180 150" fill="none" stroke={C.coral} strokeWidth="8" strokeLinecap="round" />
      <path d="M88 46 q-10 -12 0 -24 M120 42 q-10 -12 0 -24 M152 46 q-10 -12 0 -24" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
    </>
  ),
  eagle: (
    <>
      <path d="M120 104 L24 62 Q40 112 72 126 Q92 132 104 124 Z" fill={C.amber} {...S} />
      <path d="M120 104 L216 62 Q200 112 168 126 Q148 132 136 124 Z" fill={C.amber} {...S} />
      <path d="M84 110 Q120 92 156 110 Q148 156 120 166 Q92 156 84 110 Z" fill={C.brown} {...S} />
      <circle cx="120" cy="84" r="28" fill={C.white} {...S} />
      <path d="M120 58 Q126 38 142 42 Q136 52 132 62" fill={C.white} {...S} strokeWidth="5" />
      <path d="M145 84 L168 94 L145 102 Z" fill={C.coral} {...S} strokeWidth="5" />
      <circle cx="132" cy="78" r="5" fill={C.ink} />
      <path d="M100 164 L92 180 M140 164 L148 180" fill="none" {...S} strokeWidth="6" />
    </>
  ),
  fork: (
    <>
      <path d="M120 178 V42" fill="none" {...S} strokeWidth="10" />
      <path d="M120 72 H56" fill="none" {...S} strokeWidth="10" />
      <path d="M56 72 L34 92 L56 112" fill="none" {...S} strokeWidth="9" />
      <path d="M120 118 H184" fill="none" {...S} strokeWidth="10" />
      <path d="M184 118 L206 138 L184 158" fill="none" {...S} strokeWidth="9" />
      <rect x="84" y="144" width="72" height="36" rx="12" fill={C.coral} {...S} strokeWidth="5" />
      <text x="120" y="170" textAnchor="middle" fontSize="24" {...T} fill={C.white}>ИЛИ</text>
      <circle cx="120" cy="36" r="10" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  crow: (
    <>
      <path d="M38 158 Q120 132 204 158" fill="none" stroke={C.brown} strokeWidth="12" strokeLinecap="round" />
      <path d="M94 140 Q70 112 88 78 Q108 48 142 66 Q160 78 156 102 L190 110 L158 122 Q154 158 118 168 Q96 162 94 140 Z" fill={C.violet} {...S} />
      <path d="M104 108 Q124 92 146 100 Q140 140 116 148 Q102 134 104 108 Z" fill={C.ink} opacity="0.55" />
      <circle cx="140" cy="86" r="6" fill={C.white} />
      <circle cx="142" cy="86" r="2.5" fill={C.ink} />
      <path d="M158 98 L186 108 L158 116 Z" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M112 166 L108 180 M134 166 L138 180" fill="none" {...S} strokeWidth="5" />
    </>
  ),
  flock: (
    <>
      <circle cx="190" cy="46" r="24" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M52 76 Q68 58 84 76 Q100 58 116 76" fill="none" {...S} strokeWidth="7" />
      <path d="M112 112 Q134 88 156 112 Q178 88 200 112" fill="none" {...S} strokeWidth="8" />
      <path d="M34 140 Q52 120 70 140 Q88 120 106 140" fill="none" {...S} strokeWidth="7" />
      <path d="M120 172 Q138 152 156 172 Q174 152 192 172" fill="none" {...S} strokeWidth="7" />
      <path d="M78 34 Q88 24 98 34 Q108 24 118 34" fill="none" {...S} strokeWidth="5" />
    </>
  ),
  melon: (
    <>
      <path d="M38 88 H202 A82 82 0 0 1 38 88 Z" fill={C.green} {...S} />
      <path d="M52 88 H188 A68 68 0 0 1 52 88 Z" fill={C.cream} {...S} strokeWidth="5" />
      <path d="M62 88 H178 A58 58 0 0 1 62 88 Z" fill={C.coral} />
      <path d="M120 42 V36 M86 52 L82 46 M154 52 L158 46" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="100" cy="108" rx="7" ry="11" fill={C.ink} transform="rotate(-24 100 108)" />
      <ellipse cx="140" cy="108" rx="7" ry="11" fill={C.ink} transform="rotate(24 140 108)" />
      <ellipse cx="120" cy="130" rx="7" ry="11" fill={C.ink} />
      <ellipse cx="120" cy="88" rx="7" ry="10" fill={C.ink} />
    </>
  ),
  orange: (
    <>
      <circle cx="120" cy="108" r="72" fill={C.amber} {...S} />
      <circle cx="120" cy="108" r="58" fill={C.cream} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1="120" y1="108" x2={120 + Math.cos(a) * 56} y2={108 + Math.sin(a) * 56} stroke={C.amber} strokeWidth="6" />;
      })}
      <circle cx="120" cy="108" r="58" fill="none" {...S} strokeWidth="6" />
      <circle cx="120" cy="108" r="9" fill={C.cream} {...S} strokeWidth="5" />
      <path d="M148 34 Q170 12 190 28 Q172 48 148 34Z" fill={C.green} {...S} strokeWidth="5" />
    </>
  ),
  heartHalf: (
    <>
      <path d="M120 166 L56 104 Q24 64 60 46 Q92 34 120 70 Z" fill={C.rose} {...S} />
      <path d="M120 70 Q148 34 180 46 Q216 64 184 104 L120 166 Z" fill={C.cream} />
      <path d="M120 70 Q148 34 180 46 Q216 64 184 104 L120 166" fill="none" {...S} strokeDasharray="9 12" />
      <path d="M120 70 V166" stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeDasharray="9 12" />
      <path d="M72 74 Q80 62 96 64" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" opacity="0.8" />
    </>
  ),
  handHeart: (
    <>
      <path d="M120 82 Q148 42 178 58 Q206 78 176 118 L120 168 L64 118 Q34 78 62 58 Q92 42 120 82 Z" fill={C.coral} {...S} />
      <path d="M48 150 Q72 138 96 152 L138 164 Q156 170 150 180 Q142 188 124 182 L86 174 Q68 176 54 184 Q36 176 48 150 Z" fill={C.paper} {...S} />
      <path d="M94 150 L128 150 M96 160 L122 166" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      <path d="M72 74 Q82 62 96 64" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" opacity="0.8" />
    </>
  ),
  handsUp: (
    <>
      <path d="M78 180 L58 116 Q54 104 64 102 Q72 100 78 114 L88 134 V74 Q88 62 98 62 Q108 62 108 74 V108 Q110 96 120 96 Q130 96 130 108 V112 Q132 100 142 100 Q152 100 152 112 V136 Q154 124 164 126 Q174 128 170 142 L160 180 Z" fill={C.paper} {...S} />
      <path d="M76 104 L62 88 Q54 78 62 72 Q70 68 78 78 L88 90" fill={C.paper} {...S} />
      <path d="M160 180 H78 L74 156 H156 Z" fill={C.coral} {...S} />
      <path d="M170 104 L188 88 M182 124 L204 118 M170 78 L178 58" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  poplar: (
    <>
      <ellipse cx="120" cy="182" rx="54" ry="8" fill={C.ink} opacity="0.15" />
      <rect x="112" y="112" width="16" height="68" rx="6" fill={C.brown} {...S} strokeWidth="6" />
      <path d="M120 32 Q164 66 158 118 Q152 150 120 156 Q88 150 82 118 Q76 66 120 32 Z" fill={C.green} {...S} />
      <path d="M120 48 V140 M102 76 Q110 108 104 136 M138 76 Q130 108 136 136" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <circle cx="182" cy="74" r="9" fill={C.white} {...S} strokeWidth="4" />
      <circle cx="58" cy="116" r="7" fill={C.white} {...S} strokeWidth="4" />
    </>
  ),
  fluff: (
    <>
      <path d="M118 156 Q104 112 120 70" fill="none" {...S} strokeWidth="5" />
      <circle cx="120" cy="62" r="22" fill={C.white} {...S} />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 10;
        return <line key={i} x1={120 + Math.cos(a) * 18} y1={62 + Math.sin(a) * 18} x2={120 + Math.cos(a) * 34} y2={62 + Math.sin(a) * 34} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />;
      })}
      <path d="M60 92 Q52 74 68 70 Q72 56 86 62" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M180 112 Q190 94 176 88 Q170 74 156 82" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M68 144 Q78 130 92 138 Q104 128 112 144" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      <circle cx="58" cy="42" r="6" fill={C.white} {...S} strokeWidth="4" />
      <circle cx="184" cy="48" r="8" fill={C.white} {...S} strokeWidth="4" />
    </>
  ),
  compare: (
    <>
      <circle cx="72" cy="88" r="34" fill={C.violet} {...S} />
      <circle cx="168" cy="88" r="34" fill={C.violet} {...S} />
      <path d="M60 94 Q72 78 84 94" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" />
      <path d="M156 94 Q168 78 180 94" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" />
      <path d="M104 78 H136 M104 98 H136" stroke={C.amber} strokeWidth="10" strokeLinecap="round" />
      <path d="M60 152 Q120 174 180 152" fill="none" {...S} strokeWidth="6" strokeDasharray="4 12" />
      <Star x={120} y={48} r={11} />
    </>
  ),
  helmet: (
    <>
      <path d="M46 128 Q44 62 120 58 Q196 62 194 128 Z" fill={C.green} {...S} />
      <path d="M40 128 H200 Q212 128 208 146 Q120 168 32 146 Q28 128 40 128Z" fill={C.green} {...S} />
      <path d="M98 114 L120 86 L142 114 Z" fill={C.coral} {...S} strokeWidth="5" />
      <path d="M74 80 Q92 68 112 66" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" opacity="0.55" />
      <path d="M120 58 V38" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  tank: (
    <>
      <path d="M34 156 H206" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <rect x="54" y="110" width="124" height="44" rx="14" fill={C.green} {...S} />
      <rect x="86" y="82" width="66" height="32" rx="10" fill={C.lime} {...S} />
      <rect x="146" y="88" width="70" height="14" rx="7" fill={C.green} {...S} />
      <circle cx="76" cy="154" r="15" fill={C.ink} {...S} />
      <circle cx="76" cy="154" r="6" fill={C.amber} />
      <circle cx="118" cy="154" r="15" fill={C.ink} {...S} />
      <circle cx="118" cy="154" r="6" fill={C.amber} />
      <circle cx="160" cy="154" r="15" fill={C.ink} {...S} />
      <circle cx="160" cy="154" r="6" fill={C.amber} />
      <path d="M104 82 V58" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M104 58 L134 64 L104 72 Z" fill={C.coral} {...S} strokeWidth="5" />
    </>
  ),
  bridge: (
    <>
      <path d="M28 154 H212" stroke={C.sky} strokeWidth="14" strokeLinecap="round" />
      <path d="M28 176 H72 M96 176 H140 M164 176 H212" stroke={C.white} strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      <path d="M72 160 V48 M168 160 V48" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
      <path d="M72 56 L28 130 M72 56 L100 130 M168 56 L140 130 M168 56 L212 130" stroke={C.coral} strokeWidth="5" strokeLinecap="round" />
      <path d="M72 76 H168" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
      <path d="M30 144 H210" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="120" cy="32" r="14" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  calendar2000: (
    <>
      <rect x="42" y="44" width="156" height="132" rx="18" fill={C.cream} {...S} />
      <path d="M42 86 H198" stroke={C.ink} strokeWidth="7" />
      <path d="M42 62 Q42 44 60 44 H180 Q198 44 198 62 V86 H42 Z" fill={C.coral} {...S} />
      <rect x="76" y="28" width="11" height="34" rx="5" fill={C.ink} />
      <rect x="152" y="28" width="11" height="34" rx="5" fill={C.ink} />
      <text x="120" y="154" textAnchor="middle" fontSize="48" {...T} letterSpacing="-2">2000</text>
      <Star x={196} y={54} r={11} />
    </>
  ),
  bigben: (
    <>
      <rect x="86" y="82" width="70" height="96" fill={C.paper} {...S} />
      <path d="M94 82 L120 34 L148 82 Z" fill={C.coral} {...S} />
      <path d="M120 34 V18" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M120 18 L144 24 L120 32 Z" fill={C.amber} {...S} strokeWidth="4" />
      <circle cx="121" cy="108" r="23" fill={C.cream} {...S} strokeWidth="6" />
      <path d="M121 108 V94 M121 108 L134 114" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M100 142 V168 M120 142 V168 M142 142 V168" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <path d="M60 178 H184" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <circle cx="58" cy="66" r="8" fill={C.amber} {...S} strokeWidth="4" />
    </>
  ),
  wave: (
    <>
      <path d="M86 170 L70 122 Q66 108 78 104 Q88 102 94 116 L102 134 V66 Q104 52 116 52 Q128 52 128 66 V98 Q132 86 144 88 Q154 90 154 104 V110 Q160 98 170 102 Q180 106 176 120 L166 170 Z" fill={C.paper} {...S} />
      <path d="M82 82 L62 66 Q52 58 60 48 Q68 42 78 52 L94 68" fill={C.paper} {...S} />
      <path d="M78 170 H166 L160 188 H84 Z" fill={C.coral} {...S} />
      <path d="M180 62 Q198 74 196 94 M198 46 Q222 68 218 100" fill="none" {...S} strokeWidth="6" />
    </>
  ),
  million: (
    <>
      <text x="120" y="112" textAnchor="middle" fontSize="43" {...T} letterSpacing="-2.5">1 000 000</text>
      <path d="M38 136 Q120 152 202 136" fill="none" stroke={C.coral} strokeWidth="9" strokeLinecap="round" />
      <circle cx="52" cy="58" r="18" fill={C.amber} {...S} strokeWidth="5" />
      <text x="52" y="67" textAnchor="middle" fontSize="22" {...T}>₽</text>
      <circle cx="194" cy="58" r="18" fill={C.amber} {...S} strokeWidth="5" />
      <text x="194" y="67" textAnchor="middle" fontSize="22" {...T}>₽</text>
      <Star x={190} y={166} r={11} />
      <Star x={46} y={166} r={8} fill={C.mint} />
    </>
  ),
  roses: (
    <>
      {[64, 120, 176].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 110 Q${x - 8} 150 ${x + (i - 1) * 10} 184`} fill="none" stroke={C.green} strokeWidth="6" strokeLinecap="round" />
          <path d={`M${x} 140 q-22 -18 -30 2 q16 12 30 -2`} fill={C.green} {...S} strokeWidth="5" />
          <circle cx={x} cy={i === 1 ? 68 : 88} r="30" fill={C.coral} {...S} />
          <path d={`M${x - 17} ${i === 1 ? 68 : 88} q8 -18 20 -4 q10 12 14 -6 M${x - 8} ${(i === 1 ? 68 : 88) + 14} q12 -10 20 0`} fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <path d="M30 134 Q120 166 210 134 L196 186 H44 Z" fill={C.paper} opacity="0.92" {...S} />
    </>
  ),
  twoEyes: (
    <>
      <ellipse cx="76" cy="104" rx="42" ry="32" fill={C.white} {...S} />
      <ellipse cx="164" cy="104" rx="42" ry="32" fill={C.white} {...S} />
      <circle cx="88" cy="108" r="19" fill={C.violet} {...S} strokeWidth="5" />
      <circle cx="152" cy="108" r="19" fill={C.violet} {...S} strokeWidth="5" />
      <circle cx="82" cy="102" r="6" fill={C.white} />
      <circle cx="146" cy="102" r="6" fill={C.white} />
      <path d="M50 72 Q76 50 104 68 M136 68 Q164 50 190 72" fill="none" {...S} strokeWidth="7" />
      <path d="M64 158 Q120 180 176 158" fill="none" {...S} strokeWidth="6" strokeDasharray="4 12" />
    </>
  ),
  blackSwatch: (
    <>
      <path d="M52 62 Q120 34 188 62 Q204 110 186 158 Q120 184 54 158 Q36 110 52 62Z" fill={C.ink} {...S} />
      <path d="M78 84 Q104 68 130 76" fill="none" stroke={C.white} strokeWidth="8" strokeLinecap="round" opacity="0.55" />
      <path d="M176 44 L196 24 L208 36 L188 56 Z" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M162 58 L178 40" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
      <circle cx="58" cy="158" r="11" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  romance: (
    <>
      <rect x="56" y="96" width="42" height="76" rx="10" fill={C.cream} {...S} />
      <path d="M70 96 Q66 80 78 68 Q86 82 78 96" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M76 82 Q80 60 92 44" fill="none" stroke={C.coral} strokeWidth="6" strokeLinecap="round" />
      <path d="M150 176 V94 Q150 70 134 64 Q118 70 118 92 Q122 106 134 108" fill="none" {...S} strokeWidth="9" />
      <path d="M150 94 Q168 80 178 88" fill="none" {...S} strokeWidth="8" />
      <circle cx="138" cy="102" r="9" fill={C.ink} />
      <path d="M176 44 q12 -12 24 0 q-12 14 -24 0Z" fill={C.rose} {...S} strokeWidth="5" />
      <Star x={118} y={40} r={10} />
    </>
  ),
  boat: (
    <>
      <path d="M34 150 Q66 136 98 150 T162 150 T222 150" fill="none" stroke={C.sky} strokeWidth="10" strokeLinecap="round" />
      <path d="M34 102 Q120 124 206 102 L180 158 H60 Z" fill={C.brown} {...S} />
      <path d="M34 102 Q120 122 206 102" fill="none" stroke={C.amber} strokeWidth="11" strokeLinecap="round" />
      <path d="M46 118 H194 M58 136 H180" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <path d="M84 100 L66 44" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M150 110 L180 58" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="58" cy="42" r="7" fill={C.amber} {...S} strokeWidth="4" />
    </>
  ),
  mullet: (
    <>
      <path d="M34 104 Q82 48 158 68 Q190 78 208 98 L176 106 Q184 128 172 150 Q106 162 34 104 Z" fill={C.sky} {...S} />
      <path d="M208 98 L176 76 L180 98 L174 120 Z" fill={C.violet} {...S} />
      <path d="M112 62 Q132 30 158 58 Z" fill={C.violet} {...S} />
      <path d="M100 136 Q116 164 138 148" fill={C.violet} {...S} />
      <circle cx="176" cy="88" r="7" fill={C.white} {...S} strokeWidth="4" />
      <path d="M72 98 Q84 80 98 102 M102 100 Q116 80 132 106 M134 104 Q148 88 160 110" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
    </>
  ),
  sailor: (
    <>
      <circle cx="120" cy="104" r="48" fill={C.paper} {...S} />
      <path d="M74 86 Q74 44 120 42 Q166 44 166 86 Q120 104 74 86Z" fill={C.white} {...S} />
      <path d="M84 86 Q120 98 156 86" fill="none" stroke={C.sky} strokeWidth="9" strokeLinecap="round" />
      <path d="M90 74 Q120 58 150 74" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="102" cy="112" r="5" fill={C.ink} />
      <circle cx="138" cy="112" r="5" fill={C.ink} />
      <path d="M102 132 Q120 144 138 132" fill="none" {...S} strokeWidth="6" />
      <path d="M66 184 Q80 146 120 146 Q160 146 174 184 Z" fill={C.sky} {...S} />
      <path d="M94 150 V184 M120 146 V184 M146 150 V184" stroke={C.white} strokeWidth="8" />
      <path d="M104 146 L120 164 L136 146" fill={C.coral} {...S} strokeWidth="5" />
    </>
  ),
  stop: (
    <>
      <path d="M82 42 H158 L198 82 V140 L158 180 H82 L42 140 V82 Z" fill={C.coral} {...S} />
      <path d="M82 56 H158 L184 84 V138 L158 166 H82 L56 138 V84 Z" fill="none" stroke={C.white} strokeWidth="6" />
      <text x="120" y="128" textAnchor="middle" fontSize="36" {...T} fill={C.white}>СТОП</text>
    </>
  ),
  locomotive: (
    <>
      <path d="M42 168 H198" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <rect x="48" y="96" width="102" height="52" rx="20" fill={C.coral} {...S} />
      <rect x="140" y="64" width="52" height="84" rx="12" fill={C.amber} {...S} />
      <rect x="152" y="80" width="28" height="24" rx="7" fill={C.sky} {...S} strokeWidth="5" />
      <rect x="60" y="64" width="22" height="38" rx="7" fill={C.ink} {...S} />
      <path d="M56 56 Q48 38 66 34 Q74 18 92 28 Q108 24 108 44 Q116 56 98 60" fill={C.white} {...S} strokeWidth="5" />
      <circle cx="76" cy="154" r="18" fill={C.ink} {...S} />
      <circle cx="120" cy="154" r="18" fill={C.ink} {...S} />
      <circle cx="164" cy="154" r="18" fill={C.ink} {...S} />
      <circle cx="76" cy="154" r="6" fill={C.amber} />
      <circle cx="120" cy="154" r="6" fill={C.amber} />
      <circle cx="164" cy="154" r="6" fill={C.amber} />
      <path d="M42 118 H56" stroke={C.amber} strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  rails: (
    <>
      <path d="M58 30 L14 182 M182 30 L226 182" fill="none" {...S} strokeWidth="10" />
      <path d="M52 52 L192 52 M42 82 L206 82 M30 116 L214 116 M20 154 L226 154" stroke={C.brown} strokeWidth="13" strokeLinecap="round" />
      <path d="M76 34 L60 180 M164 34 L180 180" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      <circle cx="120" cy="18" r="0" />
    </>
  ),
  semaphore: (
    <>
      <rect x="112" y="52" width="16" height="136" rx="8" fill={C.paper} {...S} />
      <path d="M46 182 H194" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <path d="M112 68 L52 36" stroke={C.coral} strokeWidth="16" strokeLinecap="round" />
      <path d="M112 68 L52 36" stroke={C.ink} strokeWidth="6" strokeLinecap="round" opacity="0.3" />
      <circle cx="120" cy="68" r="22" fill={C.ink} {...S} />
      <circle cx="120" cy="68" r="10" fill={C.coral} />
      <circle cx="120" cy="114" r="22" fill={C.ink} {...S} />
      <circle cx="120" cy="114" r="10" fill={C.mint} />
      <path d="M128 114 H188" stroke={C.ink} strokeWidth="8" strokeLinecap="round" opacity="0.25" />
      <path d="M146 42 Q160 34 174 42" fill="none" {...S} strokeWidth="5" />
    </>
  ),
  moonNight: (
    <>
      <circle cx="46" cy="42" r="5" fill={C.amber} />
      <circle cx="198" cy="34" r="6" fill={C.amber} />
      <Star x={184} y={78} r={11} fill={C.amber} />
      <Star x={66} y={150} r={8} fill={C.cream} />
      <path d="M150 36 A64 64 0 1 0 190 132 A48 48 0 1 1 150 36 Z" fill={C.amber} {...S} />
      <path d="M58 172 Q90 152 122 170 T190 166" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" opacity="0.45" />
    </>
  ),
  curtain: (
    <>
      <rect x="42" y="30" width="156" height="146" rx="14" fill={C.ink} {...S} />
      <path d="M42 42 Q62 30 82 42 L78 170 Q58 164 42 172 Z" fill={C.violet} {...S} />
      <path d="M198 42 Q178 30 158 42 L162 170 Q182 164 198 172 Z" fill={C.violet} {...S} />
      <path d="M62 48 L58 160 M74 46 L72 164 M178 48 L182 160 M166 46 L168 164" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <path d="M82 42 Q120 62 158 42" fill="none" {...S} strokeWidth="8" />
      <path d="M48 176 H192" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <Star x={120} y={108} r={13} fill={C.amber} />
    </>
  ),
  letter: (
    <>
      <rect x="46" y="70" width="148" height="100" rx="14" fill={C.cream} {...S} />
      <path d="M48 78 L120 132 L192 78" fill="none" {...S} />
      <path d="M48 166 L96 120 M192 166 L144 120" fill="none" {...S} strokeWidth="5" opacity="0.5" />
      <path d="M120 126 q-16 -14 -24 -2 q-4 10 24 26 q28 -16 24 -26 q-8 -12 -24 2Z" fill={C.coral} {...S} strokeWidth="5" />
      <path d="M82 70 V48 Q120 26 158 48 V70" fill={C.paper} {...S} strokeWidth="5" />
    </>
  ),
  berry: (
    <>
      <circle cx="120" cy="116" r="58" fill={C.rose} {...S} />
      <path d="M120 60 Q100 32 82 42 Q96 54 104 68 M120 60 Q140 32 158 42 Q144 54 136 68 M120 58 Q116 36 120 24" fill={C.green} {...S} strokeWidth="6" />
      <circle cx="98" cy="98" r="13" fill={C.white} opacity="0.55" />
      <circle cx="120" cy="128" r="4" fill={C.ink} />
      <circle cx="142" cy="118" r="4" fill={C.ink} />
      <circle cx="108" cy="150" r="4" fill={C.ink} />
    </>
  ),
  raspberry: (
    <>
      {[
        [94, 92, 22], [126, 82, 22], [154, 98, 22], [82, 122, 22], [114, 118, 24], [146, 128, 22], [98, 150, 22], [130, 152, 22],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={C.rose} {...S} strokeWidth="5" />
      ))}
      {[
        [86, 86, 6], [120, 76, 6], [150, 92, 6], [76, 116, 6], [108, 112, 6], [140, 122, 6], [92, 144, 6], [124, 146, 6],
      ].map(([x, y, r], i) => (
        <circle key={`h${i}`} cx={x} cy={y} r={r} fill={C.white} opacity="0.5" />
      ))}
      <path d="M104 66 Q96 36 72 34 Q82 54 90 70 M120 66 Q128 32 154 30 Q144 52 136 68 M120 64 V34" fill={C.green} {...S} strokeWidth="6" />
    </>
  ),
  phoneHeart: (
    <>
      <rect x="78" y="34" width="84" height="140" rx="22" fill={C.ink} {...S} />
      <rect x="90" y="52" width="60" height="98" rx="10" fill={C.cream} {...S} strokeWidth="5" />
      <path d="M120 94 q-12 -10 -18 -2 q-3 8 18 20 q21 -12 18 -20 q-6 -8 -18 2Z" fill={C.coral} {...S} strokeWidth="4" />
      <circle cx="120" cy="162" r="6" fill={C.violet} />
      <path d="M176 66 q10 -14 22 -6 q14 10 -2 28 l-20 18 l-14 -20 q-6 -16 14 -20Z" fill={C.rose} {...S} strokeWidth="5" />
      <path d="M52 80 q-8 -12 -18 -4 q-10 10 6 24 l12 10 l12 -14 q4 -12 -12 -16Z" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  singer: (
    <>
      <path d="M58 184 Q66 136 120 134 Q174 136 182 184 Z" fill={C.violet} {...S} />
      <circle cx="120" cy="92" r="38" fill={C.paper} {...S} />
      <path d="M82 84 Q84 44 122 44 Q158 46 158 86 Q128 68 96 86 Z" fill={C.ink} {...S} />
      <path d="M142 66 Q158 58 172 66" fill="none" {...S} strokeWidth="9" />
      <circle cx="106" cy="96" r="4.5" fill={C.ink} />
      <circle cx="134" cy="96" r="4.5" fill={C.ink} />
      <path d="M110 112 Q120 122 130 112" fill="none" {...S} strokeWidth="5" />
      <rect x="152" y="98" width="20" height="42" rx="10" fill={C.ink} />
      <circle cx="162" cy="96" r="14" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M186 74 q10 12 0 24 M200 62 q18 22 0 46" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  bliss: (
    <>
      <circle cx="120" cy="104" r="52" fill={C.mint} {...S} />
      <path d="M86 100 Q96 86 106 100 M134 100 Q144 86 154 100" fill="none" {...S} strokeWidth="7" />
      <path d="M96 124 Q120 148 144 124" fill="none" {...S} strokeWidth="7" />
      <ellipse cx="120" cy="36" rx="34" ry="11" fill="none" stroke={C.amber} strokeWidth="9" />
      <circle cx="76" cy="132" r="8" fill={C.rose} {...S} strokeWidth="4" />
      <circle cx="166" cy="60" r="9" fill={C.amber} {...S} strokeWidth="4" />
      <Star x={186} y={128} r={12} fill={C.lime} />
    </>
  ),
  pointYou: (
    <>
      <path d="M68 176 L84 116 L100 70 Q106 56 118 60 Q128 64 122 80 L114 104 H164 Q182 104 180 120 Q192 128 184 142 Q192 152 178 160 Q184 172 168 176 Z" fill={C.paper} {...S} />
      <path d="M64 176 H172 L166 190 H70 Z" fill={C.coral} {...S} />
      <path d="M182 104 q14 10 6 24 M198 94 q22 18 8 40" fill="none" {...S} strokeWidth="5" />
      <circle cx="113" cy="64" r="12" fill={C.amber} {...S} strokeWidth="4" />
    </>
  ),
  net: (
    <>
      <path d="M62 180 L150 54" stroke={C.brown} strokeWidth="10" strokeLinecap="round" />
      <path d="M150 54 Q178 52 194 74 Q206 98 186 118 Q160 134 136 112 Q122 88 150 54 Z" fill={C.cream} fillOpacity="0.55" {...S} strokeWidth="6" />
      <path d="M146 68 Q168 88 184 112 M148 56 Q150 88 166 124 M162 56 Q180 66 194 86 M136 82 Q160 82 192 72 M130 102 Q160 102 190 94" fill="none" stroke={C.ink} strokeWidth="4" opacity="0.55" />
      <path d="M170 84 q-8 -8 -12 -2 q-2 6 12 14 q14 -10 10 -16 q-6 -6 -10 4Z" fill={C.coral} {...S} strokeWidth="4" />
      <path d="M44 54 Q34 42 48 36 Q58 34 62 46 Q54 58 44 54Z" fill={C.amber} {...S} strokeWidth="5" />
    </>
  ),
  phoneDance: (
    <>
      <rect x="70" y="34" width="100" height="142" rx="24" fill={C.violet} {...S} transform="rotate(-8 120 105)" />
      <rect x="82" y="52" width="76" height="102" rx="12" fill={C.cream} {...S} strokeWidth="5" transform="rotate(-8 120 105)" />
      <path d="M108 86 L146 102 L110 122 Z" fill={C.coral} {...S} strokeWidth="5" />
      <path d="M188 48 q14 -14 24 0 q-14 18 -24 0Z" fill={C.mint} {...S} strokeWidth="5" />
      <path d="M46 66 V42 M36 58 H56" stroke={C.amber} strokeWidth="6" strokeLinecap="round" />
      <path d="M182 148 l14 10 M198 128 l14 4" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M42 128 Q58 112 74 128 M50 148 Q62 136 74 148" fill="none" {...S} strokeWidth="5" />
    </>
  ),
  dragee: (
    <>
      {[
        [76, 132, 27, C.amber], [124, 138, 29, C.lime], [168, 126, 25, C.amber], [98, 88, 28, C.lime], [146, 86, 28, C.amber], [122, 52, 22, C.lime],
      ].map(([x, y, r, f], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r={r as number} fill={f as string} {...S} />
          <circle cx={(x as number) - 8} cy={(y as number) - 8} r={7} fill={C.white} opacity="0.55" />
        </g>
      ))}
      <Star x={198} y={52} r={12} fill={C.amber} />
      <Star x={42} y={54} r={8} fill={C.mint} />
    </>
  ),
  pharma: (
    <>
      <rect x="44" y="48" width="152" height="126" rx="20" fill={C.cream} {...S} />
      <rect x="62" y="28" width="116" height="34" rx="14" fill={C.mint} {...S} />
      <text x="120" y="52" textAnchor="middle" fontSize="19" {...T}>АПТЕКА</text>
      <rect x="104" y="80" width="32" height="76" rx="8" fill={C.green} {...S} strokeWidth="5" />
      <rect x="82" y="102" width="76" height="32" rx="8" fill={C.green} {...S} strokeWidth="5" />
      <circle cx="54" cy="174" r="10" fill={C.amber} {...S} strokeWidth="4" />
      <circle cx="190" cy="174" r="10" fill={C.coral} {...S} strokeWidth="4" />
    </>
  ),
  sigma: (
    <>
      <circle cx="120" cy="100" r="76" fill={C.sky} opacity="0.22" />
      <path d="M72 42 H172 L128 98 L174 160 H70" fill="none" stroke={C.ink} strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 42 H172 L128 98 L174 160 H70" fill="none" stroke={C.amber} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <Star x={190} y={44} r={12} />
      <Star x={48} y={150} r={9} fill={C.mint} />
      <Star x={186} y={162} r={8} fill={C.rose} />
    </>
  ),
  glove: (
    <>
      <path d="M76 176 H148 L158 92 Q160 62 136 58 Q120 56 112 74 L94 58 Q78 46 68 62 Q62 74 72 96 L62 112 Q52 138 76 176 Z" fill={C.coral} {...S} />
      <path d="M82 160 Q100 138 144 146" fill="none" stroke={C.white} strokeWidth="8" strokeLinecap="round" opacity="0.6" />
      <path d="M112 74 L132 112 M90 66 L114 104 M134 60 L140 100" stroke={C.ink} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M104 90 L118 84 M112 104 L126 98 M120 118 L134 112" stroke={C.white} strokeWidth="5" strokeLinecap="round" />
      <path d="M184 56 l10 -14 M200 76 l16 -4 M170 40 l0 -14" stroke={C.amber} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  duo: (
    <>
      <Star x={84} y={98} r={48} fill={C.amber} />
      <Star x={158} y={98} r={48} fill={C.mint} />
      <circle cx="72" cy="92" r="5" fill={C.ink} />
      <circle cx="96" cy="92" r="5" fill={C.ink} />
      <path d="M74 110 Q84 120 94 110" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="146" cy="92" r="5" fill={C.ink} />
      <circle cx="170" cy="92" r="5" fill={C.ink} />
      <path d="M148 110 Q158 120 168 110" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <Star x={120} y={38} r={12} fill={C.rose} />
      <Star x={196} y={158} r={10} />
      <Star x={42} y={158} r={8} fill={C.sky} />
    </>
  ),
  ruble: (
    <>
      <circle cx="120" cy="100" r="76" fill={C.amber} opacity="0.35" />
      <path d="M84 164 V44 H132 Q174 44 174 80 Q174 116 132 116 H84 M68 140 H170 M84 62 V162" fill="none" stroke={C.ink} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M84 164 V44 H132 Q174 44 174 80 Q174 116 132 116 H84 M68 140 H170" fill="none" stroke={C.coral} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="190" cy="44" r="14" fill={C.mint} {...S} strokeWidth="5" />
    </>
  ),
  micRap: (
    <>
      <path d="M88 70 Q88 30 126 30 Q164 30 164 70 Q164 112 126 124 Q88 112 88 70Z" fill={C.grey} {...S} />
      <path d="M92 58 H160 M92 82 H160 M104 104 H148" stroke={C.ink} strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      <path d="M92 88 Q126 108 160 88" fill="none" stroke={C.coral} strokeWidth="10" strokeLinecap="round" />
      <path d="M126 124 V148 Q126 168 104 168" fill="none" {...S} strokeWidth="10" />
      <circle cx="104" cy="168" r="8" fill={C.amber} {...S} strokeWidth="4" />
      <path d="M162 56 l10 -18 l10 18 l-10 14 Z" fill={C.amber} {...S} strokeWidth="5" />
      <path d="M62 50 q-10 14 0 28 M48 38 q-18 24 0 52" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

export function RebusArt({ art }: { art: TileArt }) {
  return (
    <svg className="rebus-art" viewBox="0 0 240 200" role="img" aria-hidden="true" focusable="false">
      {ART[art]}
    </svg>
  );
}
