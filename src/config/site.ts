/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE DATE FOR US — main configuration
 *  Everything personal about the invitation lives in this file.
 *  (The birthday surprise lives in ./birthday.ts so it is never
 *   downloaded before the day itself.)
 * ─────────────────────────────────────────────────────────────
 */

export type FoodOption = {
  id: string;
  label: string;
  emoji: string;
  blurb: string;
};

export type AtmosphereOption = {
  id: string;
  label: string;
  /** Key of an icon in components/invitation/AtmosphereStep.tsx */
  icon: "coffee" | "candle" | "party" | "view" | "heart";
};

export const siteConfig = {
  /** Page title shown in the browser tab. Keep it free of birthday hints. */
  title: "A Little Date for Us",
  description: "A little question, just for you.",

  /** Timezone used to decide what "today" means. */
  timezone: "Asia/Ho_Chi_Minh",

  /** The proposed date, as YYYY-MM-DD. */
  inviteDate: "2026-12-16",

  /**
   * The day the website flips into Birthday Surprise Mode (YYYY-MM-DD).
   * On this day and every day after it, the birthday experience is shown.
   */
  birthdayDate: "2026-12-16",

  /** Last day she can pick as an alternative date (YYYY-MM-DD). */
  datePickerMaxDate: "2027-03-31",

  /**
   * Private preview so YOU can test the birthday mode before the day:
   *   https://your-site.vercel.app/?preview=birthday&key=<previewKey>
   *   https://your-site.vercel.app/?preview=invitation&key=<previewKey>
   * Change the key to something only you know, or set enabled: false
   * before sending her the link.
   */
  preview: { enabled: true, key: "change-me-before-sharing" },

  /** localStorage key for her saved answers. Bump the version to reset. */
  storageKey: "a-little-date-for-us:v1",

  /** Used as the title of the downloadable calendar event. */
  calendar: {
    eventTitle: "Our little date ♡",
    /** Default start time for the calendar file when she gives none. */
    defaultStart: "19:00",
    durationHours: 3,
  },

  copy: {
    hero: {
      headline: "Hey, beautiful. I have a little question for you...",
      sub: "I was thinking... what if we made a little time for just the two of us?",
      button: "Open your invitation ♡",
      envelopeCaption: "A little something, just for you",
      cardLine: "You're invited",
    },
    date: {
      headline: "Shall we have a date?",
      message:
        "I'd love to spend this evening with you. Just us, good food, and beautiful moments.",
      yes: "Yes! It's a date ♡",
      other: "I have another date in mind...",
      yesConfirmed: "Wonderful. It's a date.",
      otherMessage: "No worries. We can find a day that works for both of us.",
      pickerLabel: "Pick the day that suits you",
      pickerConfirm: "This day works for me",
      next: "Next",
    },
    food: {
      headline: "Let's make your tummy happy!",
      sub: "One very important question... what are you craving?",
      hint: "Pick as many as you like.",
      empty: "Choose at least one little craving to continue.",
    },
    atmosphere: {
      headline: "What kind of evening are you dreaming of?",
      sub: "Pick the one that feels most like you tonight.",
      empty: "Choose the mood you like most.",
    },
    extra: {
      headline: "Anything else I should know?",
      sub: "All optional. Tell me as much, or as little, as you like.",
      fields: {
        place: {
          label: "A place you love",
          placeholder: "That tiny spot you've been wanting to try...",
        },
        time: {
          label: "What time suits you?",
          placeholder: "Around 7pm? Or later, if you need to unwind first.",
        },
        requests: {
          label: "Any special requests?",
          placeholder: "Allergies, dress-up or pajamas, a certain song...",
        },
        message: {
          label: "A little message for me",
          placeholder: "Say anything. I'll read every word.",
        },
      },
      submit: "Send my answers ♡",
      submitting: "Sending...",
    },
    confirmation: {
      headline: "Well, looks like we have a date!",
      closing:
        "I can't promise the perfect evening, but I can promise that I'll do my best to make it special.",
      save: "Save our little date ♡",
      saved: "Saved! Check your downloads.",
      copy: "Copy the details",
      copied: "Copied to clipboard",
      change: "Change something",
      storageWarning:
        "I couldn't remember your answers on this device, so maybe take a screenshot just in case.",
    },
    loading: "Just a moment...",
  },

  foods: [
    { id: "seafood", label: "Seafood", emoji: "🦐", blurb: "Fresh seafood and a little seaside mood." },
    { id: "bbq", label: "BBQ / Grilled Food", emoji: "🥩", blurb: "A little smoky, a little cozy." },
    { id: "hotpot", label: "Hotpot", emoji: "🍲", blurb: "Warm soup, delicious food, and long conversations." },
    { id: "japanese", label: "Japanese Cuisine", emoji: "🍣", blurb: "Something delicate and special." },
    { id: "korean", label: "Korean Food", emoji: "🍗", blurb: "A little spicy, a lot of happiness." },
    { id: "italian", label: "Italian Food", emoji: "🍝", blurb: "Pasta, pizza, and a romantic atmosphere." },
    { id: "vietnamese", label: "Vietnamese Food", emoji: "🍜", blurb: "Something familiar and comforting." },
    { id: "surprise", label: "Surprise Me!", emoji: "✨", blurb: "I'll leave the choice to you." },
  ] satisfies FoodOption[],

  /** The id of the option that is mutually exclusive with the others. */
  surpriseFoodId: "surprise",

  atmospheres: [
    { id: "cozy", label: "Cozy and quiet", icon: "coffee" },
    { id: "candlelight", label: "Romantic with candlelight", icon: "candle" },
    { id: "lively", label: "A lively place with good vibes", icon: "party" },
    { id: "view", label: "Somewhere with a beautiful view", icon: "view" },
    { id: "anywhere", label: "Anywhere, as long as we're together", icon: "heart" },
  ] satisfies AtmosphereOption[],
} as const;
