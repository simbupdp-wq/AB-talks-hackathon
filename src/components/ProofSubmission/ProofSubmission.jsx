import { useState } from 'react';

/**
 * ProofSubmission — form for submitting GitHub and LinkedIn proof links.
 *
 * Props:
 *   dayNumber       (number)
 *   existingGithub  (string) — pre-filled GitHub link if already submitted
 *   existingLinkedin(string) — pre-filled LinkedIn link if already submitted
 *   onSubmit        (function) — callback with { githubUrl, linkedinUrl }
 *
 * Usage:
 *   <ProofSubmission dayNumber={12} onSubmit={(data) => console.log(data)} />
 */
function ProofSubmission({
  dayNumber,
  existingGithub = '',
  existingLinkedin = '',
  onSubmit,
}) {
  const [githubUrl, setGithubUrl] = useState(existingGithub);
  const [linkedinUrl, setLinkedinUrl] = useState(existingLinkedin);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ dayNumber, githubUrl, linkedinUrl });
    }
  };

  return (
    <form
      className="proof-submission"
      onSubmit={handleSubmit}
      style={{
        padding: 'var(--space-md)',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-sm)',
      }}
    >
      <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-semibold)' }}>
        Submit Proof — Day {dayNumber}
      </h3>

      <label style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
        GitHub Repository / Commit URL
        <input
          type="url"
          value={githubUrl}
          onChange={(e) => setGithubUrl(e.target.value)}
          placeholder="https://github.com/you/repo"
          style={{
            display: 'block',
            width: '100%',
            marginTop: 'var(--space-xs)',
            padding: 'var(--space-sm)',
            background: 'var(--color-bg)',
            border: '1px solid var(--color-surface-border)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--color-text)',
            fontSize: 'var(--font-size-sm)',
          }}
        />
      </label>

      <label style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
        LinkedIn Post URL
        <input
          type="url"
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          placeholder="https://linkedin.com/posts/..."
          style={{
            display: 'block',
            width: '100%',
            marginTop: 'var(--space-xs)',
            padding: 'var(--space-sm)',
            background: 'var(--color-bg)',
            border: '1px solid var(--color-surface-border)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--color-text)',
            fontSize: 'var(--font-size-sm)',
          }}
        />
      </label>

      <button
        type="submit"
        style={{
          marginTop: 'var(--space-sm)',
          padding: 'var(--space-sm) var(--space-md)',
          background: 'var(--color-primary)',
          color: 'var(--color-text)',
          border: 'none',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-semibold)',
          cursor: 'pointer',
        }}
      >
        Submit Proof
      </button>
    </form>
  );
}

export default ProofSubmission;
