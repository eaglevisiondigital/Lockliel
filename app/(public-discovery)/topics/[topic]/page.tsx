import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicFinder } from "@/components/public-discovery/topic-finder";
import { publicTopics } from "@/lib/public-discovery.mjs";

type TopicPageProps = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return publicTopics.map(({ id }) => ({ topic: id }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { topic: id } = await params;
  const topic = publicTopics.find((entry) => entry.id === id);
  if (!topic) notFound();
  return { title: `${topic.label} | Lockliel Topics` };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { topic: id } = await params;
  const topic = publicTopics.find((entry) => entry.id === id);
  if (!topic) notFound();
  return <TopicFinder topic={topic} />;
}
