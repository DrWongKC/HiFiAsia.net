import { ArticleCard } from "./ArticleCard.tsx";
import styles from "./ArticleGrid.module.css";

interface ArticleGridProps {
  readonly onOpenArticle: () => void;
}

export function ArticleGrid({ onOpenArticle }: ArticleGridProps) {
  return (
    <div className={styles.grid}>
      <ArticleCard onOpenArticle={onOpenArticle} />
    </div>
  );
}
