import type { Article } from "../../types/article.ts";
import { Icon } from "../ui/Icon.tsx";
import { ArticleArtwork } from "./ArticleArtwork.tsx";
import { ArticleContentBlocks } from "./ArticleContentBlocks.tsx";
import styles from "./ArticleReader.module.css";

interface ArticleReaderProps {
  readonly article: Article;
  readonly onClose: () => void;
}

export function ArticleReader({ article, onClose }: ArticleReaderProps) {
  return (
    <>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={styles.progressFill} />
      </div>

      <article className={styles.container}>
        <div className={styles.topNav}>
          <button type="button" className={styles.backButton} onClick={onClose}>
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
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span className={styles.readTime}>
              {article.readingTimeMinutes} min read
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
          <ArticleArtwork className={styles.heroArtwork} />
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
              <h2 className={styles.gearTitle}>
                {article.referenceGear.model}
              </h2>
              <p className={styles.gearMeta}>
                {article.referenceGear.topology} ·{" "}
                {article.referenceGear.origin}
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
      </article>
    </>
  );
}
