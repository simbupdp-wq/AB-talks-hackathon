import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { days } from '../../data/mockData';
import './DayChallenge.css';

function DayChallenge() {
  const { dayNumber } = useParams();
  const dayNum = parseInt(dayNumber, 10);
  const dayData = days.find(d => d.dayNumber === dayNum);
  
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Understand the requirement', checked: false },
    { id: 2, text: 'Build the feature', checked: false },
    { id: 3, text: 'Test the result', checked: false },
    { id: 4, text: 'Push to GitHub', checked: false },
    { id: 5, text: 'Share progress on LinkedIn', checked: false },
  ]);
  
  const [githubUrl, setGithubUrl] = useState('');
  const [commitUrl, setCommitUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  const toggleCheck = (id) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Handle invalid day
  if (!dayData) {
    return (
      <Layout>
        <div className="day-page">
          <div className="day-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h1>Day not found</h1>
            <p>Day {dayNumber} doesn&apos;t exist in the 60-day challenge.</p>
            <Link to="/dashboard" className="day-back">← Back to Dashboard</Link>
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
          <div className="day-meta">
            <span>⏱ ~2 hours</span>
            <span>📊 Intermediate</span>
          </div>
        </div>
        
        {/* Task Description */}
        <div className="day-card day-task">
          <h2 className="day-section-title">Task Description</h2>
          <p className="day-task-text">{dayData.description}</p>
        </div>
        
        {/* Checklist */}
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
        <div className="day-card day-resources">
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
            <form className="day-card day-proof" onSubmit={handleSubmit}>
              <h2 className="day-section-title">Proof of Work</h2>
              
              <div className="day-proof-field">
                <label>GitHub Repository URL</label>
                <input
                  type="url"
                  className="day-proof-input"
                  placeholder="https://github.com/you/repo"
                  value={githubUrl}
                  onChange={e => setGithubUrl(e.target.value)}
                />
              </div>
              
              <div className="day-proof-field">
                <label>Commit URL</label>
                <input
                  type="url"
                  className="day-proof-input"
                  placeholder="https://github.com/you/repo/commit/..."
                  value={commitUrl}
                  onChange={e => setCommitUrl(e.target.value)}
                />
              </div>
              
              <div className="day-proof-field">
                <label>LinkedIn Post URL</label>
                <input
                  type="url"
                  className="day-proof-input"
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={e => setLinkedinUrl(e.target.value)}
                />
              </div>
              
              <button type="submit" className="day-submit-btn">Submit Proof →</button>
            </form>
          )
        ) : (
          <div className="day-card day-success">
            <div className="day-success-icon">🎉</div>
            <h2>Proof Submitted!</h2>
            <p>Great work completing Day {dayData.dayNumber}. Keep the streak alive!</p>
            <Link to="/dashboard" className="day-submit-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>Back to Dashboard →</Link>
          </div>
        )}
        
        {/* Completed proof */}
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
