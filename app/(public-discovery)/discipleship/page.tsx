import type { Metadata } from "next";
import Link from "next/link";
import { PublicDiscoveryHeader } from "@/components/public-discovery/public-discovery-header";
import { identityResources, publicResourcePath, salvationResource } from "@/lib/public-discovery.mjs";
import styles from "../resources/resource.module.css";

export const metadata: Metadata = { title: "Salvation to discipleship | Lockliel" };

export default function DiscipleshipPage() {
  return (
    <>
      <PublicDiscoveryHeader path="/discipleship" title="Salvation to discipleship" />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <h1>Salvation to discipleship</h1>

        <section className={styles.next} aria-labelledby="new-life-heading">
          <h2 id="new-life-heading">New life in Christ</h2>
          <Link className={styles.primaryLink} href={publicResourcePath(salvationResource.slug)} prefetch={false}>
            Watch the salvation video
          </Link>
        </section>

        <section className={styles.next} aria-labelledby="milestones-heading">
          <h2 id="milestones-heading">Identity in Christ milestones</h2>
          <ol className={styles.milestones}>
            {identityResources.map((resource) => (
              <li key={resource.slug}>
                <Link href={publicResourcePath(resource.slug)} prefetch={false}>{resource.facet}</Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
