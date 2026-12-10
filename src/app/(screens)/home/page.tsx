import { redirect } from "next/navigation";

/** Home and the landing page are one page now: it lives at "/". */
export default function HomePage() {
  redirect("/");
}
