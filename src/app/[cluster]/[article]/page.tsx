import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { clusters, getCluster } from '@/data/clusters'
import { allArticles, getArticle, getRelatedArticles } from '@/data/articles'
import Breadcrumb from '@/components/Breadcrumb'
import ArticleCard from '@/components/ArticleCard'

interface Props {
  params: Promise<{ cluster: string; article: string }>
}

export async function generateStaticParams() {
  return allArticles.map(a => ({ cluster: a.clusterSlug, article: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article: articleSlug } = await params
  const article = getArticle(articleSlug)
  if (!article) return {}
  return {
    title: article.metaTitle,
    description: article.metaDescription,
  }
}

function renderContent(content: string) {
  return content
    .replace(/\n## (.+)/g, '<h2>$1</h2>')
    .replace(/\n### (.+)/g, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^> (.+)/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)/gm, '<li>$1</li>')
    .replace(/(<li>.+<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/\|(.+)\|/g, (m) => {
      const cells = m.split('|').filter(c => c.trim() && !c.match(/^[-\s|]+$/))
      if (!cells.length) return ''
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>'
    })
    .replace(/(<tr>.+<\/tr>\n?)+/g, '<table>$&</table>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[h|u|t|b|l])(.+)/gm, '$1')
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
    publisher: { '@type': 'Organization', name: 'LOAFD', url: 'https://loafd.com' },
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

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Breadcrumb crumbs={[
          { label: cluster?.name ?? clusterSlug, href: `/${clusterSlug}` },
          { label: article.title },
        ]} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr min(680px, 100%) 1fr', gap: '0' }}>
          <div /> {/* left gutter */}
          <article>
            {/* Header */}
            <header style={{ marginBottom: '2rem' }}>
              <span className="cluster-badge" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
                {cluster?.icon} {article.cluster}
              </span>
              <h1 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 700, lineHeight: 1.25, marginBottom: '1rem' }}>
                {article.title}
              </h1>
              <p style={{ fontSize: '1.1rem', color: '#5A6B61', lineHeight: 1.7, marginBottom: '1rem', fontStyle: 'italic' }}>
                {article.excerpt}
              </p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#8A9B8E', flexWrap: 'wrap', alignItems: 'center' }}>
                <span>🕐 {article.readingTime} min read</span>
                <span>📅 Updated {new Date(article.lastUpdated).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
                <span style={{ backgroundColor: '#EDF3EE', color: '#4A6B50', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 600 }}>
                  UK advice
                </span>
              </div>
            </header>

            {/* Vet disclaimer */}
            {article.vetDisclaimer && (
              <div className="vet-disclaimer">
                <strong>⚕️ Vet note:</strong> Some of the symptoms described in this article can have medical causes. If your cat is showing sudden behaviour changes, signs of pain, changes in urination, or any urgent concern, please contact your vet promptly rather than relying solely on behavioural interventions.
              </div>
            )}

            {/* Article body */}
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: `<p>${renderContent(article.content.trim())}</p>` }}
            />

            {/* FAQ section */}
            {article.faq && article.faq.length > 0 && (
              <section style={{ marginTop: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                  Frequently Asked Questions
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {article.faq.map((item, i) => (
                    <details key={i} style={{ backgroundColor: '#F5F0E8', borderRadius: '0.75rem', overflow: 'hidden' }}>
                      <summary style={{
                        padding: '1rem 1.25rem', fontWeight: 600, cursor: 'pointer',
                        fontSize: '0.95rem', color: '#2C3E35', listStyle: 'none',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}>
                        {item.question}
                        <span style={{ color: '#6B8F71', fontSize: '1.25rem', fontWeight: 300 }}>+</span>
                      </summary>
                      <div style={{ padding: '0 1.25rem 1rem', color: '#3A4E41', fontSize: '0.9rem', lineHeight: 1.7 }}>
                        {item.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* LOAFD subtle mention on calming articles */}
            {(article.clusterSlug === 'cat-calming-solutions' || article.clusterSlug === 'cat-stress-anxiety') && (
              <div style={{ backgroundColor: '#EDF3EE', border: '1px solid #C8D8CA', borderRadius: '0.75rem', padding: '1.25rem', marginTop: '2.5rem' }}>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#4A6B50', lineHeight: 1.7 }}>
                  <strong>About LOAFD:</strong> Happy Cat Hub is part of the LOAFD family. If you&rsquo;re looking for products to complement your cat&rsquo;s care alongside the advice above, you can{' '}
                  <Link href="/cat-calming-solutions/loafd-calm-cat-support" style={{ color: '#2C3E35', fontWeight: 600 }}>
                    read about LOAFD&rsquo;s approach here
                  </Link>.
                </p>
              </div>
            )}
          </article>
          <div /> {/* right gutter */}
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section style={{ marginTop: '3.5rem', paddingTop: '2rem', borderTop: '1px solid #E8E4DA' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>Related Articles</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
              {related.map(a => (
                <ArticleCard key={a.slug} article={a} showCluster />
              ))}
            </div>
          </section>
        )}

        <div style={{ marginTop: '2rem' }}>
          <Link href={`/${clusterSlug}`} style={{ color: '#4A6B50', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
            ← Back to {cluster?.name}
          </Link>
        </div>
      </div>
    </>
  )
}
