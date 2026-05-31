import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ maxWidth: '520px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{
        display: 'inline-block',
        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.07em',
        textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '16px',
      }}>
        404
      </div>
      <h1 style={{ fontSize: '1.625rem', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: '10px' }}>
        Page not found
      </h1>
      <p style={{ color: '#5C5C5C', marginBottom: '28px', lineHeight: 1.7, fontSize: '0.9375rem' }}>
        That page does not seem to exist. Try browsing our advice hub or use the article finder to locate what you need.
      </p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/" style={{
          backgroundColor: '#1B3A2A', color: '#FFFFFF',
          padding: '10px 20px', borderRadius: '7px',
          textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem',
        }}>
          Home
        </Link>
        <Link href="/advice-hub" style={{
          border: '1.5px solid #E4E1DA', color: '#111111',
          padding: '10px 20px', borderRadius: '7px',
          textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem',
        }}>
          All articles
        </Link>
      </div>
    </div>
  )
}
