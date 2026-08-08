import Layout from '../../components/Layout/Layout';

/**
 * Landing — the "/" route.
 * For students who have never heard of ABTalks.
 * 
 * TODO: Build the full landing page with:
 * - Hero section explaining the 60-day challenge
 * - How it works (3 steps)
 * - Track options
 * - Call-to-action to join
 * - Testimonials / social proof
 */
function Landing() {
  return (
    <Layout>
      <div style={{ textAlign: 'center', paddingTop: 'var(--space-2xl)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)' }}>
          🚀 ABTalks
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 'var(--space-sm)' }}>
          60-Day Coding Challenge for Indian College Students
        </p>
        <p style={{
          marginTop: 'var(--space-lg)',
          padding: 'var(--space-md)',
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-text-muted)',
        }}>
          📍 Landing page stub — ready for design
        </p>
      </div>
    </Layout>
  );
}

export default Landing;
