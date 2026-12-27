import type { CSSProperties } from 'react';
import { tileArt, type RebusTile } from '../data/songs';
import { RebusArt } from './RebusArt';
import { TileIcon } from './TileIcon';

export function TileCard({
  tile,
  index,
  delay = 0,
  size = 'normal',
}: {
  tile: RebusTile;
  index: number;
  delay?: number;
  size?: 'normal' | 'small';
}) {
  const art = tileArt(tile);
  return (
    <div
      className={`tile tile--${tile.tone} tile--${size}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
      aria-label={`Картинка ${index + 1}: ${tile.label}${tile.op ? `, действие ${tile.op}` : ''}`}
    >
      <div className="tile-inner">
        {art ? (
          <div className="tile-art">
            <RebusArt art={art} />
          </div>
        ) : tile.img ? (
          <img className="tile-photo" src={tile.img} alt="" draggable={false} />
        ) : (
          <div className="tile-art">{tile.icon ? <TileIcon name={tile.icon} /> : null}</div>
        )}
        {tile.op ? <span className="tile-op">{tile.op}</span> : null}
      </div>
    </div>
  );
}
