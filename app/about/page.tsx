import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About Makeasy AI",
  description:
    "Meet makeasyAI — a practical AI agency combining ready-built agents and custom development with clear expectations.",
};

export default function AboutPage() {
  return <AboutView />;
}
