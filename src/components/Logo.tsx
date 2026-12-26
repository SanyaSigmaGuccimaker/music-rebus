export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo ${compact ? 'logo--compact' : ''}`}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="19" fill="currentColor" />
          <circle cx="22" cy="22" r="13" fill="none" stroke="rgba(255,255,255,.32)" strokeWidth="1.4" />
          <circle cx="22" cy="22" r="9" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.4" />
          <circle cx="22" cy="22" r="6.2" fill="#ff6a4d" />
          <circle cx="22" cy="22" r="1.7" fill="#0c0a16" />
        </svg>
      </span>
      {!compact && (
        <span className="logo-text">
          <span className="logo-top">Музыкальный</span>
          <span className="logo-bottom">ребус</span>
        </span>
      )}
    </span>
  );
}
