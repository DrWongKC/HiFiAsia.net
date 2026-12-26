import {
  ARTICLE_CATEGORIES,
  type CategoryFilter,
} from '../../types/article.ts'
import styles from './SiteFooter.module.css'

interface SiteFooterProps {
  readonly onSelectCategory: (category: CategoryFilter) => void
}

export function SiteFooter({ onSelectCategory }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>HiFiAsia Editorial Collective</h2>
          <p className={styles.copy}>
            Independent listening evaluations, acoustic measurements, and
            craftsmanship profiles spanning Tokyo, Kyoto, Singapore, Taipei, and
            Kuala Lumpur. Zero paid placements.
          </p>
        </div>

        <div className={styles.linksGroup}>
          <p className={styles.linksHeading}>Browse Sections</p>
          <div className={styles.categoryList}>
            {ARTICLE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={styles.categoryButton}
                onClick={() => {
                  onSelectCategory(category)
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} HiFiAsia.net</span>
        <span>Calibrated for reference listening rooms &amp; personal audio</span>
      </div>
    </footer>
  )
}
