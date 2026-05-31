import Link from 'next/link'
import { Article } from '@/lib/types'

interface Props {
  article: Article
  showCluster?: boolean
}

export default function ArticleCard({ article, showCluster = true }: Props) {
  return (
    <Link
      href={`/${article.clusterSlug}/${article.slug}`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div className="card" style={{ padding: '1.25rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {showCluster && (
          <span className="cluster-badge">{article.cluster}</span>
        )}
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#2C3E35', margin: 0, lineHeight: 1.4 }}>
          {article.title}
        </h3>
        <p style={{ fontSize: '0.875rem', color: '#5A6B61', margin: 0, lineHeight: 1.6, flex: 1 }}>
          {article.excerpt}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#8A9B8E' }}>
            {article.readingTime} min read
          </span>
          {article.vetDisclaimer && (
            <span style={{ fontSize: '0.7rem', backgroundColor: '#FEF3C7', color: '#92400E', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 600 }}>
              Vet advice included
            </span>
          )}
          <span style={{ marginLeft: 'auto', fontSize: '0.875rem', color: '#4A6B50', fontWeight: 600 }}>
            Read →
          </span>
        </div>
      </div>
    </Link>
  )
}
