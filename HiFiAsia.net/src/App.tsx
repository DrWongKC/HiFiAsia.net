import { useState } from 'react'
import styles from './App.module.css'
import { ArticleGrid } from './components/articles/ArticleGrid.tsx'
import { ArticleReader } from './components/articles/ArticleReader.tsx'
import { FeaturedArticleCard } from './components/articles/FeaturedArticleCard.tsx'
import { FilterBar } from './components/articles/FilterBar.tsx'
import { SiteFooter } from './components/layout/SiteFooter.tsx'
import { SiteHeader } from './components/layout/SiteHeader.tsx'
import { ARTICLES } from './data/articles.ts'
import { useArticleNavigation } from './hooks/useArticleNavigation.ts'
import { useTheme } from './hooks/useTheme.ts'
import type { CategoryFilter, SortOption } from './types/article.ts'
import {
  filterAndSortArticles,
  getCategoryCounts,
} from './utils/articleFilters.ts'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const { activeSlug, activeArticle, openArticle, goHome } =
    useArticleNavigation(ARTICLES)

  const [category, setCategory] = useState<CategoryFilter>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<SortOption>('latest')

  const categoryCounts = getCategoryCounts(ARTICLES)
  const visibleArticles = filterAndSortArticles(ARTICLES, {
    category,
    searchQuery,
    sortBy,
  })

  const showCoverSpotlight =
    category === 'All' && searchQuery.trim() === '' && sortBy === 'latest'

  const spotlightArticle = showCoverSpotlight
    ? (visibleArticles.find((article) => article.featured) ??
      visibleArticles[0])
    : undefined

  const gridArticles = spotlightArticle
    ? visibleArticles.filter((article) => article.id !== spotlightArticle.id)
    : visibleArticles

  function handleResetFilters(): void {
    setCategory('All')
    setSearchQuery('')
    setSortBy('latest')
  }

  function handleFooterCategorySelect(selectedCategory: CategoryFilter): void {
    setCategory(selectedCategory)
    setSearchQuery('')
    if (activeSlug !== null) {
      goHome()
      return
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={styles.appShell}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onGoHome={goHome}
        totalArticles={ARTICLES.length}
      />

      <main id="main-content" className={styles.main}>
        {activeArticle ? (
          <ArticleReader
            key={activeArticle.id}
            article={activeArticle}
            allArticles={ARTICLES}
            onBackHome={goHome}
            onOpenArticle={openArticle}
          />
        ) : activeSlug !== null ? (
          <div className={styles.indexContainer}>
            <section className={styles.notFound}>
              <h1 className={styles.notFoundTitle}>Essay Not Found</h1>
              <p className={styles.notFoundText}>
                The requested article could not be located in the current
                archive.
              </p>
              <button
                type="button"
                className={styles.notFoundButton}
                onClick={goHome}
              >
                Return to All Essays
              </button>
            </section>
          </div>
        ) : (
          <div className={styles.indexContainer}>
            <header className={styles.masthead}>
              <p className={styles.kicker}>Issue 14 · Listening &amp; Craft</p>
              <h1 className={styles.headline}>
                Measured Craftsmanship in High-Fidelity Sound.
              </h1>
              <p className={styles.lead}>
                Long-form reviews, bench measurements, and studio listening logs
                exploring vacuum-tube amplification, discrete R-2R digital
                architecture, transducers, and room acoustics across Asia.
              </p>
            </header>

            <FilterBar
              activeCategory={category}
              searchQuery={searchQuery}
              sortBy={sortBy}
              totalMatching={visibleArticles.length}
              categoryCounts={categoryCounts}
              onCategoryChange={setCategory}
              onSearchChange={setSearchQuery}
              onSortChange={setSortBy}
            />

            {spotlightArticle && (
              <section
                className={styles.featuredSection}
                aria-label="Cover story"
              >
                <FeaturedArticleCard
                  article={spotlightArticle}
                  onOpenArticle={openArticle}
                />
              </section>
            )}

            <section
              className={styles.gridSection}
              aria-label="Editorial essays"
            >
              <h2 className={styles.sectionHeading}>
                {spotlightArticle ? 'Latest Dispatches' : 'Matching Dispatches'}
              </h2>
              <ArticleGrid
                articles={gridArticles}
                onOpenArticle={openArticle}
                onResetFilters={handleResetFilters}
              />
            </section>
          </div>
        )}
      </main>

      <SiteFooter onSelectCategory={handleFooterCategorySelect} />
    </div>
  )
}

export default App
