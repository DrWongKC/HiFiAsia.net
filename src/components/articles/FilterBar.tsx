import {
  ARTICLE_CATEGORIES,
  type CategoryFilter,
  type SortOption,
} from '../../types/article.ts'
import { cn } from '../../utils/cn.ts'
import { Icon } from '../ui/Icon.tsx'
import styles from './FilterBar.module.css'

interface FilterBarProps {
  readonly activeCategory: CategoryFilter
  readonly searchQuery: string
  readonly sortBy: SortOption
  readonly totalMatching: number
  readonly categoryCounts: Readonly<Record<CategoryFilter, number>>
  readonly onCategoryChange: (category: CategoryFilter) => void
  readonly onSearchChange: (query: string) => void
  readonly onSortChange: (sort: SortOption) => void
}

const SORT_LABELS: Readonly<Record<SortOption, string>> = {
  latest: 'Latest Published',
  featured: 'Featured First',
  'reading-time': 'Longest Essays',
}

export function FilterBar({
  activeCategory,
  searchQuery,
  sortBy,
  totalMatching,
  categoryCounts,
  onCategoryChange,
  onSearchChange,
  onSortChange,
}: FilterBarProps) {
  function isSortOption(value: string): value is SortOption {
    return value === 'latest' || value === 'featured' || value === 'reading-time'
  }

  return (
    <section className={styles.wrapper} aria-label="Filter and search articles">
      <div className={styles.topRow}>
        <div className={styles.searchWrap}>
          <label htmlFor="article-search" className="sr-only">
            Search articles by model, topology, author, or topic
          </label>
          <span className={styles.searchIcon}>
            <Icon name="search" size={16} />
          </span>
          <input
            id="article-search"
            type="search"
            className={styles.searchInput}
            placeholder="Search gear, topologies, authors..."
            value={searchQuery}
            onChange={(event) => {
              onSearchChange(event.target.value)
            }}
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              className={styles.clearButton}
              aria-label="Clear search query"
              onClick={() => {
                onSearchChange('')
              }}
            >
              <Icon name="close" size={14} />
            </button>
          )}
        </div>

        <div className={styles.controlsRight}>
          <span className={styles.resultCount} aria-live="polite">
            {totalMatching} {totalMatching === 1 ? 'essay' : 'essays'}
          </span>

          <label className={styles.sortLabel}>
            <Icon name="sliders" size={15} />
            <span>Sort</span>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(event) => {
                const value = event.target.value
                if (isSortOption(value)) {
                  onSortChange(value)
                }
              }}
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        className={styles.categories}
        role="group"
        aria-label="Filter by audio discipline"
      >
        {ARTICLE_CATEGORIES.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              className={cn(
                styles.categoryPill,
                isActive && styles.categoryPillActive,
              )}
              onClick={() => {
                onCategoryChange(category)
              }}
            >
              <span>{category}</span>
              <span className={styles.pillCount}>
                {categoryCounts[category]}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
