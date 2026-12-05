import type { Metadata } from "next";
import { PublicDiscoveryHeader } from "@/components/public-discovery/public-discovery-header";
import { ResourceList } from "@/components/public-discovery/resource-list";
import styles from "@/components/public-discovery/public-discovery.module.css";
import { identityResources } from "@/lib/public-discovery.mjs";

export const metadata: Metadata = { title: "Watch a Faith Boost | Lockliel" };

export default function FaithBoostPage() {
  return (
    <>
      <PublicDiscoveryHeader path="/faith-boost" title="Watch a Faith Boost | Lockliel" />
      <main className={styles.page} id="main-content" tabIndex={-1}>
        <h1>Watch a Faith Boost</h1>
        <ResourceList resources={identityResources} />
      </main>
    </>
  );
}
