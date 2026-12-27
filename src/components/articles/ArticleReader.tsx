import { Icon } from "../ui/Icon.tsx";
import { ArticleArtwork } from "./ArticleArtwork.tsx";
import styles from "./ArticleReader.module.css";

interface ArticleReaderProps {
  readonly onClose: () => void;
}

export function ArticleReader({ onClose }: ArticleReaderProps) {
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
            <span>Article Category</span>
            <span aria-hidden="true">/</span>
            <span>Article Reference Gear Model</span>
          </div>
        </div>

        <header className={styles.heroHeader}>
          <div className={styles.metaRow}>
            <span className={styles.categoryBadge}>Article Category</span>
            <time dateTime={"00:00"}>27 December 2026</time>
            <span aria-hidden="true">·</span>
            <span className={styles.readTime}>Read Time</span>
          </div>

          <h1 className={styles.title}>Article Title</h1>
          <p className={styles.subtitle}>Article Subtitle</p>

          <div className={styles.authorRow}>
            <span className={styles.authorName}>Article Author Name</span>
            <span aria-hidden="true">·</span>
            <span>Article Author Role</span>
            <span aria-hidden="true">·</span>
            <span>Article Author Location</span>
          </div>
        </header>

        <div className={styles.heroArtworkWrap}>
          <ArticleArtwork className={styles.heroArtwork} />
        </div>

        <div className={styles.contentLayout}>
          <div className={styles.articleColumn}>
            {/* <ArticleContentBlocks blocks={article.blocks} /> */}
          </div>

          <aside
            className={styles.sidebar}
            aria-label="Reference gear and technical specifications"
          >
            <section className={styles.specPanel}>
              <p className={styles.panelKicker}>Reference Test Bench</p>
              <h2 className={styles.gearTitle}>Article Reference Gear Model</h2>
              <p className={styles.gearMeta}>
                Article Reference Gear Topology · Article Reference Gear Origin
              </p>

              <dl className={styles.specList}>
                <div className={styles.specItem}>
                  <dt className={styles.specTerm}>Spec Label</dt>
                  <dd className={styles.specDesc}>Spec Value</dd>
                </div>
              </dl>
            </section>

            <section className={styles.specPanel} aria-label="Article topics">
              <p className={styles.panelKicker}>Topics Covered</p>
              <div className={styles.tagList}>
                <span className={styles.tag}>tag</span>
              </div>
            </section>
          </aside>
        </div>
      </article>
    </>
  );
}
