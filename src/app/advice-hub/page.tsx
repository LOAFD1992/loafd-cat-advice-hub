import type { Metadata } from 'next'
import Link from 'next/link'
import { clusters } from '@/data/clusters'
import { allArticles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Cat Advice Hub | All Articles & Guides',
  description: "Browse all our cat stress, behaviour, and wellbeing guides. 40+ articles covering every major topic — from litter tray problems to fireworks fear.",
}

export default function AdviceHubPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <Breadcrumb crumbs={[{ label: 'Advice Hub' }]} />

      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Cat Advice Hub</h1>
        <p style={{ color: '#5A6B61', fontSize: '1rem', maxWidth: '700px', lineHeight: 1.7 }}>
          Every article we&rsquo;ve written to help you understand and support your cat &mdash; organised by topic. Use the filters below to find what you need quickly.
        </p>
      </div>

      {clusters.map(cluster => {
        const articles = cluster.articles
          .map(slug => allArticles.find(a => a.slug === slug))
          .filter(Boolean) as typeof allArticles

        return (
          <section key={cluster.slug} style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{cluster.icon}</span>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{cluster.name}</h2>
              </div>
              <Link href={`/${cluster.slug}`} style={{ color: '#4A6B50', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                View all in topic →
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {articles.map(a => (
                <ArticleCard key={a.slug} article={a} showCluster={false} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
