import type { Guide } from "@/lib/course/types";

/*
 * The unit guidebooks: the grammar and sounds behind each unit's phrases, in
 * a few short notes. The course teaches the French of France; the regional
 * notes say what changes in Canada (in the `latam` field) and, where it
 * matters, in Africa. Reviewed by a French speaker before they ship.
 *
 * `phraseNotes` are one-line "Good to know" notes for single phrases that
 * hide a trap.
 */

export const guides: Record<number, Guide> = {
};

export const phraseNotes: Record<string, string> = {};
