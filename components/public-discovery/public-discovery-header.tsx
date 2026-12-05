import Link from "next/link";
import { ShareHope } from "./share-hope";
import styles from "./public-discovery.module.css";

type PublicDiscoveryHeaderProps = {
  path: string;
  title: string;
  home?: boolean;
};

export function PublicDiscoveryHeader({ path, title, home = false }: PublicDiscoveryHeaderProps) {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href="/" prefetch={false} aria-label="Lockliel home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/lockliel-mark.png" alt="" width="44" height="44" />
          <span>Lockliel</span>
        </Link>
        <nav className={styles.navigation} aria-label="Primary navigation">
          <Link href="/topics" prefetch={false}>Topics</Link>
          <Link href="/faith-boost" prefetch={false}>Faith Boost</Link>
          <Link href={home ? "#vision" : "/#vision"} prefetch={false}>The Vision</Link>
          {home && (
            <>
              <Link className={styles.visionLink} href="/founders-50" prefetch={false}>Founders 50</Link>
              <Link className={styles.visionLink} href="/my-lockliel" prefetch={false}>My Lockliel</Link>
              <a className={styles.visionLink} href="#partner">Partnership</a>
            </>
          )}
          <ShareHope path={path} title={title} />
        </nav>
      </div>
    </header>
  );
}
