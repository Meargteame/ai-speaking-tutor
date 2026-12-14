import type { Metadata } from "next";
import { AuthScreen } from "@/components/learn/AuthScreen";

export const metadata: Metadata = { title: "Create your account" };

export default function Page() {
  return <AuthScreen mode="sign-up" />;
}
