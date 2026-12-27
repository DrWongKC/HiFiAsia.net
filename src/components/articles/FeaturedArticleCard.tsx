import type { MouseEvent } from 'react'
import type { Article } from '../../types/article.ts'
import {
  buildArticleSearchUrl,
  formatPublishDate,
  formatReadingTime,
} from '../../utils/formatters.ts'
import { Icon } from '../ui/Icon.tsx'
import { ArticleArtwork } from './ArticleArtwork.tsx'
import styles from './FeaturedArticleCard.module.css'

interface FeaturedArticleCardProps {
  readonly article: Article
  readonly onOpenArticle: (slug: string) => void
}

export function FeaturedArticleCard({
  article,
  onOpenArticle,
}: FeaturedArticleCardProps) {
  const href = buildArticleSearchUrl('', article.slug)
  const previewSpecs = article.referenceGear.specs.slice(0, 2)

  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    onOpenArticle(article.slug)
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <ArticleArtwork variant={article.artwork} className={styles.artwork} />
        <span className={styles.coverBadge}>Cover Story</span>
      </div>

      <div className={styles.body}>
        <div>
          <div className={styles.metaTop}>
            <span className={styles.category}>{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {formatPublishDate(article.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{formatReadingTime(article.readingTimeMinutes)}</span>
          </div>

          <h2 className={styles.title}>
            <a href={href} className={styles.titleLink} onClick={handleClick}>
              {article.title}
            </a>
          </h2>

          <p className={styles.excerpt}>{article.excerpt}</p>
        </div>

        <div className={styles.specStrip}>
          {previewSpecs.map((spec) => (
            <div key={spec.label}>
              <span className={styles.specLabel}>{spec.label}</span>
              <span className={styles.specValue}>{spec.value}</span>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <span className={styles.author}>
            By <strong>{article.author.name}</strong> · {article.author.location}
          </span>
          <span className={styles.cta}>
            Read Essay
            <Icon name="arrow-right" size={16} />
          </span>
        </div>
      </div>
    </article>
  )
}
