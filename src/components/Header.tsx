'use client'

import Link from 'next/link'
import { useState } from 'react'
import { clusters } from '@/data/clusters'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [topicsOpen, setTopicsOpen] = useState(false)

  return (
    <header style={{ backgroundColor: 'white', borderBottom: '1px solid #E8E4DA', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem' }}>🐱</span>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1.125rem', color: '#2C3E35', lineHeight: 1.1 }}>
                Happy Cat Hub
              </div>
              <div style={{ fontSize: '0.65rem', color: '#6B8F71', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                by LOAFD
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }} className="desktop-nav">
            <Link href="/advice-hub" style={{ color: '#3A4E41', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>
              All Advice
            </Link>
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setTopicsOpen(!topicsOpen)}
                style={{ color: '#3A4E41', background: 'none', border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                Topics ▾
              </button>
              {topicsOpen && (
                <div style={{
                  position: 'absolute', top: '100%', left: '-1rem', marginTop: '0.5rem',
                  backgroundColor: 'white', border: '1px solid #E8E4DA', borderRadius: '0.75rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.12)', width: '280px', padding: '0.5rem',
                  zIndex: 100
                }}>
                  {clusters.map(c => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      onClick={() => setTopicsOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.75rem',
                        padding: '0.625rem 0.75rem', borderRadius: '0.5rem',
                        textDecoration: 'none', color: '#2C3E35', fontSize: '0.875rem'
                      }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F0E8')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <span style={{ fontSize: '1.1rem' }}>{c.icon}</span>
                      <span style={{ fontWeight: 500 }}>{c.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/cat-calming-solutions/loafd-calm-cat-support" style={{ color: '#3A4E41', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>
              About LOAFD
            </Link>
            <Link href="/calm-cat-quiz" className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1.125rem' }}>
              Find My Advice
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', color: '#2C3E35' }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ borderTop: '1px solid #E8E4DA', padding: '1rem 0', paddingBottom: '1.5rem' }}>
            <Link href="/advice-hub" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.625rem 0', color: '#2C3E35', textDecoration: 'none', fontWeight: 500 }}>
              All Advice
            </Link>
            <div style={{ padding: '0.75rem 0 0.25rem', fontSize: '0.75rem', fontWeight: 700, color: '#6B8F71', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Topics
            </div>
            {clusters.map(c => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                onClick={() => setMenuOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0', color: '#3A4E41', textDecoration: 'none', fontSize: '0.9rem' }}
              >
                <span>{c.icon}</span> {c.name}
              </Link>
            ))}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #E8E4DA' }}>
              <Link href="/calm-cat-quiz" className="btn-primary" style={{ display: 'inline-flex' }} onClick={() => setMenuOpen(false)}>
                Find My Advice →
              </Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </header>
  )
}
