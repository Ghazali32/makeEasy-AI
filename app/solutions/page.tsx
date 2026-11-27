import type { Metadata } from "next";
import { SolutionsView } from "@/components/SolutionsView";

export const metadata: Metadata = {
  title: "Custom AI Solutions",
  description:
    "Custom AI agents, assistants, and connected workflows built around your tools, approvals, and security boundaries.",
};

export default function SolutionsPage() {
  return <SolutionsView />;
}
