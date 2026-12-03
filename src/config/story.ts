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
      narration: "An invitation arrives. Inside: Wednesday, 16 December. Dinner. Two seats.",
      question: "Are you free that evening?",
      choices: ["Yes, I'm free", "Let me check my schedule..."],
      twists: [
        "Good. Although, even if you weren't, that evening would still be mine.",
        "No need, I checked for you. Busy or free, that evening is mine.",
      ],
      stamp: "ALREADY CHECKED ✓",
    },
    {
      kind: "uturn",
      chapter: "Chapter 2 · The Ride",
      narration: "Logistics. A woman like you should never have to look for parking.",
      question: "How will you be getting there?",
      choices: ["I'll drive myself", "Pick me up"],
      twists: [
        "Alone? Never. I'm always your driver: there with a smile, home safe, no exceptions.",
        "Obviously. Your driver collects you happily and returns you home safely. Always.",
      ],
    },
    {
      kind: "runaway",
      chapter: "Chapter 3 · The Chain of Command",
      narration: "One last administrative matter, for the record.",
      question: "Who is in charge tonight?",
      choices: ["Me. Obviously.", "You, since you planned it"],
      twists: [
        "Correct. You decide, I execute. That's the entire system.",
        "Incorrect, but modest of you. You decide, I execute. That's the entire system.",
      ],
      reactLabels: [
        "Me. Obviously.",
        "Say it again, louder. 📢",
        "The whole car heard that.",
        "Signed, stamped, filed. ✅",
      ],
      dodgeLabels: [
        "You, since you planned it",
        "Are you sure about that?",
        "The button disagrees.",
        "Wrong answer. Moving away.",
        "Try again, boss.",
        "Last chance to reconsider...",
        "Fine. It's me.",
      ],
    },
  ] satisfies StoryScene[] as StoryScene[],
  finale: {
    chapter: "Next stop",
    title: "Seatbelt on.",
    message: "A few quick decisions ahead. Try to enjoy them.",
    button: "Drive",
    vroom: "Vroom~",
  },
};
