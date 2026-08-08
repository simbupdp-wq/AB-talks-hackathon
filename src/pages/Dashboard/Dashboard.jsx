import Layout from '../../components/Layout/Layout';
import StreakCounter from '../../components/StreakCounter/StreakCounter';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import DayCard from '../../components/DayCard/DayCard';
import AchievementBadge from '../../components/AchievementBadge/AchievementBadge';
import { student, streakData, days, achievements, stats } from '../../data/mockData';

/**
 * Dashboard — the "/dashboard" route.
 * Shows the student's challenge overview.
 * 
 * TODO: Polish the full dashboard with:
 * - Student profile card
 * - Streak visualization
 * - Progress chart
 * - Recent activity feed
 * - Achievement gallery
 * - Quick-access to today's challenge
 */
function Dashboard() {
  // Get the most recent days (last 5 completed + today)
  const recentDays = days.filter(d => d.status !== 'locked').slice(-6);

  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {/* Student greeting */}
        <div>
          <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)' }}>
            Hey, {student.name.split(' ')[0]} 👋
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
            {student.track} • {student.college}
          </p>
        </div>

        {/* Streak */}
        <StreakCounter
          currentStreak={streakData.currentStreak}
          longestStreak={streakData.longestStreak}
        />

        {/* Progress */}
        <ProgressBar
          completed={stats.completedDays}
          total={60}
          label="Challenge Progress"
        />

        {/* Recent Days */}
        <div>
          <h2 style={{
            fontSize: 'var(--font-size-md)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-sm)',
          }}>
            Recent Activity
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {recentDays.map(day => (
              <DayCard
                key={day.dayNumber}
                dayNumber={day.dayNumber}
                title={day.title}
                status={day.status}
              />
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h2 style={{
            fontSize: 'var(--font-size-md)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-sm)',
          }}>
            Achievements
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {achievements.slice(0, 4).map(ach => (
              <AchievementBadge
                key={ach.id}
                title={ach.title}
                description={ach.description}
                icon={ach.icon}
                isEarned={ach.isEarned}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
