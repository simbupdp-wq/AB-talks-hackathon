import { Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { student, streakData, days, achievements, stats, challengeConfig } from '../../data/mockData';
import './Dashboard.css';

function Dashboard() {
  const todayChallenge = days.find(d => d.status === 'today');
  const missedDay = days.find(d => d.status === 'missed');
  const hasMissedDay = !!missedDay;
  const currentDay = stats.currentDay;
  const percentage = stats.completionPercentage; // 20% = 12/60
  
  return (
    <Layout>
      <div className="dashboard-page">
        {/* 1. HEADER - greeting with avatar */}
        <div className="dash-header">
          <img src={student.avatarUrl} alt={student.name} className="dash-avatar" />
          <div>
            <h1>Hey, {student.name.split(' ')[0]} 👋</h1>
            <p className="dash-subtitle">{student.track} • Day {stats.currentDay}</p>
          </div>
        </div>

        {/* 2. STREAK CARD */}
        <div className="dash-card dash-streak">
          <div className="dash-streak-row">
            <div className="dash-streak-block">
              <span className="dash-streak-emoji">🔥</span>
              <span className="dash-streak-number">{streakData.currentStreak}</span>
              <span className="dash-streak-sub-label">Current Streak</span>
            </div>
            <div className="dash-streak-block">
              <span className="dash-streak-emoji">🏆</span>
              <span className="dash-streak-number">{streakData.longestStreak}</span>
              <span className="dash-streak-sub-label">Longest Streak</span>
            </div>
          </div>
        </div>

        {/* 3. MISSED DAY RECOVERY (if applicable) */}
        {hasMissedDay && missedDay && (
          <div className="dash-card dash-missed">
            <div className="dash-missed-icon">💛</div>
            <h3>You missed a day</h3>
            <p>Day {missedDay.dayNumber} ({missedDay.title}) — your progress is still here. Every day is a fresh start.</p>
            <Link to={`/day/${missedDay.dayNumber}`} className="dash-btn-outline">Review Day {missedDay.dayNumber} →</Link>
          </div>
        )}

        {/* 4. TODAY'S CHALLENGE */}
        {todayChallenge && (
          <div className="dash-card dash-today">
            <div className="dash-today-header">
              <span className="dash-pill">DAY {todayChallenge.dayNumber}</span>
              <span className="dash-pill dash-pill-accent">Today&apos;s challenge</span>
            </div>
            <h2 className="dash-today-title">{todayChallenge.title}</h2>
            <p className="dash-today-desc">{todayChallenge.description}</p>
            <div className="dash-today-meta">
              <span>⏱ ~2 hours</span>
              <span>📚 Intermediate</span>
            </div>
            <Link to={`/day/${todayChallenge.dayNumber}`} className="dash-btn-primary">
              Start Challenge →
            </Link>
          </div>
        )}

        {/* 5. PROGRESS */}
        <div className="dash-card dash-progress">
          <h3 className="dash-section-title">Your Progress</h3>
          <div className="dash-progress-bar-track">
            <div className="dash-progress-bar-fill" style={{ width: `${percentage}%` }} />
          </div>
          <div className="dash-progress-stats">
            <span>{stats.completedDays} completed · Day {currentDay} of {challengeConfig.totalDays}</span>
            <span className="dash-progress-pct">{percentage}%</span>
          </div>
          {todayChallenge && (
            <Link to={`/day/${todayChallenge.dayNumber}`} className="dash-btn-outline" style={{ marginTop: '8px' }}>
              View today&apos;s challenge →
            </Link>
          )}
        </div>

        {/* 6. ACHIEVEMENTS */}
        <div className="dash-achievements">
          <h3 className="dash-section-title">Achievements</h3>
          <div className="dash-achievements-grid">
            {achievements.slice(0, 6).map(ach => (
              <div key={ach.id} className={`dash-card dash-badge ${ach.isEarned ? 'earned' : 'locked'}`}>
                <span className="dash-badge-icon">{ach.icon}</span>
                <span className="dash-badge-title">{ach.title}</span>
                <span className="dash-badge-desc">{ach.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 7. STUDENT STANDING */}
        <div className="dash-card dash-standing">
          <h3 className="dash-section-title">Your Standing</h3>
          <div className="dash-standing-content">
            <div className="dash-standing-rank">
              <span className="dash-standing-number">#47</span>
              <span className="dash-standing-label">out of 2,340 students</span>
            </div>
            <div className="dash-standing-stat">
              <span>🏆 Top 2%</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
