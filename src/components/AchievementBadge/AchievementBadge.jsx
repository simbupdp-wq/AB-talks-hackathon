/**
 * AchievementBadge — displays a single achievement/badge.
 *
 * Props:
 *   title       (string)
 *   description (string)
 *   icon        (string) — emoji
 *   isEarned    (boolean)
 *
 * Usage:
 *   <AchievementBadge title="7-Day Streak" icon="🔥" isEarned={true} />
 */
function AchievementBadge({ title, description, icon = '🏅', isEarned = false }) {
  return (
    <div
      className="achievement-badge"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-sm)',
        padding: 'var(--space-sm) var(--space-md)',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        opacity: isEarned ? 1 : 0.4,
        filter: isEarned ? 'none' : 'grayscale(1)',
        transition: 'opacity var(--transition-fast)',
      }}
    >
      <span style={{ fontSize: 'var(--font-size-xl)' }}>{icon}</span>
      <div>
        <p style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>
          {title}
        </p>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
          {description}
        </p>
      </div>
    </div>
  );
}

export default AchievementBadge;
