import type { Metadata } from "next";
import { AuthScreen } from "@/components/learn/AuthScreen";
import { googleEnabled } from "@/lib/auth";

export const metadata: Metadata = { title: "Create your account" };

export default function Page() {
  return <AuthScreen mode="sign-up" google={googleEnabled} />;
}
