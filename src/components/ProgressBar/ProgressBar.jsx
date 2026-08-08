/**
 * ProgressBar — displays challenge completion percentage.
 *
 * Props:
 *   completed  (number) — days completed
 *   total      (number) — total challenge days (60)
 *   label      (string) — optional label text
 *
 * Usage:
 *   <ProgressBar completed={10} total={60} label="Challenge Progress" />
 */
function ProgressBar({ completed = 0, total = 60, label = 'Progress' }) {
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="progress-bar" style={{
      padding: 'var(--space-md)',
      background: 'var(--color-surface)',
      borderRadius: 'var(--radius-md)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 'var(--space-xs)',
        fontSize: 'var(--font-size-sm)',
      }}>
        <span>{label}</span>
        <span style={{ color: 'var(--color-primary)' }}>{percentage}%</span>
      </div>
      <div style={{
        height: '8px',
        background: 'var(--color-surface-hover)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: 'var(--color-primary)',
          borderRadius: 'var(--radius-full)',
          transition: 'width var(--transition-normal)',
        }} />
      </div>
      <p style={{
        marginTop: 'var(--space-xs)',
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-muted)',
      }}>
        {completed} of {total} days completed
      </p>
    </div>
  );
}

export default ProgressBar;
