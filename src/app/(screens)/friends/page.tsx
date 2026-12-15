import type { Metadata } from "next";
import { FriendsScreen } from "@/components/learn/FriendsScreen";

export const metadata: Metadata = { title: "Friends" };

export default function Page() {
  return <FriendsScreen />;
}
