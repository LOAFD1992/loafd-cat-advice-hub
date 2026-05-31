'use client'

import Link from 'next/link'

interface Crumb { label: string; href?: string }

export default function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://happycathub.co.uk' },
      ...crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: c.label,
        ...(c.href ? { item: `https://happycathub.co.uk${c.href}` } : {}),
      })),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" style={{ marginBottom: '24px' }}>
        <ol style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          fontSize: '0.8rem',
          color: '#9A9A9A',
          alignItems: 'center',
        }}>
          <li>
            <Link href="/" style={{ color: '#9A9A9A', textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#5C5C5C'}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#9A9A9A'}
            >
              Home
            </Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="M4 2l4 4-4 4" stroke="#CCCCCC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {c.href
                ? <Link href={c.href} style={{ color: '#9A9A9A', textDecoration: 'none' }}>{c.label}</Link>
                : <span style={{ color: '#5C5C5C' }}>{c.label}</span>
              }
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
