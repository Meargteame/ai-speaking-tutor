import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return (
    <LegalPage title="Terms of use" updated="17 December 2026">
      <section>
        <h2>Using Voquilo</h2>
        <p>Voquilo helps you learn to speak Spanish. You can use it as a guest or with a free account. Keep your sign-in details to yourself, and use the app for learning, not to misuse or overload it.</p>
      </section>

      <section>
        <h2>AI feedback</h2>
        <p>Corrections, scores and conversations come partly from AI. They are usually right but can be wrong, so treat them as help from a practice partner, not a certified assessment.</p>
      </section>

      <section>
        <h2>Fair use</h2>
        <p>AI practice and speaking checks have daily limits that reset every day. Limits are higher with an account and with Premium.</p>
      </section>

      <section>
        <h2>Premium</h2>
        <p>Premium adds more practice, such as free talk with Maya. Prices, billing and cancellation will be shown before you buy. (Billing terms to be added when payments launch.)</p>
      </section>

      <section>
        <h2>Your content and your account</h2>
        <p>What you say and write stays yours. You let us process it to run the app, as described in the <Link href="/privacy" className="underline">privacy policy</Link>. You can delete your account at any time in Settings. We may suspend accounts that abuse the service.</p>
      </section>

      <section>
        <h2>Changes and liability</h2>
        <p>We are improving Voquilo all the time and may change features. We provide it as it is, and to the extent the law allows, we are not liable for indirect losses from using it. (Governing law and company details to be added.)</p>
      </section>
    </LegalPage>
  );
}
