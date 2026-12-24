import type { PictureWord, Story, Voice } from "@/lib/course/types";

/*
 * The English stories: two per unit, built only from words the course has
 * taught by then. Emma, the stories' traveler, is in the United States. Added
 * unit by unit with the drafter (npm run content:stories -- --course en <n>).
 */
export const stories: Story[] = [
];

/** Which recorded voice each story character speaks in. */
/* Emma speaks as maya and Jack as pip once stories land (the voice test needs a speaker in a story). */
export const storyVoices: Record<string, Voice> = {};

export const pictureWords: Record<number, PictureWord[]> = {
  2: [
    { es: "coffee", en: "coffee", picture: "☕" },
    { es: "tea", en: "tea", picture: "🍵" },
    { es: "water", en: "water", picture: "💧" },
    { es: "sandwich", en: "sandwich", picture: "🥪" },
    { es: "cookie", en: "cookie", picture: "🍪" },
    { es: "juice", en: "juice", picture: "🧃" },
  ],
  3: [
    { es: "bus", en: "bus", picture: "🚌" },
    { es: "train", en: "train", picture: "🚆" },
    { es: "airport", en: "airport", picture: "✈️" },
    { es: "station", en: "station", picture: "🚉" },
    { es: "bank", en: "bank", picture: "🏦" },
    { es: "museum", en: "museum", picture: "🏛️" },
  ],
  4: [
    { es: "apple", en: "apple", picture: "🍎" },
    { es: "orange", en: "orange", picture: "🍊" },
    { es: "banana", en: "banana", picture: "🍌" },
    { es: "tomato", en: "tomato", picture: "🍅" },
    { es: "potato", en: "potato", picture: "🥔" },
    { es: "onion", en: "onion", picture: "🧅" },
  ],
  5: [
    { es: "park", en: "park", picture: "🌳" },
    { es: "clock", en: "clock", picture: "🕐" },
    { es: "movie", en: "movie", picture: "🎬" },
  ],
  6: [
    { es: "key", en: "key", picture: "🔑" },
    { es: "passport", en: "passport", picture: "🛂" },
    { es: "elevator", en: "elevator", picture: "🛗" },
    { es: "breakfast", en: "breakfast", picture: "🍳" },
    { es: "towel", en: "towel", picture: "🧺" },
    { es: "room", en: "room", picture: "🛏️" },
  ],
  7: [
    { es: "school", en: "school", picture: "🏫" },
    { es: "mother", en: "mother", picture: "👩" },
    { es: "father", en: "father", picture: "👨" },
    { es: "brother", en: "brother", picture: "👦" },
    { es: "sister", en: "sister", picture: "👧" },
    { es: "family", en: "family", picture: "👪" },
  ],
  8: [
    { es: "hospital", en: "hospital", picture: "🏥" },
    { es: "teacher", en: "teacher", picture: "🧑‍🏫" },
    { es: "nurse", en: "nurse", picture: "🧑‍⚕️" },
    { es: "engineer", en: "engineer", picture: "👷" },
    { es: "student", en: "student", picture: "🎓" },
    { es: "phone", en: "phone", picture: "📱" },
  ],
  9: [
    { es: "hair", en: "hair", picture: "💇" },
    { es: "eyes", en: "eyes", picture: "👀" },
  ],
  10: [
    { es: "bed", en: "bed", picture: "🛏️" },
    { es: "bathroom", en: "bathroom", picture: "🚿" },
    { es: "balcony", en: "balcony", picture: "🌇" },
    { es: "window", en: "window", picture: "🪟" },
    { es: "door", en: "door", picture: "🚪" },
    { es: "kitchen", en: "kitchen", picture: "🍳" },
  ],
  11: [
    { es: "meat", en: "meat", picture: "🥩" },
    { es: "shower", en: "shower", picture: "🚿" },
  ],
  12: [
    { es: "pizza", en: "pizza", picture: "🍕" },
    { es: "guitar", en: "guitar", picture: "🎸" },
    { es: "music", en: "music", picture: "🎵" },
    { es: "football", en: "football", picture: "⚽" },
  ],
  13: [
    { es: "umbrella", en: "umbrella", picture: "☂️" },
    { es: "rain", en: "rain", picture: "🌧️" },
    { es: "snow", en: "snow", picture: "❄️" },
  ],
  14: [
    { es: "jacket", en: "jacket", picture: "🧥" },
    { es: "jeans", en: "jeans", picture: "👖" },
    { es: "shoes", en: "shoes", picture: "👟" },
    { es: "card", en: "card", picture: "💳" },
  ],
  15: [
    { es: "soup", en: "soup", picture: "🍲" },
    { es: "salad", en: "salad", picture: "🥗" },
    { es: "bread", en: "bread", picture: "🍞" },
    { es: "chicken", en: "chicken", picture: "🍗" },
    { es: "fish", en: "fish", picture: "🐟" },
    { es: "fries", en: "fries", picture: "🍟" },
  ],
  16: [
    { es: "doctor", en: "doctor", picture: "🩺" },
    { es: "headache", en: "headache", picture: "🤕" },
    { es: "fever", en: "fever", picture: "🤒" },
    { es: "cough", en: "cough", picture: "😷" },
    { es: "pill", en: "pill", picture: "💊" },
  ],
};

/** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
export const glossary: Record<string, string> = {
};
