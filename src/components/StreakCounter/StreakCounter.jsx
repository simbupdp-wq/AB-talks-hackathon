/**
 * StreakCounter — displays the student's current and longest streak.
 *
 * Props:
 *   currentStreak  (number) — consecutive days active
 *   longestStreak  (number) — best streak achieved
 *
 * Usage:
 *   <StreakCounter currentStreak={5} longestStreak={12} />
 */
function StreakCounter({ currentStreak = 0, longestStreak = 0 }) {
  return (
    <div className="streak-counter" style={{
      padding: 'var(--space-md)',
      background: 'var(--color-surface)',
      borderRadius: 'var(--radius-md)',
    }}>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
        🔥 Streak Counter
      </p>
      <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)' }}>
        {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-xs)' }}>
        Longest: {longestStreak} days
      </p>
    </div>
  );
}

export default StreakCounter;
