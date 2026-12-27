import type { ContentBlock } from "../../types/article.ts";
import { assertNever } from "../../utils/assertNever.ts";
import { cn } from "../../utils/cn.ts";
import { Icon } from "../ui/Icon.tsx";
import styles from "./ArticleContentBlocks.module.css";

interface ArticleContentBlocksProps {
  readonly blocks: readonly ContentBlock[];
}

export function ArticleContentBlocks({ blocks }: ArticleContentBlocksProps) {
  return (
    <div className={styles.prose}>
      {blocks.map((block) => renderBlock(block))}
    </div>
  );
}

function renderBlock(block: ContentBlock) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={block.id} className={styles.paragraph}>
          {block.text}
        </p>
      );

    case "heading":
      return block.level === 2 ? (
        <h2 key={block.id} className={styles.heading2}>
          {block.text}
        </h2>
      ) : (
        <h3 key={block.id} className={styles.heading3}>
          {block.text}
        </h3>
      );

    case "pullQuote":
      return (
        <blockquote key={block.id} className={styles.pullQuote}>
          <div className={styles.quoteIcon}>
            <Icon name="quote" size={20} />
          </div>
          <p className={styles.quoteText}>{block.quote}</p>
          {block.attribution && (
            <cite className={styles.quoteAttribution}>
              — {block.attribution}
            </cite>
          )}
        </blockquote>
      );

    case "callout":
      return (
        <aside
          key={block.id}
          className={cn(
            styles.callout,
            block.tone === "technical"
              ? styles.calloutTechnical
              : styles.calloutListening,
          )}
        >
          <p className={styles.calloutTitle}>{block.title}</p>
          <p className={styles.calloutBody}>{block.body}</p>
        </aside>
      );

    case "listeningNotes":
      return (
        <aside
          key={block.id}
          className={styles.listeningCard}
          aria-label="Reference track listening notes"
        >
          <div className={styles.listeningHeader}>
            <span className={styles.listeningKicker}>
              <Icon name="disc" size={15} />
              Reference Listening Log
            </span>
            <span className={styles.formatBadge}>{block.format}</span>
          </div>
          <p className={styles.trackTitle}>
            “{block.trackTitle}”{" "}
            <span className={styles.trackArtist}>— {block.artist}</span>
          </p>
          <p className={styles.trackNotes}>{block.notes}</p>
        </aside>
      );

    default:
      return assertNever(block, "Unsupported content block");
  }
}
