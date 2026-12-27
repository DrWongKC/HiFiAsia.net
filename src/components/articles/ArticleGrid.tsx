import type { Article } from '../../types/article.ts'
import { ArticleCard } from './ArticleCard.tsx'
import styles from './ArticleGrid.module.css'

interface ArticleGridProps {
  readonly articles: readonly Article[]
  readonly onOpenArticle: (slug: string) => void
  readonly onResetFilters: () => void
}

export function ArticleGrid({
  articles,
  onOpenArticle,
  onResetFilters,
}: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3 className={styles.emptyTitle}>No matching essays found</h3>
        <p className={styles.emptyText}>
          No articles matched your active discipline filter or search query.
          Reset filters to return to the full journal archive.
        </p>
        <button
          type="button"
          className={styles.resetButton}
          onClick={onResetFilters}
        >
          Reset Filters
        </button>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onOpenArticle={onOpenArticle}
        />
      ))}
    </div>
  )
}
