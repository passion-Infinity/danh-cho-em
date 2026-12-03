/**
 * ─────────────────────────────────────────────────────────────
 *  THE STORY — a short, silly interlude before the real questions.
 *  She "chooses", but every road leads to the same place. Edit freely.
 *  kind: "stamp"  → a big stamp slams down
 *        "uturn"  → a little car does a U-turn
 *        "runaway"→ the second button runs away from her finger
 * ─────────────────────────────────────────────────────────────
 */
export type StoryScene = {
  kind: "stamp" | "uturn" | "runaway";
  chapter: string;
  narration: string;
  question: string;
  /** Exactly two choices. */
  choices: [string, string];
  /** What the narrator says after each choice. */
  twists: [string, string];
  /** Text on the stamp (kind "stamp"). */
  stamp?: string;
  /** Labels the running button cycles through (kind "runaway"). */
  dodgeLabels?: string[];
  /** Labels the FIRST button cycles through before it finally lets her click (kind "runaway"). */
  reactLabels?: string[];
};

export const storyConfig = {
  enabled: true,
  skip: "Skip the story",
  next: "Next →",
  scenes: [
    {
      kind: "stamp",
      chapter: "Chapter 1 · The Date",
      narration:
        "Once upon a time, a beautiful girl opened a very mysterious envelope. Inside was a date: 16 December, dinner for two. And now, a very important question...",
      question: "Are you free that evening?",
      choices: ["Yes, I'm free ♡", "Hmm, let me check my schedule..."],
      twists: [
        "Perfect. And even if you weren't, that evening already belongs to me. You're welcome.",
        "No need to check. Busy or free, that evening is already mine. You're welcome.",
      ],
      stamp: "ALREADY CHECKED ✓",
    },
    {
      kind: "uturn",
      chapter: "Chapter 2 · The Ride",
      narration: "Next, logistics. You didn't think I'd let you go alone, did you?",
      question: "How would you like to get there?",
      choices: ["I'll make my own way", "Pick me up, please ♡"],
      twists: [
        "Alone? How could I? I'm always your driver: I'll pick you up with a smile and bring you home safe.",
        "Always. Your driver picks you up happily and brings you home safely. Every single time.",
      ],
    },
    {
      kind: "runaway",
      chapter: "Chapter 3 · The Tummy",
      narration: "Last one, I promise. And please answer honestly...",
      question: "Are you hungry?",
      choices: ["Starving! ♡", "Not really..."],
      twists: [
        "I knew it. Your tummy has already voted, and the result was unanimous.",
        "I knew it. Your tummy has already voted, and the result was unanimous.",
      ],
      reactLabels: [
        "Starving! ♡",
        "Wait... is that my tummy? 🐯",
        "Okay, it's REALLY loud now 🔊",
        "Fine, FEED ME! 🍽️",
      ],
      dodgeLabels: [
        "Not really...",
        "Catch me if you can!",
        "Too slow!",
        "Nope, not here!",
        "Over here! 👋",
        "You almost had me!",
        "Hehe, still free!",
        "Okay okay... maybe a little hungry",
      ],
    },
  ] satisfies StoryScene[] as StoryScene[],
  finale: {
    chapter: "Next stop",
    title: "Seatbelt on, my love.",
    message:
      "Your driver is starting the engine. Smooth road, sweet destination, and I'll let you pick the menu. (Even the date, if you must. But please say yes. 🥺)",
    button: "Let's go 🚗",
    vroom: "Vroom vroom~",
  },
};
