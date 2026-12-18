import { redirect } from "next/navigation";

/** The old single usage page lives on as AI & costs. */
export default function UsagePage() {
  redirect("/admin/ai");
}
