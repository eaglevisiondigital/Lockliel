import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { publicResourcePath, type PublicResource } from "@/lib/public-discovery.mjs";
import styles from "./public-discovery.module.css";

export function ResourceList({ resources }: { resources: readonly PublicResource[] }) {
  return (
    <ul className={styles.resources}>
      {resources.map((resource) => (
        <li key={resource.slug}>
          <Link className={styles.resource} href={publicResourcePath(resource.slug)} prefetch={false}>
            <span className={styles.resourceLabel}>{resource.facet ?? "Salvation"}</span>
            <span>{resource.title}</span>
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
