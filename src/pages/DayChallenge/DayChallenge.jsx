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

  // Dynamic build items based on the day's challenge
  const getBuildItems = (title) => {
    const map = {
      'Build a REST API': [
        { icon: '🖥️', text: 'Create an Express server with proper project structure' },
        { icon: '🔗', text: 'Define API endpoints with clean routing' },
        { icon: '✅', text: 'Add input validation and error handling middleware' },
        { icon: '🧪', text: 'Test all endpoints using Postman or Thunder Client' },
      ],
      'Forms & Validation': [
        { icon: '📝', text: 'A fully functional registration form with multiple input fields' },
        { icon: '✅', text: 'Client-side validation with real-time error messages' },
        { icon: '♿', text: 'Accessible form labels and keyboard navigation' },
        { icon: '🎨', text: 'Clean, responsive form styling' },
      ],
    };
    return map[title] || [
      { icon: '📝', text: 'Plan and design the feature' },
      { icon: '💻', text: 'Implement the required functionality' },
      { icon: '✅', text: 'Test the result locally' },
      { icon: '🚀', text: 'Push to GitHub and share on LinkedIn' },
    ];
  };

  // Dynamic goals based on challenge day
  const getGoals = (title) => {
    const map = {
      'Build a REST API': [
        { id: 1, text: 'Initialize Node.js project with npm init' },
        { id: 2, text: 'Install and configure Express' },
        { id: 3, text: 'Create GET and POST endpoints' },
        { id: 4, text: 'Add validation middleware' },
        { id: 5, text: 'Test all endpoints in Postman' },
        { id: 6, text: 'Push code to GitHub and post on LinkedIn' },
      ],
      'Forms & Validation': [
        { id: 1, text: 'Create the HTML form structure' },
        { id: 2, text: 'Add JavaScript validation logic' },
        { id: 3, text: 'Display meaningful error messages' },
        { id: 4, text: 'Ensure keyboard and screen reader accessibility' },
        { id: 5, text: 'Style with responsive CSS' },
        { id: 6, text: 'Push code to GitHub and post on LinkedIn' },
      ],
    };
    return map[title] || [
      { id: 1, text: 'Understand the day\'s requirement' },
      { id: 2, text: 'Set up the project structure' },
      { id: 3, text: 'Implement the required functionality' },
      { id: 4, text: 'Test the result' },
      { id: 5, text: 'Push your code to GitHub' },
      { id: 6, text: 'Share your progress on LinkedIn' },
    ];
  };

  // Dynamic resources based on challenge day
  const getResources = (title) => {
    const map = {
      'Build a REST API': [
        { icon: '📖', label: 'MDN: REST APIs', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Introduction', external: true },
        { icon: '📺', label: 'Express.js Guide', url: 'https://expressjs.com/en/guide/routing.html', external: true },
        { icon: '💻', label: 'REST API Crash Course', url: 'https://youtube.com', external: true },
        { icon: '🧪', label: 'Postman Docs', url: 'https://learning.postman.com/docs/getting-started/introduction/', external: true },
      ],
    };
    return map[title] || [
      { icon: '📖', label: 'MDN Web Docs', url: 'https://developer.mozilla.org', external: true },
      { icon: '📺', label: 'Video Tutorial', url: 'https://youtube.com', external: true },
      { icon: '💻', label: 'Code Examples', url: 'https://github.com', external: true },
      { icon: '📝', label: 'Practice Problems', url: 'https://leetcode.com', external: true },
    ];
  };

  const initialGoals = dayData ? getGoals(dayData.title).map(g => ({ ...g, checked: false })) : [];

  const [checklist, setChecklist] = useState(initialGoals);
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

  const buildItems = getBuildItems(dayData.title);
  const resources = getResources(dayData.title);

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
                <span className="day-build-icon" aria-hidden="true">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Checklist / Goals */}
        <div className="day-card day-checklist">
          <h2 className="day-section-title">Goals</h2>
          {checklist.map(item => (
            <label
              key={item.id}
              className={`day-check-item ${item.checked ? 'checked' : ''}`}
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleCheck(item.id)}
                className="day-check-input"
              />
              <span className="day-check-label">{item.text}</span>
            </label>
          ))}
        </div>

        {/* Resources */}
        <div className="day-card">
          <h2 className="day-section-title">Resources</h2>
          <div className="day-resources-grid">
            {resources.map((r, i) => (
              <a
                key={i}
                href={r.url}
                className="day-resource-btn"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  // Prevent any hash-based URL from causing scroll-to-top
                  if (r.url === '#') {
                    e.preventDefault();
                  }
                }}
              >
                <span aria-hidden="true">{r.icon}</span>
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
                <span aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign:'middle',marginRight:'6px'}}>
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </span>
                GitHub
              </p>

              <div className="day-proof-field">
                <label htmlFor="github-repo">Repository URL</label>
                <input
                  id="github-repo"
                  type="url"
                  className={`day-proof-input ${errors.githubUrl ? 'input-error' : ''}`}
                  placeholder="https://github.com/you/repo"
                  value={githubUrl}
                  onChange={e => { setGithubUrl(e.target.value); setErrors(prev => ({ ...prev, githubUrl: '' })); }}
                />
                {errors.githubUrl && <p className="day-proof-error" role="alert">{errors.githubUrl}</p>}
              </div>

              <div className="day-proof-field">
                <label htmlFor="commit-url">Commit URL</label>
                <input
                  id="commit-url"
                  type="url"
                  className={`day-proof-input ${errors.commitUrl ? 'input-error' : ''}`}
                  placeholder="https://github.com/you/repo/commit/..."
                  value={commitUrl}
                  onChange={e => { setCommitUrl(e.target.value); setErrors(prev => ({ ...prev, commitUrl: '' })); }}
                />
                {errors.commitUrl && <p className="day-proof-error" role="alert">{errors.commitUrl}</p>}
              </div>

              {/* LinkedIn section */}
              <p className="day-proof-group-title">
                <span aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2" style={{verticalAlign:'middle',marginRight:'6px'}}>
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.77a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/>
                  </svg>
                </span>
                LinkedIn
              </p>

              <div className="day-proof-field">
                <label htmlFor="linkedin-post">Post URL</label>
                <input
                  id="linkedin-post"
                  type="url"
                  className={`day-proof-input ${errors.linkedinUrl ? 'input-error' : ''}`}
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={e => { setLinkedinUrl(e.target.value); setErrors(prev => ({ ...prev, linkedinUrl: '' })); }}
                />
                {errors.linkedinUrl && <p className="day-proof-error" role="alert">{errors.linkedinUrl}</p>}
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
                <span className="check-icon" aria-hidden="true">✓</span>
                <span>GitHub proof received</span>
              </div>
              <div className="day-success-check">
                <span className="check-icon" aria-hidden="true">✓</span>
                <span>LinkedIn proof received</span>
              </div>
              <div className="day-success-check">
                <span className="check-icon" aria-hidden="true">✓</span>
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
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </a>
              <a href={dayData.linkedinUrl || '#'} target="_blank" rel="noopener noreferrer" className="day-resource-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.77a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/>
                </svg>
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
