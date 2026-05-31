import { Article } from '@/lib/types'
import { stressAnxietyArticles } from './stress-anxiety'
import { litterTrayArticles } from './litter-tray'
import { scratchingArticles } from './scratching'
import { multiCatArticles } from './multi-cat'
import { introductionArticles } from './introductions'
import { lifeChangeArticles } from './life-changes'
import { noiseTravelArticles } from './noise-travel'
import { calmingSolutionArticles } from './calming-solutions'
import { indoorEnrichmentArticles } from './indoor-enrichment'
import { seniorCatArticles } from './senior-cats'

export const allArticles: Article[] = [
  ...stressAnxietyArticles,
  ...litterTrayArticles,
  ...scratchingArticles,
  ...multiCatArticles,
  ...introductionArticles,
  ...lifeChangeArticles,
  ...noiseTravelArticles,
  ...calmingSolutionArticles,
  ...indoorEnrichmentArticles,
  ...seniorCatArticles,
]

export function getArticle(slug: string): Article | undefined {
  return allArticles.find(a => a.slug === slug)
}

export function getArticlesByCluster(clusterSlug: string): Article[] {
  return allArticles.filter(a => a.clusterSlug === clusterSlug)
}

export function getRelatedArticles(slug: string): Article[] {
  const article = getArticle(slug)
  if (!article) return []
  return article.related
    .map(s => getArticle(s))
    .filter((a): a is Article => a !== undefined)
    .slice(0, 4)
}
