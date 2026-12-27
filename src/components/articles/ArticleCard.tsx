import type { MouseEvent } from "react";
import { Icon } from "../ui/Icon.tsx";
import { ArticleArtwork } from "./ArticleArtwork.tsx";
import styles from "./ArticleCard.module.css";

interface ArticleCardProps {
  readonly onOpenArticle: () => void;
}

export function ArticleCard({ onOpenArticle }: ArticleCardProps) {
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
    onOpenArticle();
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <ArticleArtwork className={styles.artwork} />
        <span className={styles.gearChip}>Article Reference Gear Model</span>
      </div>

      <div className={styles.content}>
        <div>
          <div className={styles.meta}>
            <span className={styles.category}>Article Category</span>
            <span aria-hidden="true">·</span>
            <time dateTime={""}>Article Published At</time>
            <span aria-hidden="true">·</span>
            <span>Reading Time Minutes</span>
          </div>

          <h3 className={styles.title}>
            <a href="#article" className={styles.titleLink} onClick={handleClick}>
              Article Title
            </a>
          </h3>

          <p className={styles.excerpt}>Article Excerpt</p>
        </div>

        <div className={styles.footer}>
          <span className={styles.author}>Article Author Name</span>
          <span className={styles.readMore}>
            Read
            <Icon name="arrow-right" size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}
