'use client'

import Link from 'next/link'
import { useState } from 'react'
import { clusters } from '@/data/clusters'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/advice-hub', label: 'Advice' },
  { href: '/calm-cat-quiz', label: 'Find My Advice' },
]

export default function Header() {
  const [topicsOpen, setTopicsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={{
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E4E1DA',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{
            width: '28px', height: '28px',
            backgroundColor: '#1B3A2A',
            borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5 2 3 4.5 3 7c0 1.5.6 2.8 1.5 3.7L4 13h8l-.5-2.3C12.4 9.8 13 8.5 13 7c0-2.5-2-5-5-5z" fill="white" fillOpacity="0.9"/>
              <circle cx="6" cy="7" r="1" fill="#1B3A2A"/>
              <circle cx="10" cy="7" r="1" fill="#1B3A2A"/>
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '0.9375rem',
              color: '#111111',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}>
              Happy Cat Hub
            </div>
            <div style={{
              fontSize: '0.625rem',
              fontWeight: 500,
              color: '#9A9A9A',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}>
              by LOAFD
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} style={{
              padding: '6px 12px',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#5C5C5C',
              textDecoration: 'none',
              borderRadius: '6px',
              transition: 'color 0.15s, background 0.15s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#111111'
                ;(e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#F2EFE9'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#5C5C5C'
                ;(e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Topics dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setTopicsOpen(!topicsOpen)}
              style={{
                padding: '6px 12px',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#5C5C5C',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.color = '#111111'
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F2EFE9'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.color = '#5C5C5C'
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
              }}
            >
              Topics
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition: 'transform 0.15s', transform: topicsOpen ? 'rotate(180deg)' : 'none' }}>
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {topicsOpen && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={() => setTopicsOpen(false)} />
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '520px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E4E1DA',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
                  padding: '12px',
                  zIndex: 50,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '2px',
                }}>
                  {clusters.map(c => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      onClick={() => setTopicsOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        transition: 'background 0.12s',
                      }}
                      onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#F8F6F2'}
                      onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'}
                    >
                      <div style={{
                        width: '32px', height: '32px',
                        backgroundColor: '#F2EFE9',
                        borderRadius: '6px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="8" r="6" stroke="#5C5C5C" strokeWidth="1.5"/>
                        </svg>
                      </div>
                      <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: '#111111', lineHeight: 1.3 }}>
                        {c.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <div style={{ width: '1px', height: '20px', backgroundColor: '#E4E1DA', margin: '0 8px' }} />

          <a
            href="https://www.getloafd.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '6px 14px',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#FFFFFF',
              backgroundColor: '#1B3A2A',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'background 0.15s',
              letterSpacing: '-0.01em',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#2E5C42'}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#1B3A2A'}
          >
            LOAFD.com
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          aria-label="Menu"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '6px', color: '#111111', display: 'flex', alignItems: 'center',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen
              ? <><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></>
              : <><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></>
            }
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #E4E1DA',
          padding: '16px 24px 24px',
        }}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '10px 0',
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: '#111111',
                textDecoration: 'none',
                borderBottom: '1px solid #F2EFE9',
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ paddingTop: '8px', marginBottom: '4px', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A9A9A' }}>
            Topics
          </div>
          {clusters.map(c => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '9px 0',
                fontSize: '0.875rem',
                color: '#5C5C5C',
                textDecoration: 'none',
                borderBottom: '1px solid #F8F6F2',
              }}
            >
              {c.name}
            </Link>
          ))}
          <div style={{ marginTop: '16px' }}>
            <a
              href="https://www.getloafd.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                padding: '10px 20px',
                backgroundColor: '#1B3A2A',
                color: '#FFFFFF',
                borderRadius: '6px',
                fontWeight: 500,
                fontSize: '0.875rem',
                textDecoration: 'none',
              }}
            >
              Visit LOAFD.com
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 767px) { .desktop-nav { display: none !important; } }
      `}</style>
    </header>
  )
}
