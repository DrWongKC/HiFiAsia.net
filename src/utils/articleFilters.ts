import {
  ARTICLE_CATEGORIES,
  type Article,
  type ArticleFilterCriteria,
  type CategoryFilter,
  type SortOption,
} from '../types/article.ts'

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase()
}

function matchesSearchQuery(article: Article, normalizedQuery: string): boolean {
  if (normalizedQuery.length === 0) {
    return true
  }

  const searchableValues: readonly string[] = [
    article.title,
    article.subtitle,
    article.excerpt,
    article.category,
    article.author.name,
    article.referenceGear.model,
    article.referenceGear.origin,
    article.referenceGear.topology,
    ...article.tags,
  ]

  return searchableValues.some((value) =>
    value.toLowerCase().includes(normalizedQuery),
  )
}

function compareByPublishedDesc(a: Article, b: Article): number {
  return b.publishedAt.localeCompare(a.publishedAt)
}

function compareArticles(a: Article, b: Article, sortBy: SortOption): number {
  switch (sortBy) {
    case 'latest':
      return compareByPublishedDesc(a, b)
    case 'featured': {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1
      }
      return compareByPublishedDesc(a, b)
    }
    case 'reading-time': {
      if (a.readingTimeMinutes !== b.readingTimeMinutes) {
        return b.readingTimeMinutes - a.readingTimeMinutes
      }
      return compareByPublishedDesc(a, b)
    }
  }
}

/**
 * Filters and sorts articles without mutating the source collection.
 */
export function filterAndSortArticles(
  articles: readonly Article[],
  criteria: ArticleFilterCriteria,
): readonly Article[] {
  const normalizedQuery = normalizeQuery(criteria.searchQuery)

  const filtered = articles.filter((article) => {
    const matchesCategory =
      criteria.category === 'All' || article.category === criteria.category
    if (!matchesCategory) {
      return false
    }

    return matchesSearchQuery(article, normalizedQuery)
  })

  return [...filtered].sort((a, b) => compareArticles(a, b, criteria.sortBy))
}

/**
 * Finds a single article by its URL slug.
 */
export function findArticleBySlug(
  articles: readonly Article[],
  slug: string | null,
): Article | undefined {
  if (!slug) {
    return undefined
  }
  return articles.find((article) => article.slug === slug)
}

/**
 * Computes article counts for every category tab, including `All`.
 */
export function getCategoryCounts(
  articles: readonly Article[],
): Readonly<Record<CategoryFilter, number>> {
  const counts: Record<CategoryFilter, number> = {
    All: articles.length,
    Reviews: 0,
    Amplification: 0,
    'Digital & DACs': 0,
    Transducers: 0,
    Analog: 0,
    Acoustics: 0,
  }

  for (const article of articles) {
    for (const category of ARTICLE_CATEGORIES) {
      if (category !== 'All' && article.category === category) {
        counts[category] += 1
      }
    }
  }

  return counts
}

/**
 * Ranks related articles by shared category and tag overlap.
 */
export function getRelatedArticles(
  articles: readonly Article[],
  currentArticle: Article,
  limit = 3,
): readonly Article[] {
  if (limit <= 0) {
    return []
  }

  const currentTagSet = new Set(currentArticle.tags.map((tag) => tag.toLowerCase()))

  const scored = articles
    .filter((candidate) => candidate.id !== currentArticle.id)
    .map((candidate) => {
      const categoryScore = candidate.category === currentArticle.category ? 3 : 0
      const sharedTagScore = candidate.tags.reduce((total, tag) => {
        return total + (currentTagSet.has(tag.toLowerCase()) ? 1 : 0)
      }, 0)

      return {
        article: candidate,
        score: categoryScore + sharedTagScore,
      }
    })
    .sort((a, b) => {
      if (a.score !== b.score) {
        return b.score - a.score
      }
      return compareByPublishedDesc(a.article, b.article)
    })

  return scored.slice(0, limit).map((entry) => entry.article)
}

/**
 * Returns the previous (newer) and next (older) articles in editorial feed order.
 */
export function getAdjacentArticles(
  articles: readonly Article[],
  currentArticleId: string,
): {
  readonly previous: Article | undefined
  readonly next: Article | undefined
} {
  const ordered = [...articles].sort(compareByPublishedDesc)
  const index = ordered.findIndex((article) => article.id === currentArticleId)

  if (index === -1) {
    return { previous: undefined, next: undefined }
  }

  return {
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index < ordered.length - 1 ? ordered[index + 1] : undefined,
  }
}
