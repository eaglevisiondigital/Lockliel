import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicDiscoveryHeader } from "@/components/public-discovery/public-discovery-header";
import { getPublicResource, nextIdentityResource, publicResourcePath, publicResources } from "@/lib/public-discovery.mjs";
import { PublicVideo } from "./public-video";
import styles from "../resource.module.css";

type ResourcePageProps = { params: Promise<{ slug: string }> };

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export const dynamicParams = false;

export function generateStaticParams() {
  return publicResources.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getPublicResource(slug);
  if (!resource) notFound();

  return { title: `${resource.title} | Lockliel` };
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getPublicResource(slug);
  if (!resource) notFound();

  const nextFacet = nextIdentityResource(resource);
  const nextHref = nextFacet ? publicResourcePath(nextFacet.slug) : "/discipleship";
  const nextLabel = nextFacet ? `Continue to ${nextFacet.facet}` : "Continue to discipleship";

  return (
    <>
      <PublicDiscoveryHeader path={publicResourcePath(resource.slug)} title={resource.title} />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <p className={styles.metadata}>
          {resource.facet && <span>Faith Boost · {resource.facet}</span>}
          <time dateTime={resource.date}>{dateFormat.format(new Date(resource.date))}</time>
        </p>
        <h1>{resource.title}</h1>

        <PublicVideo title={resource.title} videoId={resource.videoId} videoUrl={resource.videoUrl} />

        <section className={styles.next} aria-labelledby="resource-next-heading">
          <h2 id="resource-next-heading">Next steps</h2>
          <Link className={styles.primaryLink} href={nextHref} prefetch={false}>{nextLabel}</Link>
        </section>
      </main>
    </>
  );
}
