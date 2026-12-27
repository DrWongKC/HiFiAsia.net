import { useState } from "react";
import styles from "./App.module.css";
import { ArticleGrid } from "./components/articles/ArticleGrid.tsx";
import { ArticleReader } from "./components/articles/ArticleReader.tsx";
import { FeaturedArticleCard } from "./components/articles/FeaturedArticleCard.tsx";
import { SiteFooter } from "./components/layout/SiteFooter.tsx";
import { SiteHeader } from "./components/layout/SiteHeader.tsx";
import { useTheme } from "./hooks/useTheme.ts";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [isArticleOpen, setIsArticleOpen] = useState(false);

  function openArticle(): void {
    setIsArticleOpen(true);
    window.scrollTo({ top: 0 });
  }

  function closeArticle(): void {
    setIsArticleOpen(false);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className={styles.appShell}>
      <SiteHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onGoHome={closeArticle}
      />
      <main id="main-content" className={styles.main}>
        {isArticleOpen ? (
          <ArticleReader onClose={closeArticle} />
        ) : (
          <div className={styles.indexContainer}>
            <header className={styles.masthead}>
              <p className={styles.kicker}>Issue 14 · Listening &amp; Craft</p>
              <h1 className={styles.headline}>
                Measured Craftsmanship in High-Fidelity Sound.
              </h1>
              <p className={styles.lead}>
                Long-form reviews, bench measurements, and studio listening logs
                exploring vacuum-tube amplification, discrete R-2R digital
                architecture, transducers, and room acoustics across Asia.
              </p>
            </header>
            <section
              className={styles.featuredSection}
              aria-label="Cover story"
            >
              <FeaturedArticleCard onOpenArticle={openArticle} />
            </section>
            <section
              className={styles.gridSection}
              aria-label="Editorial essays"
            >
              <ArticleGrid onOpenArticle={openArticle} />
            </section>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
