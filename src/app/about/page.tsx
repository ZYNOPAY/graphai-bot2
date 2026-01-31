import type { Metadata } from "next";
import AboutPage from "@/components/features/about/about-page";

export const metadata: Metadata = {
  title: "About | GraphAI",
  description:
    "Learn how GraphAI builds connected data intelligence for enterprise-scale outcomes.",
};

export default function About() {
  return <AboutPage />;
}
