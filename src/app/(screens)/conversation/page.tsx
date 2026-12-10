import type { Metadata } from "next";
import { ConversationScreen } from "@/components/conversation/ConversationScreen";

export const metadata: Metadata = { title: "Conversation" };

export default function ConversationPage() {
  return <ConversationScreen />;
}
