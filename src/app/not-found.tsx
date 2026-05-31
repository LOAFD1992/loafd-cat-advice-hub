import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ maxWidth: '600px', margin: '5rem auto', padding: '0 1.5rem', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🐱</div>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>Page Not Found</h1>
      <p style={{ color: '#5A6B61', marginBottom: '2rem', lineHeight: 1.7 }}>
        That page seems to have wandered off somewhere quiet. Try browsing our advice hub or use the quiz to find what you need.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/" style={{
          backgroundColor: '#4A6B50', color: 'white', padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600
        }}>
          Go Home
        </Link>
        <Link href="/advice-hub" style={{
          border: '2px solid #4A6B50', color: '#4A6B50', padding: '0.625rem 1.25rem',
          borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600
        }}>
          All Articles
        </Link>
      </div>
    </div>
  )
}
