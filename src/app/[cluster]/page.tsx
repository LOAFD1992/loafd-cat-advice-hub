import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { clusters, getCluster } from '@/data/clusters'
import { allArticles, getArticlesByCluster } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import Breadcrumb from '@/components/Breadcrumb'

interface Props { params: Promise<{ cluster: string }> }

export async function generateStaticParams() {
  return clusters.map(c => ({ cluster: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cluster: slug } = await params
  const cluster = getCluster(slug)
  if (!cluster) return {}
  return { title: cluster.metaTitle, description: cluster.metaDescription }
}

export default async function ClusterPage({ params }: Props) {
  const { cluster: clusterSlug } = await params
  const cluster = getCluster(clusterSlug)
  if (!cluster) notFound()

  const articles = getArticlesByCluster(clusterSlug)
  const related = clusters.filter(c => c.slug !== clusterSlug).slice(0, 4)

  return (
    <>
      {/* Cluster header */}
      <div style={{ backgroundColor: '#F8F6F2', borderBottom: '1px solid #E4E1DA', padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Breadcrumb crumbs={[{ label: cluster.name }]} />
          <div style={{ maxWidth: '640px' }}>
            <span style={{
              display: 'inline-block',
              fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.07em',
              textTransform: 'uppercase', color: '#2E5C42',
              backgroundColor: '#EBF0EC', padding: '3px 10px',
              borderRadius: '4px', marginBottom: '14px',
            }}>
              Topic guide
            </span>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.125rem)', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: '10px', lineHeight: 1.2 }}>
              {cluster.name}
            </h1>
            <p style={{ color: '#5C5C5C', fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '0' }}>
              {cluster.description}
            </p>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '0.8125rem', color: '#9A9A9A' }}>
            {articles.length} article{articles.length !== 1 ? 's' : ''} in this topic
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '12px', marginBottom: '48px' }}>
          {articles.map(a => (
            <ArticleCard key={a.slug} article={a} showCluster={false} />
          ))}
        </div>

        {/* Related topics */}
        <div style={{ borderTop: '1px solid #EEECE8', paddingTop: '32px' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '16px' }}>
            Related topics
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '8px', marginBottom: '24px' }}>
            {related.map(c => (
              <Link key={c.slug} href={`/${c.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  padding: '14px 16px',
                  backgroundColor: '#F8F6F2',
                  border: '1px solid #E4E1DA',
                  borderRadius: '8px',
                  transition: 'border-color 0.15s',
                }}
                                  >
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#111111', marginBottom: '2px' }}>{c.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#9A9A9A' }}>{c.articles.length} articles</div>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/advice-hub" style={{ fontSize: '0.875rem', fontWeight: 500, color: '#2E5C42', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            All articles
          </Link>
        </div>
      </div>
    </>
  )
}
