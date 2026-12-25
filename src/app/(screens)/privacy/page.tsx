import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { hasSpeechServer } from "@/lib/speechServer";

export const metadata: Metadata = { title: "Privacy policy" };

// Keep this in step with the code: each claim below matches what the app does (see the file named in comments).
export default function Page() {
  const ours = hasSpeechServer(); // our own speech server listens and speaks (src/lib/speechServer.ts)
  return (
    <LegalPage title="Privacy policy" updated={ours ? "23 December 2026" : "17 December 2026"}>
      <section>
        <h2>The short version</h2>
        <ul>
          <li>We keep what you need to learn: your account, your progress and your practice.</li>
          <li>To check your speaking and to talk with you, your voice and words are sent to AI services. They are not stored by Voquilo.</li>
          <li>We don’t sell your data or show ads.</li>
          <li>You can download everything we have about you, or delete your account, at any time in <Link href="/settings/account" className="underline">Settings</Link>.</li>
        </ul>
      </section>

      <section>
        <h2>What we store</h2>
        <ul>
          <li><strong>Account:</strong> your name and email, and how you sign in (email and password, or Google). Passwords are stored only as secure hashes.</li>
          <li><strong>Learning progress:</strong> lessons, streak, review phrases, checkpoint results, stories, sounds you practised, and free-talk summaries.</li>
          <li><strong>What Maya remembers:</strong> a few short facts you mention (like “has a dog”), so she can ask about them. You can delete them in Settings.</li>
          <li><strong>Friends and reminders</strong> if you use them, including your device’s push address for reminders.</li>
          <li><strong>Usage counts:</strong> how many AI and speaking checks you used each day, to keep the service fair. For guests this is tied to a one-way code made from the internet address, not the address itself.</li>
        </ul>
        <p className="mt-2">As a guest, your progress stays on your device only.</p>
      </section>

      <section>
        <h2>Your voice and what you say</h2>
        <ul>
          {ours ? (
            <>
              <li>When you speak, your browser’s own speech recognition may be used (in Chrome this is run by Google), or your recording is sent to our own speech server to be written down. If that server is busy or down, it goes to Google’s Gemini instead.</li>
              <li>Our speech server also reads out replies and translations, so their text is sent to it. It keeps neither recordings nor text.</li>
            </>
          ) : (
            <li>When you speak, your browser’s own speech recognition may be used (in Chrome this is run by Google), or your recording is sent to Google’s Gemini to be written down.</li>
          )}
          <li>What you said is then checked by an AI model from Anthropic (Claude) or Google (Gemini), which also powers conversations and translations.</li>
          <li>If sound-by-sound scoring is turned on, the recording of that one word is sent to Microsoft Azure Speech.</li>
          <li>Voquilo does not keep your recordings. These providers process them to answer the request, under their own terms for business customers.</li>
          <li>For each AI request we log the feature, the model, its length and cost, and whether it worked, but not what you said.</li>
        </ul>
      </section>

      <section>
        <h2>Who processes data for us</h2>
        <ul>
          <li>Vercel (hosting) and Neon (database).</li>
          {ours && <li>The company that hosts our speech server.</li>}
          <li>Anthropic and Google (AI and speech), and Microsoft Azure (optional pronunciation scores).</li>
          <li>Google, if you choose “Continue with Google” to sign in.</li>
          <li>Your browser’s push service, if you turn on reminders.</li>
        </ul>
      </section>

      <section>
        <h2>Cookies and storage</h2>
        <p>We use one sign-in cookie to keep you signed in, and your device’s local storage for your settings and progress. No advertising or tracking cookies.</p>
      </section>

      <section>
        <h2>Your choices</h2>
        <ul>
          <li><strong>Download:</strong> Settings → Account → Download my data gives you a file with everything we store about you.</li>
          <li><strong>Delete:</strong> Settings → Account → Delete my account removes your account and all its data straight away. Our admin log keeps only a note that an account was deleted, without your email.</li>
          <li><strong>Forget facts:</strong> Settings → What Maya remembers.</li>
        </ul>
      </section>

      <section>
        <h2>Children</h2>
        <p>Voquilo is not meant for children under 13 (or the minimum age where you live) without a parent’s permission.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Questions or requests: contact the Voquilo team. (Contact address to be added.)</p>
      </section>
    </LegalPage>
  );
}
