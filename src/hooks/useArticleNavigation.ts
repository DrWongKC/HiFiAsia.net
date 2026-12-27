import { useEffect, useState } from 'react'
import type { Article } from '../types/article.ts'
import { findArticleBySlug } from '../utils/articleFilters.ts'
import {
  buildArticleSearchUrl,
  parseArticleSlugFromSearch,
} from '../utils/formatters.ts'

const DEFAULT_DOCUMENT_TITLE = 'HiFiAsia — High-Fidelity Audio Journal'

function scrollViewportToTop(): void {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })
}

export interface UseArticleNavigationResult {
  readonly activeSlug: string | null
  readonly activeArticle: Article | undefined
  readonly openArticle: (slug: string) => void
  readonly goHome: () => void
}

/**
 * Synchronizes active article selection with URL query params (`?article=<slug>`) and browser history.
 */
export function useArticleNavigation(
  articles: readonly Article[],
): UseArticleNavigationResult {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseArticleSlugFromSearch(window.location.search),
  )

  const activeArticle = findArticleBySlug(articles, activeSlug)

  useEffect(() => {
    function handlePopState(): void {
      setActiveSlug(parseArticleSlugFromSearch(window.location.search))
    }

    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  useEffect(() => {
    document.title = activeArticle
      ? `${activeArticle.title} — HiFiAsia`
      : DEFAULT_DOCUMENT_TITLE
  }, [activeArticle])

  function openArticle(slug: string): void {
    const nextUrl = buildArticleSearchUrl(window.location.pathname, slug)
    window.history.pushState({ articleSlug: slug }, '', nextUrl)
    setActiveSlug(slug)
    scrollViewportToTop()
  }

  function goHome(): void {
    const nextUrl = buildArticleSearchUrl(window.location.pathname, null)
    window.history.pushState({ articleSlug: null }, '', nextUrl)
    setActiveSlug(null)
    scrollViewportToTop()
  }

  return {
    activeSlug,
    activeArticle,
    openArticle,
    goHome,
  }
}
