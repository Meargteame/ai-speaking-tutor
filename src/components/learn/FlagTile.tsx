import ES from "country-flag-icons/react/3x2/ES";
import FR from "country-flag-icons/react/3x2/FR";
import IT from "country-flag-icons/react/3x2/IT";
import DE from "country-flag-icons/react/3x2/DE";
import BR from "country-flag-icons/react/3x2/BR";
import PT from "country-flag-icons/react/3x2/PT";
import JP from "country-flag-icons/react/3x2/JP";

const FLAGS: Record<string, typeof ES> = { es: ES, fr: FR, it: IT, de: DE, "pt-br": BR, "pt-pt": PT, ja: JP };

/**
 * A course's flag, from the country-flag-icons set, with rounded corners and a
 * hairline edge. Courses still being written have one too, so the language
 * lists look finished before the course is. English has no country (it is
 * taught in the learner's own language), so it gets a speech bubble on blue.
 */
export function FlagTile({ course, w = 48 }: { course: string; w?: number }) {
  const Flag = FLAGS[course];
  return (
    <span aria-hidden="true" className="block shrink-0 overflow-hidden rounded-[4px] ring-1 ring-[#00000026]" style={{ width: w, height: (w * 2) / 3 }}>
      {Flag ? (
        <Flag className="block size-full" />
      ) : (
        <svg viewBox="0 0 48 32" className="block size-full">
          <rect width="48" height="32" fill="#2E5BD8" />
          <path d="M12 7h24a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H26l-7 5v-5h-7a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
}
