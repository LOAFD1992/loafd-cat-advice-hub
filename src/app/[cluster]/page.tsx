import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { clusters, getCluster } from '@/data/clusters'
import { allArticles, getArticlesByCluster } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import Breadcrumb from '@/components/Breadcrumb'

interface Props {
  params: Promise<{ cluster: string }>
}

export async function generateStaticParams() {
  return clusters.map(c => ({ cluster: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cluster: clusterSlug } = await params
  const cluster = getCluster(clusterSlug)
  if (!cluster) return {}
  return {
    title: cluster.metaTitle,
    description: cluster.metaDescription,
  }
}

export default async function ClusterPage({ params }: Props) {
  const { cluster: clusterSlug } = await params
  const cluster = getCluster(clusterSlug)
  if (!cluster) notFound()

  const articles = getArticlesByCluster(clusterSlug)
  const otherClusters = clusters.filter(c => c.slug !== clusterSlug).slice(0, 4)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://happycathub.co.uk' },
      { '@type': 'ListItem', position: 2, name: cluster.name },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Cluster hero */}
      <div style={{ background: 'linear-gradient(135deg, #2C3E35, #4A6B50)', color: 'white', padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>{cluster.icon}</div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'white', marginBottom: '0.75rem' }}>
            {cluster.name}
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#C8D8CA', maxWidth: '600px', lineHeight: 1.7 }}>
            {cluster.description}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Breadcrumb crumbs={[{ label: cluster.name }]} />

        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>
            {articles.length} articles in this topic
          </h2>
          <p style={{ color: '#7A9A7E', fontSize: '0.875rem' }}>
            All the guidance you need for {cluster.name.toLowerCase()}, in one place.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
          {articles.map(a => (
            <ArticleCard key={a.slug} article={a} showCluster={false} />
          ))}
        </div>

        {/* Other topics */}
        <div style={{ borderTop: '1px solid #E8E4DA', paddingTop: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: '#5A6B61' }}>
            Other topics you might find helpful
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {otherClusters.map(c => (
              <Link key={c.slug} href={`/${c.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#2C3E35' }}>{c.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#7A9A7E' }}>{c.articles.length} articles</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: '1rem' }}>
            <Link href="/advice-hub" style={{ color: '#4A6B50', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
              ← Back to all advice
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
