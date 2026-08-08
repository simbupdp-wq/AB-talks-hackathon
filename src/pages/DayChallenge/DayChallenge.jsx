import { useParams, Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import ProofSubmission from '../../components/ProofSubmission/ProofSubmission';
import { days } from '../../data/mockData';

/**
 * DayChallenge — the "/day/:dayNumber" route.
 * Shows details for a specific challenge day.
 * 
 * TODO: Polish with:
 * - Day hero header with status
 * - Full task description and learning resources
 * - Submission status indicator
 * - Navigation to prev/next day
 * - Motivational copy for different states
 */
function DayChallenge() {
  const { dayNumber } = useParams();
  const dayNum = parseInt(dayNumber, 10);

  // Find this day's data
  const dayData = days.find(d => d.dayNumber === dayNum);

  // Handle invalid day numbers
  if (!dayData) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', paddingTop: 'var(--space-2xl)' }}>
          <h1 style={{ fontSize: 'var(--font-size-xl)' }}>Day not found</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 'var(--space-sm)' }}>
            Day {dayNumber} doesn&apos;t exist in the 60-day challenge.
          </p>
          <Link
            to="/dashboard"
            style={{ color: 'var(--color-primary)', marginTop: 'var(--space-md)', display: 'inline-block' }}
          >
            ← Back to Dashboard
          </Link>
        </div>
      </Layout>
    );
  }

  const statusMessages = {
    completed: { label: 'Completed ✅', color: 'var(--color-success)' },
    missed:    { label: 'Missed ❌',    color: 'var(--color-danger)' },
    today:     { label: "Today's Challenge 📍", color: 'var(--color-primary)' },
    locked:    { label: 'Locked 🔒',    color: 'var(--color-text-muted)' },
  };

  const statusInfo = statusMessages[dayData.status] || statusMessages.locked;

  const handleProofSubmit = (data) => {
    // In a real app, this would save to a database.
    // For the hackathon, we just log it.
    console.log('Proof submitted:', data);
    alert(`Proof submitted for Day ${data.dayNumber}! (Demo — no backend)`);
  };

  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {/* Day Header */}
        <div>
          <Link
            to="/dashboard"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', textDecoration: 'none' }}
          >
            ← Dashboard
          </Link>
          <h1 style={{
            fontSize: 'var(--font-size-xl)',
            fontWeight: 'var(--font-weight-bold)',
            marginTop: 'var(--space-sm)',
          }}>
            Day {dayData.dayNumber}: {dayData.title}
          </h1>
          <span style={{
            display: 'inline-block',
            marginTop: 'var(--space-xs)',
            padding: 'var(--space-xs) var(--space-sm)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-xs)',
            color: statusInfo.color,
          }}>
            {statusInfo.label}
          </span>
        </div>

        {/* Task Description */}
        <div style={{
          padding: 'var(--space-md)',
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-md)',
        }}>
          <h2 style={{
            fontSize: 'var(--font-size-md)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-sm)',
          }}>
            Today&apos;s Task
          </h2>
          <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 'var(--line-height-relaxed)' }}>
            {dayData.description}
          </p>
        </div>

        {/* Proof Submission — show for today and missed days */}
        {(dayData.status === 'today' || dayData.status === 'missed') && (
          <ProofSubmission
            dayNumber={dayData.dayNumber}
            existingGithub={dayData.githubUrl}
            existingLinkedin={dayData.linkedinUrl}
            onSubmit={handleProofSubmit}
          />
        )}

        {/* Completed proof links */}
        {dayData.status === 'completed' && (
          <div style={{
            padding: 'var(--space-md)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
          }}>
            <h2 style={{
              fontSize: 'var(--font-size-md)',
              fontWeight: 'var(--font-weight-semibold)',
              marginBottom: 'var(--space-sm)',
            }}>
              Submitted Proof
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <a
                href={dayData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)' }}
              >
                🔗 GitHub: {dayData.githubUrl}
              </a>
              <a
                href={dayData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)' }}
              >
                🔗 LinkedIn: {dayData.linkedinUrl}
              </a>
            </div>
          </div>
        )}

        {/* Day Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 'var(--space-sm)',
        }}>
          {dayNum > 1 ? (
            <Link
              to={`/day/${dayNum - 1}`}
              style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', textDecoration: 'none' }}
            >
              ← Day {dayNum - 1}
            </Link>
          ) : <span />}
          {dayNum < 60 ? (
            <Link
              to={`/day/${dayNum + 1}`}
              style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', textDecoration: 'none' }}
            >
              Day {dayNum + 1} →
            </Link>
          ) : <span />}
        </div>
      </div>
    </Layout>
  );
}

export default DayChallenge;
