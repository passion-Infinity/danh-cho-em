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
        "Plot twist: I already checked your schedule. You're free. You've always been free. You're welcome.",
        "Plot twist: no need, I already checked it for you. You're free. You've always been free. You're welcome.",
      ],
      stamp: "ALREADY CHECKED ✓",
    },
    {
      kind: "uturn",
      chapter: "Chapter 2 · The Ride",
      narration: "Next, logistics. A gentleman never lets his girl travel alone.",
      question: "How would you like to get there?",
      choices: ["I'll make my own way", "Pick me up, please ♡"],
      twists: [
        "Bold of you to assume this was a choice. BEEP BEEP, U-turn! Your driver is already waiting outside.",
        "Excellent choice! Which, to be fair, was never really a choice either. Your driver is already waiting outside.",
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
      dodgeLabels: ["Not really...", "Catch me if you can!", "Too slow!", "Okay... maybe a little hungry"],
    },
  ] satisfies StoryScene[] as StoryScene[],
  finale: {
    chapter: "The End (of the story)",
    title: "Congratulations, you survived all three chapters!",
    message:
      "Since you were so brave, I'll let you decide everything else. Even the date, if you must. (But please say yes. 🥺)",
    button: "Okay, let me choose ♡",
  },
};
