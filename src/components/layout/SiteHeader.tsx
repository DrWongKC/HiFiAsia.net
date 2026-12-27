import type { MouseEvent } from 'react'
import type { ThemeMode } from '../../types/article.ts'
import { Icon } from '../ui/Icon.tsx'
import styles from './SiteHeader.module.css'

interface SiteHeaderProps {
  readonly theme: ThemeMode
  readonly onToggleTheme: () => void
  readonly onGoHome: () => void
  readonly totalArticles: number
}

export function SiteHeader({
  theme,
  onToggleTheme,
  onGoHome,
  totalArticles,
}: SiteHeaderProps) {
  function handleBrandClick(event: MouseEvent<HTMLAnchorElement>): void {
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
    onGoHome()
  }

  const nextModeLabel =
    theme === 'dark' ? 'Switch to light reading mode' : 'Switch to dark studio mode'

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="./"
          className={styles.brandLink}
          onClick={handleBrandClick}
          aria-label="HiFiAsia home"
        >
          <span className={styles.brandMark}>
            <Icon name="disc" size={20} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>
              HiFiAsia<span className={styles.brandAccent}>.net</span>
            </span>
            <span className={styles.brandSubtitle}>
              High-Fidelity Audio Journal
            </span>
          </span>
        </a>

        <div className={styles.actions}>
          <span className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {totalArticles} Reference Essays
          </span>

          <button
            type="button"
            className={styles.themeButton}
            onClick={onToggleTheme}
            aria-label={nextModeLabel}
            aria-pressed={theme === 'light'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
            <span className={styles.themeLabel}>
              {theme === 'dark' ? 'Daylight' : 'Studio'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
