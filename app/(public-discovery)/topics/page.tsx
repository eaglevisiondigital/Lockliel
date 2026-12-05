import type { Metadata } from "next";
import { TopicFinder } from "@/components/public-discovery/topic-finder";

export const metadata: Metadata = { title: "Find Help by Topic | Lockliel" };

export default function TopicsPage() {
  return <TopicFinder />;
}
