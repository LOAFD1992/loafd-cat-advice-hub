import type { Metadata } from 'next'
import Link from 'next/link'
import { clusters } from '@/data/clusters'
import { allArticles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'

export const metadata: Metadata = {
  title: "Happy Cat Hub | UK Cat Wellbeing Advice by LOAFD",
  description: "The UK's most comprehensive guide to cat stress, anxiety, and behaviour problems. Expert-informed advice to help your cat feel calm, settled, and at home.",
}

const featuredSlugs = [
  'signs-of-stress-in-cats',
  'cat-peeing-outside-litter-tray',
  'how-to-calm-a-stressed-cat',
  'introducing-new-cat-to-resident-cat',
  'cat-scared-of-fireworks',
  'multi-cat-household-problems',
]

const quickLinks = [
  { label: 'My cat seems stressed', sub: 'Signs, causes, and solutions', href: '/cat-stress-anxiety/signs-of-stress-in-cats' },
  { label: 'Litter tray problems', sub: 'Medical and behavioural causes', href: '/litter-tray-problems/cat-peeing-outside-litter-tray' },
  { label: 'Cats fighting at home', sub: 'Restore peace in a multi-cat house', href: '/cat-fighting-multi-cat-homes/cats-fighting-each-other' },
  { label: 'Getting a new cat', sub: 'Step-by-step introduction guides', href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat' },
  { label: 'Moving house', sub: 'Before, during, and after', href: '/life-changes/moving-house-with-a-cat' },
  { label: 'Fireworks and loud noises', sub: 'Bonfire Night survival guide', href: '/loud-noises-fireworks-travel/cat-scared-of-fireworks' },
  { label: 'Scratching furniture', sub: 'Redirect without stress', href: '/scratching-destructive-behaviour/how-to-stop-cat-scratching-furniture' },
  { label: 'Calming diffusers', sub: 'Honest product comparisons', href: '/cat-calming-solutions/cat-calming-diffusers-guide' },
]

export default function HomePage() {
  const featured = featuredSlugs
    .map(s => allArticles.find(a => a.slug === s))
    .filter(Boolean) as typeof allArticles

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F8F6F2', borderBottom: '1px solid #E4E1DA' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 24px 64px' }}>
          <div style={{ maxWidth: '640px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              backgroundColor: '#EBF0EC', border: '1px solid #C8D8CA',
              borderRadius: '100px', padding: '4px 12px',
              fontSize: '0.75rem', fontWeight: 500, color: '#1B3A2A',
              letterSpacing: '0.02em',
              marginBottom: '24px',
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2E5C42' }} />
              UK cat wellbeing advice by LOAFD
            </div>
            <h1 style={{
              fontSize: 'clamp(2rem, 4vw, 2.875rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: '#111111',
              marginBottom: '20px',
            }}>
              Help your cat feel<br />calm, settled, and at home.
            </h1>
            <p style={{
              fontSize: '1.0625rem',
              color: '#5C5C5C',
              lineHeight: 1.7,
              marginBottom: '32px',
              maxWidth: '520px',
            }}>
              Evidence-informed guidance for stressed, anxious, and unsettled cats. Written in plain English for UK cat owners.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/advice-hub" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                backgroundColor: '#1B3A2A', color: '#FFFFFF',
                padding: '12px 22px', borderRadius: '8px',
                fontWeight: 500, fontSize: '0.9375rem', textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}>
                Browse all articles
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/calm-cat-quiz" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                backgroundColor: '#FFFFFF', color: '#111111',
                padding: '12px 22px', borderRadius: '8px',
                fontWeight: 500, fontSize: '0.9375rem', textDecoration: 'none',
                border: '1.5px solid #E4E1DA', letterSpacing: '-0.01em',
              }}>
                Find my advice
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick-find ────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E4E1DA' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
          <p style={{
            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '20px',
          }}>
            Common situations
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '8px',
          }}>
            {quickLinks.map(l => (
              <Link key={l.href} href={l.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'flex-start', gap: '12px',
                  padding: '14px 16px',
                  backgroundColor: '#FAFAF8',
                  border: '1px solid #EEECE8',
                  borderRadius: '8px',
                  transition: 'border-color 0.15s, background-color 0.15s',
                  cursor: 'pointer',
                }}
                                  >
                  <div style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    backgroundColor: '#2E5C42', flexShrink: 0, marginTop: '6px',
                  }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#111111', lineHeight: 1.3 }}>
                      {l.label}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#9A9A9A', marginTop: '2px' }}>
                      {l.sub}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured articles ─────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '56px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            marginBottom: '28px', flexWrap: 'wrap', gap: '8px',
          }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '4px' }}>
                Start here
              </p>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, color: '#111111', letterSpacing: '-0.02em', margin: 0 }}>
                Most-read articles
              </h2>
            </div>
            <Link href="/advice-hub" style={{
              fontSize: '0.875rem', fontWeight: 500, color: '#2E5C42', textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: '4px',
            }}>
              View all articles
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '12px' }}>
            {featured.map(a => (
              <ArticleCard key={a.slug} article={a} showCluster />
            ))}
          </div>
        </div>
      </section>

      {/* ── Topic clusters ────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F8F6F2', borderTop: '1px solid #E4E1DA', borderBottom: '1px solid #E4E1DA', padding: '56px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '4px' }}>
              All topics
            </p>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 700, color: '#111111', letterSpacing: '-0.02em', margin: 0 }}>
              Browse by category
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '8px' }}>
            {clusters.map(c => (
              <Link key={c.slug} href={`/${c.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E4E1DA',
                  borderRadius: '10px',
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'box-shadow 0.2s, border-color 0.2s',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                }}
                                  >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#111111', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
                      {c.name}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#9A9A9A', margin: '0 0 10px', lineHeight: 1.5 }}>
                      {c.articles.length} articles
                    </p>
                    <span style={{
                      fontSize: '0.75rem', fontWeight: 500, color: '#2E5C42',
                      display: 'flex', alignItems: 'center', gap: '4px',
                    }}>
                      Explore
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOAFD mention ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '56px 24px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{
            backgroundColor: '#F8F6F2',
            border: '1px solid #E4E1DA',
            borderRadius: '12px',
            padding: '36px 40px',
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '16px',
            }}>
              About this site
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111111', marginBottom: '12px', letterSpacing: '-0.02em' }}>
              Happy Cat Hub is a LOAFD resource
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#5C5C5C', lineHeight: 1.75, marginBottom: '10px' }}>
              LOAFD makes science-backed products to help stressed cats feel calm. Happy Cat Hub is our free advice library — built for cat owners who want clear, trustworthy guidance, whether or not they use our products.
            </p>
            <p style={{ fontSize: '0.9rem', color: '#5C5C5C', lineHeight: 1.75, marginBottom: '24px' }}>
              We always recommend a vet first. We always prioritise environmental changes over product purchases. Where LOAFD might be relevant, we say so clearly and without pressure.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="https://www.getloafd.com" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                backgroundColor: '#1B3A2A', color: '#FFFFFF',
                padding: '10px 20px', borderRadius: '7px',
                fontWeight: 500, fontSize: '0.875rem', textDecoration: 'none',
              }}>
                Visit LOAFD.com
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <Link href="/cat-calming-solutions/loafd-calm-cat-support" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                backgroundColor: 'transparent', color: '#1B3A2A',
                padding: '10px 20px', borderRadius: '7px',
                fontWeight: 500, fontSize: '0.875rem', textDecoration: 'none',
                border: '1.5px solid #C8D8CA',
              }}>
                Our approach
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ───────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F8F6F2', borderTop: '1px solid #E4E1DA', padding: '40px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
          }}>
            {[
              { label: 'UK-focused', detail: 'Written for British cat owners — UK spelling, context, and product references throughout.' },
              { label: 'Vet-aware', detail: 'Clear medical disclaimers and urgent vet guidance wherever symptoms could indicate illness.' },
              { label: 'Evidence-informed', detail: 'Content draws on established feline behaviour research and recognised best practice.' },
              { label: 'Always free', detail: 'No paywalls, no subscriptions. Comprehensive advice, accessible to every cat owner.' },
            ].map(t => (
              <div key={t.label}>
                <div style={{
                  width: '32px', height: '2px',
                  backgroundColor: '#1B3A2A',
                  marginBottom: '12px',
                  borderRadius: '2px',
                }} />
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#111111', marginBottom: '6px', letterSpacing: '-0.01em' }}>
                  {t.label}
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#7A7A7A', lineHeight: 1.6 }}>
                  {t.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
