import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { days } from '../../data/mockData';
import './DayChallenge.css';

/**
 * DayChallenge — the "/day/:dayNumber" route.
 * Shows a single challenge day with task details, checklist,
 * resources, and proof-of-work submission.
 */
function DayChallenge() {
  const { dayNumber } = useParams();
  const dayNum = parseInt(dayNumber, 10);
  const dayData = days.find(d => d.dayNumber === dayNum);

  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Understand the requirement', checked: false },
    { id: 2, text: 'Set up the project structure', checked: false },
    { id: 3, text: 'Implement the required functionality', checked: false },
    { id: 4, text: 'Test the result', checked: false },
    { id: 5, text: 'Push your code to GitHub', checked: false },
    { id: 6, text: 'Share your progress on LinkedIn', checked: false },
  ]);

  const [githubUrl, setGithubUrl] = useState('');
  const [commitUrl, setCommitUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const toggleCheck = (id) => {
    setChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  // Simple URL validation
  const isValidUrl = (url) => {
    if (!url.trim()) return false;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!githubUrl.trim()) {
      newErrors.githubUrl = 'GitHub repository URL is required';
    } else if (!isValidUrl(githubUrl)) {
      newErrors.githubUrl = 'Please enter a valid URL';
    }

    if (!commitUrl.trim()) {
      newErrors.commitUrl = 'Commit URL is required';
    } else if (!isValidUrl(commitUrl)) {
      newErrors.commitUrl = 'Please enter a valid URL';
    }

    if (!linkedinUrl.trim()) {
      newErrors.linkedinUrl = 'LinkedIn post URL is required';
    } else if (!isValidUrl(linkedinUrl)) {
      newErrors.linkedinUrl = 'Please enter a valid URL';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  // Handle invalid day
  if (!dayData) {
    return (
      <Layout>
        <div className="day-page">
          <div className="day-card" style={{ textAlign: 'center', padding: '48px 20px' }}>
            <h2 style={{ marginBottom: '8px' }}>Day not found</h2>
            <p style={{ marginBottom: '20px' }}>Day {dayNumber} doesn&apos;t exist in the 60-day challenge.</p>
            <Link to="/dashboard" className="day-submit-btn" style={{ textDecoration: 'none' }}>
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const statusConfig = {
    completed: { label: 'Completed ✅', className: 'completed' },
    missed: { label: 'Missed', className: 'missed' },
    today: { label: "Today's Challenge", className: 'today' },
    locked: { label: 'Locked 🔒', className: 'locked' },
  };
  const status = statusConfig[dayData.status] || statusConfig.locked;

  // "What You'll Build" items based on the challenge
  const buildItems = [
    { icon: '📝', text: 'A fully functional registration form with multiple input fields' },
    { icon: '✅', text: 'Client-side validation with real-time error messages' },
    { icon: '♿', text: 'Accessible form labels and keyboard navigation' },
    { icon: '🎨', text: 'Clean, responsive form styling' },
  ];

  const resources = [
    { icon: '📖', label: 'MDN Web Docs', url: '#' },
    { icon: '📺', label: 'Video Tutorial', url: '#' },
    { icon: '💻', label: 'Code Examples', url: '#' },
    { icon: '📝', label: 'Practice Problems', url: '#' },
  ];

  return (
    <Layout>
      <div className="day-page">
        {/* Back link */}
        <Link to="/dashboard" className="day-back">← Dashboard</Link>

        {/* Hero */}
        <div className="day-hero">
          <div className="day-hero-badges">
            <span className="day-pill">DAY {dayData.dayNumber}</span>
            <span className={`day-pill-status ${status.className}`}>{status.label}</span>
          </div>
          <h1 className="day-hero-title">{dayData.title}</h1>
          <p className="day-hero-desc">{dayData.description}</p>
          <div className="day-meta">
            <span>⏱ ~2 hours</span>
            <span>📊 Intermediate</span>
          </div>
        </div>

        {/* What You'll Build */}
        <div className="day-card day-build">
          <h2 className="day-section-title">What You&apos;ll Build</h2>
          <ul className="day-build-list">
            {buildItems.map((item, i) => (
              <li key={i}>
                <span className="day-build-icon">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Checklist / Goals */}
        <div className="day-card day-checklist">
          <h2 className="day-section-title">Goals</h2>
          {checklist.map(item => (
            <label key={item.id} className={`day-check-item ${item.checked ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleCheck(item.id)}
              />
              <span>{item.text}</span>
            </label>
          ))}
        </div>

        {/* Resources */}
        <div className="day-card">
          <h2 className="day-section-title">Resources</h2>
          <div className="day-resources-grid">
            {resources.map((r, i) => (
              <a key={i} href={r.url} className="day-resource-btn">
                <span>{r.icon}</span>
                <span>{r.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Proof of Work / Submission */}
        {!submitted ? (
          (dayData.status === 'today' || dayData.status === 'missed') && (
            <form className="day-card day-proof" onSubmit={handleSubmit} noValidate>
              <h2 className="day-section-title">Proof of Work</h2>

              {/* GitHub section */}
              <p className="day-proof-group-title">
                <span>🔗</span> GitHub
              </p>

              <div className="day-proof-field">
                <label>Repository URL</label>
                <input
                  type="url"
                  className={`day-proof-input ${errors.githubUrl ? 'input-error' : ''}`}
                  placeholder="https://github.com/you/repo"
                  value={githubUrl}
                  onChange={e => { setGithubUrl(e.target.value); setErrors(prev => ({ ...prev, githubUrl: '' })); }}
                />
                {errors.githubUrl && <p className="day-proof-error">{errors.githubUrl}</p>}
              </div>

              <div className="day-proof-field">
                <label>Commit URL</label>
                <input
                  type="url"
                  className={`day-proof-input ${errors.commitUrl ? 'input-error' : ''}`}
                  placeholder="https://github.com/you/repo/commit/..."
                  value={commitUrl}
                  onChange={e => { setCommitUrl(e.target.value); setErrors(prev => ({ ...prev, commitUrl: '' })); }}
                />
                {errors.commitUrl && <p className="day-proof-error">{errors.commitUrl}</p>}
              </div>

              {/* LinkedIn section */}
              <p className="day-proof-group-title">
                <span>💼</span> LinkedIn
              </p>

              <div className="day-proof-field">
                <label>Post URL</label>
                <input
                  type="url"
                  className={`day-proof-input ${errors.linkedinUrl ? 'input-error' : ''}`}
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={e => { setLinkedinUrl(e.target.value); setErrors(prev => ({ ...prev, linkedinUrl: '' })); }}
                />
                {errors.linkedinUrl && <p className="day-proof-error">{errors.linkedinUrl}</p>}
              </div>

              <button type="submit" className="day-submit-btn">Submit Proof →</button>
            </form>
          )
        ) : (
          <div className="day-card day-success">
            <div className="day-success-icon">🎉</div>
            <h2>Proof Submitted!</h2>
            <p>Great work completing Day {dayData.dayNumber}. Keep the streak alive!</p>
            <div className="day-success-checks">
              <div className="day-success-check">
                <span className="check-icon">✓</span>
                <span>GitHub proof received</span>
              </div>
              <div className="day-success-check">
                <span className="check-icon">✓</span>
                <span>LinkedIn proof received</span>
              </div>
              <div className="day-success-check">
                <span className="check-icon">✓</span>
                <span>Day {dayData.dayNumber} is complete</span>
              </div>
            </div>
            <Link to="/dashboard" className="day-submit-btn" style={{ textDecoration: 'none' }}>
              Back to Dashboard →
            </Link>
          </div>
        )}

        {/* Completed proof — for already-completed days */}
        {dayData.status === 'completed' && (
          <div className="day-card day-proof">
            <h2 className="day-section-title">Submitted Proof ✅</h2>
            <div className="day-proof-links">
              <a href={dayData.githubUrl || '#'} target="_blank" rel="noopener noreferrer" className="day-resource-btn">
                <span>🔗</span>
                <span>GitHub</span>
              </a>
              <a href={dayData.linkedinUrl || '#'} target="_blank" rel="noopener noreferrer" className="day-resource-btn">
                <span>🔗</span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        )}

        {/* Day Navigation */}
        <div className="day-nav">
          {dayNum > 1 ? (
            <Link to={`/day/${dayNum - 1}`} className="day-nav-link">← Day {dayNum - 1}</Link>
          ) : <span />}
          {dayNum < 60 ? (
            <Link to={`/day/${dayNum + 1}`} className="day-nav-link">Day {dayNum + 1} →</Link>
          ) : <span />}
        </div>
      </div>
    </Layout>
  );
}

export default DayChallenge;
