import type { MouseEvent } from "react";
import type { Article } from "../../types/article.ts";
import { Icon } from "../ui/Icon.tsx";
import { ArticleArtwork } from "./ArticleArtwork.tsx";
import styles from "./ArticleCard.module.css";

interface ArticleCardProps {
  readonly article: Article;
  readonly onOpenArticle: (article: Article) => void;
}

export function ArticleCard({ article, onOpenArticle }: ArticleCardProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onOpenArticle(article);
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <ArticleArtwork className={styles.artwork} />
        <span className={styles.gearChip}>{article.referenceGear.model}</span>
      </div>

      <div className={styles.content}>
        <div>
          <div className={styles.meta}>
            <span className={styles.category}>{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h3 className={styles.title}>
            <a
              href={`#article/${article.slug}`}
              className={styles.titleLink}
              onClick={handleClick}
            >
              {article.title}
            </a>
          </h3>

          <p className={styles.excerpt}>{article.excerpt}</p>
        </div>

        <div className={styles.footer}>
          <span className={styles.author}>{article.author.name}</span>
          <span className={styles.readMore}>
            Read
            <Icon name="arrow-right" size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}
