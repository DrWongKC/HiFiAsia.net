import type { MouseEvent } from "react";
import { Icon } from "../ui/Icon.tsx";
import { ArticleArtwork } from "./ArticleArtwork.tsx";
import styles from "./FeaturedArticleCard.module.css";

interface FeaturedArticleCardProps {
  readonly onOpenArticle: () => void;
}

export function FeaturedArticleCard({
  onOpenArticle,
}: FeaturedArticleCardProps) {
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
      </div>

      <div className={styles.body}>
        <div>
          <div className={styles.metaTop}>
            <span className={styles.category}>Wong, Kai Chong</span>
            <span>9th November 1995</span>
          </div>
          <h2 className={styles.title}>My Journey</h2>
          <p className={styles.excerpt}>A summary of my audiophile journey</p>
        </div>

        {/* <div className={styles.specStrip}>
          <div>
            <span className={styles.specLabel}>Spec Label</span>
            <span className={styles.specValue}>Spec Value</span>
          </div>
        </div> */}
        <div>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since 1966, when designers at Letraset and James Mosley, the librarian
          at St Bride Printing Library in London, took a 1914 Cicero translation
          and scrambled it to make dummy text for Letraset's Body Type sheets.
          It has survived not only many decades, but also the leap into
          electronic typesetting, remaining essentially unchanged. It was
          popularised thanks to these sheets and more recently with desktop
          publishing software like Aldus PageMaker and Microsoft Word including
          versions of Lorem Ipsum.
        </div>

        {/* <div className={styles.footer}>
          <span className={styles.author}>
            By <strong>Wong, Kai Chong</strong>
          </span>
          <span className={styles.cta}></span>
        </div> */}
      </div>
    </article>
  );
}
