# Unit 25: review notes

Read these before applying `content/drafts/de/unit-25.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “ich hatte gern einen termin” is translated 2 ways: “I'd like an appointment”, “I would like an appointment”

## Review
The language is mostly accurate and natural. However, several accept lists are broken: lesson 2 accepts anything, lesson 4 rejects natural answers, lesson 5's reply doesn't fit all the accepted answers, and the checkpoint's last turn accepts a wrong day. Fix these, and the checkpoint flow and small tip/guide inconsistencies, before the speaker's final read.

### Errors
- **Lesson 2, ask accept:** The patterns “_” and “_ _” match any word anywhere, so every answer is accepted, even “Ich weiß nicht”.
  Fix: Remove "_" and "_ _". Add "nummer ist _" and "nummer _".
- **Lesson 4, ask accept:** “Ich möchte ein Paket schicken” (no destination) is rejected, because every package pattern needs “nach”. “Ich möchte einen Brief schicken” and “Zwei Briefmarken, bitte” are also rejected.
  Fix: Add "paket schicken", "brief schicken" and "briefmarken".
- **Lesson 5, ask tip, accept and reply:** The tip invites the learner to ask to speak to someone, and the accept list allows it. But the reply “Hätten Sie am Montag Zeit?” only fits an appointment request. Also, “Ich möchte / Könnte ich mit Frau Becker sprechen” is rejected.
  Fix: Set tip to "Ask for an appointment: “Ich hätte gern einen Termin.”" and remove the "kann ich … sprechen" and "mit _ _ bitte" patterns. If you keep them, add "mit _ _ sprechen" and change the reply to fit both answers.
- **Checkpoint, turn 4 keys:** “dienstag” marks a wrong day as right. “am”, “um” and “uhr” accept answers with no day and no time, such as “Um”.
  Fix: keys: ["montag","zehn","10"]

### Suggestions
- **Lesson 1, ask reply:** The caller has only given their name. They have not said who they want, so the receptionist cannot say “ich verbinde Sie” yet.
  Fix: reply: "Guten Tag! Was kann ich für Sie tun?" / replyEn: "Hello! What can I do for you?"
- **Lesson 1, ask accept vs. guide note 2:** The accept list includes “ich bin _” and “ich bin _ _”, but the guide says “Don’t say ‘Ich bin …’ on the phone.” The course contradicts itself.
  Fix: Change the guide sentence to: "“Hier spricht …” or “Hier ist …” sounds more natural on the phone than “Ich bin …”."
- **Lesson 3, ask accept:** Natural answers are rejected: “Montag, zehn Uhr” (no am or um) and “Nächsten Montag”.
  Fix: Add "_ _ uhr" and "nachsten _".
- **Lesson 4, tip:** The “ö” in “eröffnen” is short. “Say ‘ay’” describes the long ö and misleads the learner.
  Fix: For this short “ö”, say the “e” in “bed” but round your lips. Keep the stress on the second part: air-UFF-nen. Hear it slowly, then try again.
- **Guide, note 3:** “The verb is always second” is contradicted by the example right below it, “Hätten Sie am Montag Zeit?”, where the verb comes first.
  Fix: Remember, in a statement the verb is always second: “Am Montag habe ich Zeit.”
- **Checkpoint, turn 3 to turn 4:** The receptionist never confirms the appointment. Maya then asks when it is, so the call has no ending.
  Fix: Turn 4 waiter: "Gut, Montag um zehn Uhr. Auf Wiedersehen! … Danke! Und? Wann ist mein Termin?" / en: "Good, Monday at ten. Goodbye! … (Maya, after the call) Thanks! So? When is my appointment?"
