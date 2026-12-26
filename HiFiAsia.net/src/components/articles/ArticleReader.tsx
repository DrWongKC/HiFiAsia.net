import { useReadingProgress } from '../../hooks/useReadingProgress.ts'
import type { Article } from '../../types/article.ts'
import {
  getAdjacentArticles,
  getRelatedArticles,
} from '../../utils/articleFilters.ts'
import { cn } from '../../utils/cn.ts'
import {
  formatPublishDate,
  formatReadingTime,
} from '../../utils/formatters.ts'
import { Icon } from '../ui/Icon.tsx'
import { ArticleArtwork } from './ArticleArtwork.tsx'
import { ArticleCard } from './ArticleCard.tsx'
import { ArticleContentBlocks } from './ArticleContentBlocks.tsx'
import styles from './ArticleReader.module.css'

interface ArticleReaderProps {
  readonly article: Article
  readonly allArticles: readonly Article[]
  readonly onBackHome: () => void
  readonly onOpenArticle: (slug: string) => void
}

export function ArticleReader({
  article,
  allArticles,
  onBackHome,
  onOpenArticle,
}: ArticleReaderProps) {
  const readingProgress = useReadingProgress()
  const relatedArticles = getRelatedArticles(allArticles, article, 3)
  const { previous, next } = getAdjacentArticles(allArticles, article.id)
  const progressPercent = Math.round(readingProgress * 100)

  return (
    <>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
      >
        <div
          className={styles.progressFill}
          style={{ transform: `scaleX(${String(readingProgress)})` }}
        />
      </div>

      <article className={styles.container}>
        <div className={styles.topNav}>
          <button
            type="button"
            className={styles.backButton}
            onClick={onBackHome}
          >
            <Icon name="arrow-left" size={16} />
            Back to Journal
          </button>

          <div className={styles.breadcrumb} aria-label="Breadcrumb">
            <span>{article.category}</span>
            <span aria-hidden="true">/</span>
            <span>{article.referenceGear.model}</span>
          </div>
        </div>

        <header className={styles.heroHeader}>
          <div className={styles.metaRow}>
            <span className={styles.categoryBadge}>{article.category}</span>
            <time dateTime={article.publishedAt}>
              {formatPublishDate(article.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span className={styles.readTime}>
              <Icon name="clock" size={14} />
              {formatReadingTime(article.readingTimeMinutes)}
            </span>
          </div>

          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.subtitle}>{article.subtitle}</p>

          <div className={styles.authorRow}>
            <span className={styles.authorName}>{article.author.name}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author.role}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author.location}</span>
          </div>
        </header>

        <div className={styles.heroArtworkWrap}>
          <ArticleArtwork
            variant={article.artwork}
            className={styles.heroArtwork}
          />
        </div>

        <div className={styles.contentLayout}>
          <div className={styles.articleColumn}>
            <ArticleContentBlocks blocks={article.blocks} />
          </div>

          <aside
            className={styles.sidebar}
            aria-label="Reference gear and technical specifications"
          >
            <section className={styles.specPanel}>
              <p className={styles.panelKicker}>Reference Test Bench</p>
              <h2 className={styles.gearTitle}>{article.referenceGear.model}</h2>
              <p className={styles.gearMeta}>
                {article.referenceGear.topology} · {article.referenceGear.origin}
              </p>

              <dl className={styles.specList}>
                {article.referenceGear.specs.map((spec) => (
                  <div key={spec.label} className={styles.specItem}>
                    <dt className={styles.specTerm}>{spec.label}</dt>
                    <dd className={styles.specDesc}>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={styles.specPanel} aria-label="Article topics">
              <p className={styles.panelKicker}>Topics Covered</p>
              <div className={styles.tagList}>
                {article.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {(previous !== undefined || next !== undefined) && (
          <nav className={styles.adjacentNav} aria-label="Adjacent articles">
            {previous ? (
              <button
                type="button"
                className={styles.adjacentCard}
                onClick={() => {
                  onOpenArticle(previous.slug)
                }}
              >
                <span className={styles.adjacentDir}>
                  <Icon name="arrow-left" size={14} />
                  Newer Essay
                </span>
                <span className={styles.adjacentTitle}>{previous.title}</span>
              </button>
            ) : (
              <div />
            )}

            {next && (
              <button
                type="button"
                className={cn(styles.adjacentCard, styles.adjacentNext)}
                onClick={() => {
                  onOpenArticle(next.slug)
                }}
              >
                <span className={styles.adjacentDir}>
                  Older Essay
                  <Icon name="arrow-right" size={14} />
                </span>
                <span className={styles.adjacentTitle}>{next.title}</span>
              </button>
            )}
          </nav>
        )}

        {relatedArticles.length > 0 && (
          <section
            className={styles.relatedSection}
            aria-label="Related essays"
          >
            <h2 className={styles.relatedHeading}>Continue Reading</h2>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((related) => (
                <ArticleCard
                  key={related.id}
                  article={related}
                  onOpenArticle={onOpenArticle}
                />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
