import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>HiFiAsia Editorial Collective</h2>
          <p className={styles.copy}>
            Independent listening evaluations, acoustic measurements, and
            craftsmanship profiles spanning Tokyo, Kyoto, Singapore, Taipei, and
            Kuala Lumpur. Zero paid placements.
          </p>
        </div>

        <div className={styles.linksGroup}>
          <p className={styles.linksHeading}>Browse Sections</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} HiFiAsia.net | by ᴋᴀɪ(🛸)™</span>
        <span>
          Some Gen AI + lots of human expertise were used in building of this
          website
        </span>
      </div>
    </footer>
  );
}
