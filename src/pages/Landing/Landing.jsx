import { Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import heroImg from '../../assets/hero-landing.png';
import { days, stats } from '../../data/mockData';
import './Landing.css';

/**
 * Landing — the "/" route.
 * Introduces the ABTalks 60-Day Coding Challenge to new students.
 */
function Landing() {
  // Consume the shared data source so all pages show the same challenge info
  const todayChallenge = days.find(d => d.status === 'today');
  const progressPct = stats.completionPercentage; // 20%
  const currentDay = stats.currentDay;             // 12
  const totalDays = 60;

  return (
    <Layout>
      <div className="landing-page">
        {/* ── HERO ── */}
        <section className="land-hero">
          <span className="land-hero-badge">🚀 60-Day Coding Challenge</span>

          <h1 className="land-hero-title">
            Build for<br />60 days. Prove<br />your work.
          </h1>

          <p className="land-hero-desc">
            A daily coding challenge for Indian college students. Ship code,
            build in public, and create visible proof of your skills.
          </p>

          <div className="land-hero-actions">
            <Link to="/dashboard" className="land-btn-primary">
              Start the Challenge →
            </Link>
            <a href="#how-it-works" className="land-link-secondary">
              See how it works ↓
            </a>
          </div>

          <img
            src={heroImg}
            alt="Coding challenge illustration with laptop and colorful shapes"
            className="land-hero-image"
          />
        </section>

        {/* ── STATS BAR ── */}
        <div className="land-card land-stats">
          <div className="land-stat">
            <div className="land-stat-top">
              <span className="land-stat-value">60</span>
            </div>
            <span className="land-stat-label">Days</span>
          </div>
          <div className="land-stat">
            <div className="land-stat-top">
              <span className="land-stat-value">5</span>
            </div>
            <span className="land-stat-label">Tracks</span>
          </div>
          <div className="land-stat">
            <div className="land-stat-top">
              <svg className="land-stat-icon-svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
            <span className="land-stat-label">GitHub Proof</span>
          </div>
          <div className="land-stat">
            <div className="land-stat-top">
              <svg className="land-stat-icon-svg linkedin-icon" viewBox="0 0 24 24" width="24" height="24" fill="#0A66C2">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.77a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/>
              </svg>
            </div>
            <span className="land-stat-label">LinkedIn Posts</span>
          </div>
        </div>

        {/* ── THE 60-DAY JOURNEY ── */}
        <section>
          <h2 className="land-section-title">The 60-Day Journey</h2>
          <p className="land-section-desc">
            From your first commit to a portfolio that speaks for itself.
          </p>

          <div className="land-journey-scroll">
            <div className="land-journey-card">
              <span className="land-journey-day">Day 01</span>
              <span className="land-journey-title">Start</span>
              <span className="land-journey-desc">
                Set up your environment and make your first commit.
              </span>
            </div>
            <div className="land-journey-card">
              <span className="land-journey-day">Day 15</span>
              <span className="land-journey-title">Build consistency</span>
              <span className="land-journey-desc">
                You have a real streak going — keep the momentum.
              </span>
            </div>
            <div className="land-journey-card">
              <span className="land-journey-day">Day 30</span>
              <span className="land-journey-title">Find your rhythm</span>
              <span className="land-journey-desc">
                Halfway there! GitHub green squares are growing.
              </span>
            </div>
            <div className="land-journey-card">
              <span className="land-journey-day">Day 60</span>
              <span className="land-journey-title">Ship it</span>
              <span className="land-journey-desc">
                60 days of proof. Your portfolio speaks for itself.
              </span>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how-it-works">
          <h2 className="land-section-title">How It Works</h2>

          <div className="land-steps">
            <div className="land-step">
              <div className="land-step-number">01</div>
              <div className="land-step-content">
                <span className="land-step-title">Choose your track</span>
                <span className="land-step-desc">
                  Pick from web, mobile, AI/ML, DevOps, or competitive programming.
                </span>
              </div>
            </div>
            <div className="land-step">
              <div className="land-step-number">02</div>
              <div className="land-step-content">
                <span className="land-step-title">Build something every day</span>
                <span className="land-step-desc">
                  Follow daily challenges designed to push your skills forward.
                </span>
              </div>
            </div>
            <div className="land-step">
              <div className="land-step-number">03</div>
              <div className="land-step-content">
                <span className="land-step-title">Commit your work</span>
                <span className="land-step-desc">
                  Push your code to GitHub. Every day counts as proof of work.
                </span>
              </div>
            </div>
            <div className="land-step">
              <div className="land-step-number">04</div>
              <div className="land-step-content">
                <span className="land-step-title">Share your progress</span>
                <span className="land-step-desc">
                  Post your daily update on LinkedIn. Build visibility while you learn.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY ABTALKS ── */}
        <section>
          <h2 className="land-section-title">Why ABTalks?</h2>

          <div className="land-benefits-grid">
            <div className="land-benefit">
              <span className="land-benefit-icon">🛠️</span>
              <span className="land-benefit-title">Build</span>
              <span className="land-benefit-desc">
                Turn ideas into real projects.
              </span>
            </div>
            <div className="land-benefit">
              <span className="land-benefit-icon">🔥</span>
              <span className="land-benefit-title">Consistency</span>
              <span className="land-benefit-desc">
                Build a daily coding habit.
              </span>
            </div>
            <div className="land-benefit">
              <span className="land-benefit-icon">✅</span>
              <span className="land-benefit-title">Proof</span>
              <span className="land-benefit-desc">
                Create visible GitHub activity.
              </span>
            </div>
            <div className="land-benefit">
              <span className="land-benefit-icon">👀</span>
              <span className="land-benefit-title">Visibility</span>
              <span className="land-benefit-desc">
                Share your journey on LinkedIn.
              </span>
            </div>
            <div className="land-benefit land-benefit-full">
              <span className="land-benefit-icon">💼</span>
              <span className="land-benefit-title">Portfolio</span>
              <span className="land-benefit-desc">
                Finish with 60 days of real proof of work.
              </span>
            </div>
          </div>
        </section>

        {/* ── DAILY CHALLENGE CARD (reference-inspired) ── */}
        {todayChallenge && (
          <div className="land-daily-challenge">
            {/* Left: text content */}
            <div className="land-dc-content">
              <div className="land-dc-badges">
                <span className="land-pill land-dc-day-pill">DAY {todayChallenge.dayNumber}</span>
                <span className="land-pill land-pill-accent">TODAY</span>
              </div>
              <h2 className="land-dc-heading">
                Daily<br />challenge
              </h2>
              <p className="land-dc-sub">Build something today.</p>
              <p className="land-dc-title">{todayChallenge.title}</p>
              <Link to={`/day/${todayChallenge.dayNumber}`} className="land-dc-cta">
                Start now →
              </Link>
            </div>

            {/* Right: illustration */}
            <div className="land-dc-visual" aria-hidden="true">
              <img
                src={heroImg}
                alt=""
                className="land-dc-img"
              />
            </div>

            {/* Bottom: progress strip */}
            <div className="land-dc-progress">
              <div className="land-dc-progress-bar">
                <div
                  className="land-dc-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="land-dc-progress-meta">
                <span>{currentDay} / {totalDays} days</span>
                <span className="land-dc-pct">{progressPct}%</span>
              </div>
            </div>
          </div>
        )}

        {/* ── FINAL CTA ── */}
        <section className="land-cta">
          <span className="land-cta-icon">🚀</span>
          <h2 className="land-cta-title">
            Your next 60 days<br />can become your best<br />proof of work.
          </h2>
          <p className="land-cta-desc">
            Join the challenge. Build daily. Show what you can do.
          </p>
          <Link to="/dashboard" className="land-btn-primary">
            Start Building →
          </Link>
        </section>
      </div>
    </Layout>
  );
}

export default Landing;
