import Link from "next/link";
import { findPublicResources, publicResources, publicTopics } from "@/lib/public-discovery.mjs";
import { PublicDiscoveryHeader } from "./public-discovery-header";
import { ResourceList } from "./resource-list";
import styles from "./public-discovery.module.css";

type Topic = (typeof publicTopics)[number];
const title = "Find Help by Topic";

export function TopicFinder({ topic }: { topic?: Topic }) {
  const resources = topic ? findPublicResources(topic.id) : publicResources;
  const path = topic ? `/topics/${topic.id}` : "/topics";

  return (
    <>
      <PublicDiscoveryHeader path={path} title={topic ? `${topic.label} | Lockliel` : `${title} | Lockliel`} />
      <main className={styles.page} id="main-content" tabIndex={-1}>
        <h1>{title}</h1>
        <nav aria-label="Resource topics">
          <ul className={styles.topicList}>
            <li><Link href="/topics" prefetch={false} aria-current={topic ? undefined : "page"}>All resources</Link></li>
            {publicTopics.map(({ id, label }) => (
              <li key={id}>
                <Link href={`/topics/${id}`} prefetch={false} aria-current={topic?.id === id ? "page" : undefined}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="topic-results">
          <h2 id="topic-results">{topic?.label ?? "All resources"}</h2>
          {resources.length ? <ResourceList resources={resources} /> : <p>No resources are listed for this topic yet.</p>}
        </section>
      </main>
    </>
  );
}
