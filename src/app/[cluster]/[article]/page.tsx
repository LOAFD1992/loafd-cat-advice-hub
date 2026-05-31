import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { clusters, getCluster } from '@/data/clusters'
import { allArticles, getArticle, getRelatedArticles } from '@/data/articles'
import Breadcrumb from '@/components/Breadcrumb'
import ArticleCard from '@/components/ArticleCard'

interface Props { params: Promise<{ cluster: string; article: string }> }

export async function generateStaticParams() {
  return allArticles.map(a => ({ cluster: a.clusterSlug, article: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article: slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return { title: article.metaTitle, description: article.metaDescription }
}

function renderContent(content: string) {
  return content
    .replace(/\n## (.+)/g, '</p><h2>$1</h2><p>')
    .replace(/\n### (.+)/g, '</p><h3>$1</h3><p>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^> (.+)/gm, '</p><blockquote>$1</blockquote><p>')
    .replace(/^- (.+)/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, (m) => `</p><ul>${m}</ul><p>`)
    .replace(/\|(.+)\|\n\|[-| ]+\|/g, '') // remove markdown table header separator
    .replace(/\|(.+)\|/g, (m) => {
      const cells = m.split('|').filter(c => c.trim())
      return '</p><tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr><p>'
    })
    .replace(/(<tr>[\s\S]*?<\/tr>)/g, (m) => `<table>${m}</table>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/<p><\/p>/g, '')
    .replace(/<p>\s*<\/p>/g, '')
}

export default async function ArticlePage({ params }: Props) {
  const { cluster: clusterSlug, article: articleSlug } = await params
  const article = getArticle(articleSlug)
  if (!article || article.clusterSlug !== clusterSlug) notFound()

  const cluster = getCluster(clusterSlug)
  const related = getRelatedArticles(articleSlug)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    author: { '@type': 'Organization', name: 'Happy Cat Hub' },
    publisher: { '@type': 'Organization', name: 'LOAFD', url: 'https://www.getloafd.com' },
    dateModified: article.lastUpdated,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://happycathub.co.uk/${clusterSlug}/${articleSlug}` },
  }

  const faqSchema = article.faq?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  } : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Article header */}
      <div style={{ backgroundColor: '#F8F6F2', borderBottom: '1px solid #E4E1DA', padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <Breadcrumb crumbs={[
            { label: cluster?.name ?? clusterSlug, href: `/${clusterSlug}` },
            { label: article.title },
          ]} />
          <div style={{ marginBottom: '12px' }}>
            <span style={{
              display: 'inline-block', fontSize: '0.6875rem', fontWeight: 600,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '3px 8px', borderRadius: '4px',
              backgroundColor: '#EBF0EC', color: '#1B3A2A',
            }}>
              {article.cluster}
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.125rem)',
            fontWeight: 700, letterSpacing: '-0.025em',
            lineHeight: 1.2, marginBottom: '14px', color: '#111111',
          }}>
            {article.title}
          </h1>
          <p style={{ fontSize: '1rem', color: '#5C5C5C', lineHeight: 1.7, marginBottom: '16px' }}>
            {article.excerpt}
          </p>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: '#9A9A9A', flexWrap: 'wrap', alignItems: 'center' }}>
            <span>{article.readingTime} min read</span>
            <span style={{ color: '#E4E1DA' }}>|</span>
            <span>Updated {new Date(article.lastUpdated).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
            <span style={{ color: '#E4E1DA' }}>|</span>
            <span style={{
              backgroundColor: '#EBF0EC', color: '#1B3A2A',
              padding: '2px 8px', borderRadius: '4px',
              fontSize: '0.75rem', fontWeight: 500,
            }}>
              UK advice
            </span>
          </div>
        </div>
      </div>

      {/* Article body */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '40px 24px 48px' }}>

        {/* Vet notice */}
        {article.vetDisclaimer && (
          <div style={{
            backgroundColor: '#FFFBF0',
            border: '1px solid #E8D9A0',
            borderRadius: '8px',
            padding: '14px 18px',
            marginBottom: '28px',
            fontSize: '0.875rem',
            color: '#7A5C00',
            lineHeight: 1.6,
          }}>
            <strong>Vet guidance:</strong> Some symptoms described in this article may have a medical cause. If your cat is showing sudden behaviour changes, signs of pain, or any change in urination, please contact your vet promptly — do not rely solely on behavioural interventions.
          </div>
        )}

        {/* Content */}
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: `<p>${renderContent(article.content.trim())}</p>` }}
        />

        {/* FAQ */}
        {article.faq && article.faq.length > 0 && (
          <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #EEECE8' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '4px' }}>
              Frequently asked questions
            </h2>
            <p style={{ fontSize: '0.8125rem', color: '#9A9A9A', marginBottom: '24px' }}>
              Common questions about {article.title.toLowerCase()}
            </p>
            <div>
              {article.faq.map((item, i) => (
                <details key={i} className="faq-item" style={{ borderBottom: '1px solid #EEECE8' }}>
                  <summary className="faq-summary" style={{
                    padding: '16px 0',
                    fontWeight: 500,
                    fontSize: '0.9375rem',
                    cursor: 'pointer',
                    listStyle: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    color: '#111111',
                    gap: '16px',
                  }}>
                    <span>{item.question}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                      <path d="M4 6l4 4 4-4" stroke="#9A9A9A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </summary>
                  <div className="faq-body" style={{
                    padding: '0 0 16px',
                    fontSize: '0.9rem',
                    color: '#5C5C5C',
                    lineHeight: 1.7,
                  }}>
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* LOAFD mention — only on relevant clusters */}
        {(article.clusterSlug === 'cat-calming-solutions' || article.clusterSlug === 'cat-stress-anxiety') && (
          <div style={{
            backgroundColor: '#F8F6F2',
            border: '1px solid #E4E1DA',
            borderRadius: '10px',
            padding: '20px 24px',
            marginTop: '40px',
          }}>
            <p style={{ fontSize: '0.8125rem', color: '#5C5C5C', lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: '#111111' }}>About LOAFD:</strong> Happy Cat Hub is part of the LOAFD family. LOAFD makes science-backed products to support cat wellbeing alongside the environmental changes described in this article. <Link href="/cat-calming-solutions/loafd-calm-cat-support" style={{ color: '#1B3A2A', fontWeight: 500 }}>Learn about our approach</Link>.
            </p>
          </div>
        )}

        {/* Back link */}
        <div style={{ marginTop: '40px' }}>
          <Link href={`/${clusterSlug}`} style={{
            fontSize: '0.875rem', fontWeight: 500,
            color: '#2E5C42', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '6px',
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to {cluster?.name}
          </Link>
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <div style={{ backgroundColor: '#F8F6F2', borderTop: '1px solid #E4E1DA', padding: '40px 24px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '16px' }}>
              Related reading
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '10px' }}>
              {related.map(a => (
                <ArticleCard key={a.slug} article={a} showCluster size="compact" />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
