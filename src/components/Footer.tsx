'use client'

import Link from 'next/link'
import { clusters } from '@/data/clusters'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#2C3E35', color: '#C8D8CA', marginTop: '5rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🐱</span>
              <div>
                <div style={{ color: 'white', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1.1rem' }}>Happy Cat Hub</div>
                <div style={{ fontSize: '0.65rem', color: '#6B8F71', letterSpacing: '0.05em', textTransform: 'uppercase' }}>by LOAFD</div>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: '#A8C0AA' }}>
              The UK&rsquo;s most comprehensive guide to calmer, happier cats. Evidence-aware advice written for real cat owners.
            </p>
            <p style={{ fontSize: '0.75rem', marginTop: '1rem', color: '#7A9A7E' }}>
              Part of the LOAFD family &mdash; helping cats feel at home.
            </p>
          </div>

          {/* Topics */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Topics
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {clusters.slice(0, 5).map(c => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} style={{ color: '#A8C0AA', textDecoration: 'none', fontSize: '0.875rem' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#A8C0AA')}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              More Topics
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {clusters.slice(5).map(c => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} style={{ color: '#A8C0AA', textDecoration: 'none', fontSize: '0.875rem' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#A8C0AA')}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {[
                { href: '/advice-hub', label: 'All Articles' },
                { href: '/calm-cat-quiz', label: 'Find My Advice' },
                { href: '/cat-calming-solutions/loafd-calm-cat-support', label: 'About LOAFD' },
                { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress' },
                { href: '/litter-tray-problems/cat-peeing-outside-litter-tray', label: 'Litter Tray Help' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} style={{ color: '#A8C0AA', textDecoration: 'none', fontSize: '0.875rem' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#A8C0AA')}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{ borderTop: '1px solid #3D5C43', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: '#7A9A7E', lineHeight: 1.7, maxWidth: '800px' }}>
            <strong style={{ color: '#A8C0AA' }}>Important:</strong> The information on Happy Cat Hub is for educational purposes and does not replace veterinary advice.
            If your cat is showing signs of illness, pain, changes in urination, or any urgent concern, please contact your vet promptly.
            Always consult a qualified veterinary professional before making changes to your cat&rsquo;s medical care or treatment.
          </p>
        </div>

        <div style={{ borderTop: '1px solid #3D5C43', paddingTop: '1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <p style={{ fontSize: '0.75rem', color: '#7A9A7E', margin: 0 }}>
            &copy; {new Date().getFullYear()} LOAFD. Happy Cat Hub. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {[
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
              { href: '/sitemap.xml', label: 'Sitemap' },
            ].map(link => (
              <Link key={link.href} href={link.href} style={{ fontSize: '0.75rem', color: '#7A9A7E', textDecoration: 'none' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
