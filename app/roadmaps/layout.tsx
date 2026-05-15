import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All roadmaps | edquest",
  description: "Browse and filter the full roadmap list.",
};

export default function RoadmapsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
