import type { ReactNode } from "react";
import styles from "@/components/public-discovery/public-discovery.module.css";

export default function PublicDiscoveryLayout({ children }: { children: ReactNode }) {
  return <div className={styles.frame}>{children}</div>;
}
