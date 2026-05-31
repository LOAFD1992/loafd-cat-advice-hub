export interface Article {
  slug: string
  cluster: string
  clusterSlug: string
  title: string
  metaTitle: string
  metaDescription: string
  excerpt: string
  keywordTarget: string
  searchIntent: 'informational' | 'commercial' | 'navigational'
  readingTime: number
  content: string
  faq?: { question: string; answer: string }[]
  related: string[]
  vetDisclaimer?: boolean
  lastUpdated: string
}

export interface Cluster {
  slug: string
  name: string
  description: string
  metaTitle: string
  metaDescription: string
  icon: string
  colour: string
  articles: string[]
}
