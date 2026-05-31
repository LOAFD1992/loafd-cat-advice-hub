import type { Metadata } from 'next'
import Link from 'next/link'
import { clusters } from '@/data/clusters'
import { allArticles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'All Cat Advice Articles',
  description: "Browse all Happy Cat Hub articles — 40+ guides covering cat stress, behaviour, litter trays, introductions, and more. Free UK cat advice from LOAFD.",
}

export default function AdviceHubPage() {
  return (
    <>
      {/* Header */}
      <div style={{ backgroundColor: '#F8F6F2', borderBottom: '1px solid #E4E1DA', padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Breadcrumb crumbs={[{ label: 'Advice Hub' }]} />
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: '8px' }}>
            Cat Advice Hub
          </h1>
          <p style={{ color: '#5C5C5C', fontSize: '0.9375rem', maxWidth: '600px', lineHeight: 1.65 }}>
            Every article organised by topic. {allArticles.length} guides covering cat stress, behaviour, life changes, calming products, and more.
          </p>
        </div>
      </div>

      {/* Article clusters */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        {clusters.map((cluster, idx) => {
          const articles = cluster.articles
            .map(slug => allArticles.find(a => a.slug === slug))
            .filter(Boolean) as typeof allArticles

          return (
            <section key={cluster.slug} style={{ marginBottom: idx < clusters.length - 1 ? '48px' : 0 }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: '16px', flexWrap: 'wrap', gap: '8px',
                paddingBottom: '12px', borderBottom: '1px solid #EEECE8',
              }}>
                <div>
                  <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, margin: '0 0 2px', letterSpacing: '-0.015em' }}>
                    {cluster.name}
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: '#9A9A9A', margin: 0 }}>
                    {articles.length} articles
                  </p>
                </div>
                <Link href={`/${cluster.slug}`} style={{
                  fontSize: '0.8125rem', fontWeight: 500,
                  color: '#2E5C42', textDecoration: 'none',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  View topic page
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M2 5.5h7M6 2.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '10px' }}>
                {articles.map(a => (
                  <ArticleCard key={a.slug} article={a} showCluster={false} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
