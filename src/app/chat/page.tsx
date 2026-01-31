import type { Metadata } from "next";
import ChatPage from "@/components/features/chat/chat-page";

export const metadata: Metadata = {
  title: "Chat | GraphAI",
  description:
    "Chat with GraphAI to explore fraud detection, compliance, and supply chain intelligence.",
};

export default function Chat() {
  return <ChatPage />;
}
