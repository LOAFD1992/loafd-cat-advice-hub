import type { Metadata } from 'next'
import Link from 'next/link'
import { clusters } from '@/data/clusters'
import { allArticles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'

export const metadata: Metadata = {
  title: "Happy Cat Hub | UK's Complete Guide to Calmer, Happier Cats",
  description: "The UK's most comprehensive guide to cat stress, anxiety, and behaviour problems. Practical, expert-informed advice to help your cat feel safe, calm, and at home.",
}

const featuredSlugs = [
  'signs-of-stress-in-cats',
  'cat-peeing-outside-litter-tray',
  'introducing-new-cat-to-resident-cat',
  'cat-scared-of-fireworks',
  'how-to-calm-a-stressed-cat',
  'multi-cat-household-problems',
]

const quickLinkCards = [
  { emoji: '😰', label: 'My cat seems stressed', href: '/cat-stress-anxiety/signs-of-stress-in-cats', desc: 'Spot the signs early' },
  { emoji: '🚽', label: 'Litter tray problems', href: '/litter-tray-problems/cat-peeing-outside-litter-tray', desc: 'Medical vs behavioural causes' },
  { emoji: '🛋️', label: 'Scratching furniture', href: '/scratching-destructive-behaviour/how-to-stop-cat-scratching-furniture', desc: 'Redirect without stress' },
  { emoji: '⚔️', label: 'My cats are fighting', href: '/cat-fighting-multi-cat-homes/cats-fighting-each-other', desc: 'Restore peace at home' },
  { emoji: '🐱', label: 'Getting a new cat', href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat', desc: 'Step-by-step introductions' },
  { emoji: '🏠', label: 'Moving house', href: '/life-changes/moving-house-with-a-cat', desc: 'Before, during, and after' },
  { emoji: '🎆', label: 'Fireworks fear', href: '/loud-noises-fireworks-travel/cat-scared-of-fireworks', desc: 'Bonfire Night survival guide' },
  { emoji: '🌿', label: 'Calming products', href: '/cat-calming-solutions/cat-calming-diffusers-guide', desc: 'What actually works' },
]

export default function HomePage() {
  const featuredArticles = featuredSlugs
    .map(s => allArticles.find(a => a.slug === s))
    .filter(Boolean) as typeof allArticles

  return (
    <>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #2C3E35 0%, #3D5C43 50%, #4A6B50 100%)', color: 'white', padding: '4rem 1.5rem 5rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🐱</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.25rem', color: 'white' }}>
            Help Your Cat Feel Calm,<br />Safe, and at Home
          </h1>
          <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#C8D8CA', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            The UK&rsquo;s most comprehensive guide to understanding stressed, anxious, and unsettled cats &mdash; written for real cat owners, informed by experts.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/advice-hub" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              backgroundColor: 'white', color: '#2C3E35', padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'Georgia, serif'
            }}>
              Browse All Advice →
            </Link>
            <Link href="/calm-cat-quiz" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              border: '2px solid rgba(255,255,255,0.5)', color: 'white', padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem', fontWeight: 600, textDecoration: 'none', fontFamily: 'Georgia, serif'
            }}>
              Find My Advice ✨
            </Link>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#7A9A7E', marginTop: '1.5rem' }}>
            10 topic clusters &middot; 40+ articles &middot; UK-focused &middot; Always free
          </p>
        </div>
      </section>

      {/* Quick-find strip */}
      <section style={{ backgroundColor: '#F5F0E8', padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, color: '#5A6B61', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            What&rsquo;s bringing you here today?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {quickLinkCards.map(c => (
              <Link key={c.href} href={c.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  backgroundColor: 'white', border: '1px solid #E8E4DA', borderRadius: '0.75rem',
                  padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{c.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#2C3E35' }}>{c.label}</div>
                    <div style={{ fontSize: '0.75rem', color: '#7A9A7E' }}>{c.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured articles */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '3.5rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Start Here</h2>
          <Link href="/advice-hub" style={{ color: '#4A6B50', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>
            See all articles →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {featuredArticles.map(a => (
            <ArticleCard key={a.slug} article={a} showCluster />
          ))}
        </div>
      </section>

      {/* Topic clusters */}
      <section style={{ backgroundColor: '#F5F0E8', padding: '3.5rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Browse by Topic</h2>
            <p style={{ color: '#5A6B61', fontSize: '1rem' }}>Every major cat behaviour and welfare topic, in one place</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {clusters.map(c => (
              <Link key={c.slug} href={`/${c.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '2rem', lineHeight: 1 }}>{c.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem', color: '#2C3E35' }}>{c.name}</h3>
                    <p style={{ fontSize: '0.8rem', color: '#5A6B61', margin: 0, lineHeight: 1.5 }}>{c.description}</p>
                    <span style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.8rem', color: '#4A6B50', fontWeight: 600 }}>
                      {c.articles.length} articles →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LOAFD soft mention */}
      <section style={{ maxWidth: '800px', margin: '3.5rem auto', padding: '0 1.5rem' }}>
        <div style={{ backgroundColor: '#EDF3EE', border: '1px solid #C8D8CA', borderRadius: '1rem', padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🌿</div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: '#2C3E35' }}>
            Happy Cat Hub is brought to you by LOAFD
          </h2>
          <p style={{ color: '#5A6B61', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>
            LOAFD makes thoughtfully designed products to support cat wellbeing. But this site isn&rsquo;t a sales page &mdash; it&rsquo;s a genuine free resource for cat owners who want to understand and help their cats.
          </p>
          <p style={{ color: '#5A6B61', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            We&rsquo;ll always recommend a vet first. We&rsquo;ll always point you to the most important environmental changes before products. And where LOAFD might help, we&rsquo;ll say so clearly.
          </p>
          <Link href="/cat-calming-solutions/loafd-calm-cat-support" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            border: '2px solid #4A6B50', color: '#4A6B50', padding: '0.625rem 1.25rem',
            borderRadius: '0.5rem', fontWeight: 600, textDecoration: 'none', fontFamily: 'Georgia, serif', fontSize: '0.875rem'
          }}>
            Learn about LOAFD →
          </Link>
        </div>
      </section>

      {/* Trust strip */}
      <section style={{ backgroundColor: '#2C3E35', padding: '2.5rem 1.5rem', color: '#C8D8CA' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
            {[
              { icon: '🇬🇧', title: 'UK-focused', desc: 'Written for British cat owners with UK context, spelling, and examples' },
              { icon: '🩺', title: 'Vet-aware', desc: 'Clear disclaimers and vet guidance throughout — especially for medical symptoms' },
              { icon: '📚', title: 'Evidence-informed', desc: 'Content informed by established feline behaviour research and best practice' },
              { icon: '🆓', title: 'Always free', desc: 'Comprehensive, trustworthy advice — no paywalls, no subscriptions' },
            ].map(t => (
              <div key={t.title}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{t.icon}</div>
                <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.25rem', fontSize: '0.95rem' }}>{t.title}</div>
                <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
