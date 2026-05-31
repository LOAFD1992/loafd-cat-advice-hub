'use client'

import Link from 'next/link'
import { clusters } from '@/data/clusters'

const col1 = clusters.slice(0, 5)
const col2 = clusters.slice(5)

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#111111', color: '#A8A8A8' }}>
      {/* Main footer body */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px 32px' }}>

          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '28px', height: '28px',
                backgroundColor: '#2E5C42',
                borderRadius: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2C5 2 3 4.5 3 7c0 1.5.6 2.8 1.5 3.7L4 13h8l-.5-2.3C12.4 9.8 13 8.5 13 7c0-2.5-2-5-5-5z" fill="white" fillOpacity="0.8"/>
                </svg>
              </div>
              <div>
                <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: '0.9375rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  Happy Cat Hub
                </div>
                <div style={{ fontSize: '0.625rem', fontWeight: 500, color: '#5C5C5C', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  by LOAFD
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.8125rem', lineHeight: 1.7, color: '#7A7A7A', marginBottom: '16px' }}>
              The UK&rsquo;s most comprehensive free guide to calmer, happier cats. Expert-informed. Always free.
            </p>
            <a
              href="https://www.getloafd.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                fontSize: '0.8125rem', fontWeight: 500,
                color: '#FFFFFF',
                backgroundColor: '#1B3A2A',
                padding: '8px 14px',
                borderRadius: '6px',
                textDecoration: 'none',
              }}
            >
              Visit LOAFD.com
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Topic columns */}
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5C5C5C', marginBottom: '14px' }}>
              Topics
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {col1.map(c => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} style={{ fontSize: '0.8125rem', color: '#7A7A7A', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7A7A7A'}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5C5C5C', marginBottom: '14px' }}>
              More Topics
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {col2.map(c => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} style={{ fontSize: '0.8125rem', color: '#7A7A7A', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7A7A7A'}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5C5C5C', marginBottom: '14px' }}>
              Quick Links
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {[
                { href: '/advice-hub', label: 'All Articles' },
                { href: '/calm-cat-quiz', label: 'Find My Advice' },
                { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress' },
                { href: '/litter-tray-problems/cat-peeing-outside-litter-tray', label: 'Litter Tray Help' },
                { href: '/cat-calming-solutions/feliway-review-uk', label: 'Feliway Review' },
                { href: '/cat-calming-solutions/loafd-calm-cat-support', label: 'About LOAFD' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: '0.8125rem', color: '#7A7A7A', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7A7A7A'}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{ borderTop: '1px solid #222222', marginTop: '40px', paddingTop: '24px' }}>
          <p style={{ fontSize: '0.75rem', color: '#555555', lineHeight: 1.7, maxWidth: '820px' }}>
            <strong style={{ color: '#888888' }}>Medical disclaimer:</strong> Content on Happy Cat Hub is for general educational purposes only and does not constitute veterinary advice. Always consult a qualified veterinary professional if your cat is unwell, in pain, or showing sudden behavioural changes. If your cat is straining to urinate or you suspect a urinary blockage, seek emergency veterinary care immediately.
          </p>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid #1E1E1E',
          marginTop: '20px',
          paddingTop: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}>
          <p style={{ fontSize: '0.75rem', color: '#444444', margin: 0 }}>
            &copy; {new Date().getFullYear()} LOAFD Ltd. Happy Cat Hub. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {[
              { href: 'https://www.getloafd.com', label: 'LOAFD.com' },
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
            ].map(l => (
              <a key={l.href} href={l.href} style={{ fontSize: '0.75rem', color: '#444444', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#888888'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#444444'}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
