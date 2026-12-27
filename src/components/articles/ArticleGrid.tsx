import { ARTICLES } from "../../data/articles.ts";
import type { Article } from "../../types/article.ts";
import { ArticleCard } from "./ArticleCard.tsx";
import styles from "./ArticleGrid.module.css";

interface ArticleGridProps {
  readonly onOpenArticle: (article: Article) => void;
}

export function ArticleGrid({ onOpenArticle }: ArticleGridProps) {
  return (
    <div className={styles.grid}>
      {ARTICLES.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onOpenArticle={onOpenArticle}
        />
      ))}
    </div>
  );
}
