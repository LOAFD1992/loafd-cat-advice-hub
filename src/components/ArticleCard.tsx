'use client'

import Link from 'next/link'
import { Article } from '@/lib/types'

interface Props {
  article: Article
  showCluster?: boolean
  size?: 'default' | 'compact'
}

export default function ArticleCard({ article, showCluster = true, size = 'default' }: Props) {
  const isCompact = size === 'compact'

  return (
    <Link href={`/${article.clusterSlug}/${article.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E4E1DA',
        borderRadius: '10px',
        padding: isCompact ? '16px' : '20px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'
          ;(e.currentTarget as HTMLDivElement).style.borderColor = '#C8C4BC'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'
          ;(e.currentTarget as HTMLDivElement).style.borderColor = '#E4E1DA'
        }}
      >
        {showCluster && (
          <span style={{
            display: 'inline-block',
            fontSize: '0.6875rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '3px 8px',
            borderRadius: '4px',
            backgroundColor: '#EBF0EC',
            color: '#1B3A2A',
            alignSelf: 'flex-start',
          }}>
            {article.cluster}
          </span>
        )}

        <h3 style={{
          fontSize: isCompact ? '0.875rem' : '0.9375rem',
          fontWeight: 600,
          color: '#111111',
          margin: 0,
          lineHeight: 1.4,
          letterSpacing: '-0.01em',
          flex: 1,
        }}>
          {article.title}
        </h3>

        {!isCompact && (
          <p style={{
            fontSize: '0.8125rem',
            color: '#5C5C5C',
            margin: 0,
            lineHeight: 1.6,
          }}>
            {article.excerpt.slice(0, 100)}{article.excerpt.length > 100 ? '...' : ''}
          </p>
        )}

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '4px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.75rem', color: '#9A9A9A' }}>
              {article.readingTime} min read
            </span>
            {article.vetDisclaimer && (
              <span style={{
                fontSize: '0.6875rem',
                fontWeight: 500,
                color: '#7A5C00',
                backgroundColor: '#FFFBF0',
                border: '1px solid #E8D9A0',
                padding: '2px 6px',
                borderRadius: '4px',
              }}>
                Vet note
              </span>
            )}
          </div>
          <span style={{ fontSize: '0.8125rem', color: '#2E5C42', fontWeight: 500 }}>
            Read
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft: '4px', verticalAlign: 'middle' }}>
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
