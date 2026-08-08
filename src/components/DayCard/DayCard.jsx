import { Link } from 'react-router-dom';

/**
 * DayCard — summary card for a single challenge day.
 *
 * Props:
 *   dayNumber    (number)
 *   title        (string)
 *   status       (string) — 'completed' | 'missed' | 'today' | 'locked'
 *
 * Usage:
 *   <DayCard dayNumber={1} title="Environment Setup" status="completed" />
 */
function DayCard({ dayNumber, title, status = 'locked' }) {
  const statusStyles = {
    completed: { borderColor: 'var(--color-success)', emoji: '✅' },
    missed:    { borderColor: 'var(--color-danger)',  emoji: '❌' },
    today:     { borderColor: 'var(--color-primary)', emoji: '📍' },
    locked:    { borderColor: 'var(--color-surface-border)', emoji: '🔒' },
  };

  const { borderColor, emoji } = statusStyles[status] || statusStyles.locked;

  return (
    <Link
      to={`/day/${dayNumber}`}
      className="day-card"
      style={{
        display: 'block',
        padding: 'var(--space-md)',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        borderLeft: `3px solid ${borderColor}`,
        textDecoration: 'none',
        color: 'var(--color-text)',
        transition: 'background var(--transition-fast)',
        opacity: status === 'locked' ? 0.5 : 1,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
          Day {dayNumber}
        </span>
        <span>{emoji}</span>
      </div>
      <p style={{ marginTop: 'var(--space-xs)', fontWeight: 'var(--font-weight-medium)' }}>
        {title}
      </p>
    </Link>
  );
}

export default DayCard;
