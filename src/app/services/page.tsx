import type { Metadata } from "next";
import ServicesPage from "@/components/features/services/services-page";

export const metadata: Metadata = {
  title: "Services | GraphAI",
  description:
    "Explore GraphAI services across knowledge graphs, fraud detection, compliance, and AI-driven enterprise workflows.",
};

export default function Services() {
  return <ServicesPage />;
}
