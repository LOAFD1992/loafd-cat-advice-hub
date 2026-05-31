import Link from 'next/link'

interface Crumb {
  label: string
  href?: string
}

interface Props {
  crumbs: Crumb[]
}

export default function Breadcrumb({ crumbs }: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `https://happycathub.co.uk${c.href}` } : {}),
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" style={{ marginBottom: '1rem' }}>
        <ol style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8rem', color: '#7A9A7E' }}>
          <li>
            <Link href="/" style={{ color: '#6B8F71', textDecoration: 'none' }}>Home</Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span aria-hidden>›</span>
              {c.href ? (
                <Link href={c.href} style={{ color: '#6B8F71', textDecoration: 'none' }}>{c.label}</Link>
              ) : (
                <span style={{ color: '#5A6B61' }}>{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
