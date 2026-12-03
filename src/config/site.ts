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
  /** What "your driver" says back when she picks this one. */
  reaction: string;
};

export type AtmosphereOption = {
  id: string;
  label: string;
  /** Key of an icon in components/invitation/AtmosphereStep.tsx */
  icon: "coffee" | "candle" | "party" | "view" | "heart";
  emoji: string;
  /** What "your driver" says back when she picks this one. */
  reaction: string;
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

  /**
   * The little secret code that unlocks the invitation. Give it to her however
   * you like (a text, a note...). Codes are case-insensitive; list several if
   * you want. NOTE: this is a playful gate, not real security.
   */
  access: {
    enabled: true,
    codes: ["1612"],
    hint: "Hint: the day I'm stealing you for the evening (day and month).",
    copy: {
      eyebrow: "Psst...",
      headline: "This invitation is locked",
      sub: "Enter the secret code I gave you.",
      placeholder: "Secret code",
      button: "Unlock ♡",
      wrong: [
        "Hmm, not that one. Try again, beautiful.",
        "Close... (it isn't.) One more try?",
        "My heart says you can do it. Need a hint?",
        "Okay okay, take the hint below. I believe in you.",
      ],
      needHint: "Need a hint?",
      success: "Welcome in ♡",
    },
  },

  /** localStorage key for her saved answers. Bump the version to reset. */
  storageKey: "a-little-date-for-us:v1",

  /**
   * Her answers are emailed to you through FormSubmit (free, no backend needed).
   * The FIRST submission triggers an activation email to this address: click
   * the link in it once, and every later answer arrives in your inbox.
   * Tip: after activating, FormSubmit gives you a private random alias; paste it
   * into `endpointId` to keep your real address out of the public code.
   */
  notify: {
    enabled: true,
    email: "nguyenlamcongdanh02052000@gmail.com",
    /** Optional: the random alias FormSubmit gives you after activation. */
    endpointId: "94338e6d5a3459690a3518f511a5acc9",
    subject: "She replied! ♡ A little date for us",
  },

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
      note: "I picked this day because I couldn't wait any longer, but you have the final say.",
      yes: "Yes! It's a date ♡",
      other: "I have another date in mind...",
      yesConfirmed: "Wonderful. It's a date.",
      otherMessage: "No worries. We can find a day that works for both of us.",
      pickerLabel: "Pick the day that suits you",
      pickerConfirm: "This day works for me",
      next: "Next",
      noted: "Noted. I'm clearing my whole {weekday} for you.",
    },
    food: {
      headline: "Let's make your tummy happy!",
      sub: "One very important question... what are you craving? I'll handle the rest.",
      hint: "Pick as many as you like. Choose wisely, you only get one go! 😉",
      driverSays: "Your driver says:",
      wish: "Your wish is my plan. I'll take care of the rest.",
      empty: "Choose at least one little craving to continue.",
    },
    atmosphere: {
      headline: "What kind of evening are you dreaming of?",
      sub: "Leave the planning to me. I just want to know what feels like you.",
      empty: "Choose the mood you like most.",
      hint: "One go only, so go with your heart. 😉",
      driverSays: "Your driver says:",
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
      submit: "Send my answers ♡ (final answer!)",
      submitting: "Sending...",
    },
    confirmation: {
      headline: "Well, looks like we have a date!",
      closing:
        "I can't promise the perfect evening, but I can promise that I'll do my best to make it special.",
      countdown: "A little countdown until our little adventure...",
      todoTitle: "Now it's my turn. On my list:",
      todo: [
        "Finding the perfect table, just how you like it",
        "Planning everything, so you only have to show up",
        "Making sure you smile the whole evening",
      ],
      save: "Save our little date ♡",
      saved: "Saved! Check your downloads.",
      copy: "Copy the details",
      copied: "Copied to clipboard",
      change: "Change something",
      noTakeBacks: "Answers are locked in. No take-backs! (If something is really urgent, just tell me.) ♡",
      storageWarning:
        "I couldn't remember your answers on this device, so maybe take a screenshot just in case.",
    },
    loading: "Just a moment...",
  },

  /**
   * Optional "Our Little Memories" polaroids on the confirmation page.
   * Put photos in /public/memories and list them here, e.g.
   *   { src: "/memories/01.jpg", caption: "our first trip" }
   * Leave the list empty to hide the section.
   */
  memories: [] as { src: string; caption: string }[],
  memoriesTitle: "Our little memories",

  foods: [
    { id: "seafood", label: "Seafood", emoji: "🦐", blurb: "Fresh seafood and a little seaside mood.", reaction: "Seafood! I'll peel the shrimp, you just enjoy. Deal?" },
    { id: "bbq", label: "BBQ / Grilled Food", emoji: "🥩", blurb: "A little smoky, a little cozy.", reaction: "Smoky and sizzling. I'll do the grilling, you do the smiling." },
    { id: "hotpot", label: "Hotpot", emoji: "🍲", blurb: "Warm soup, delicious food, and long conversations.", reaction: "Hotpot: warm soup, long talks, and I'll cook your veggies. You've got great taste, my love." },
    { id: "japanese", label: "Japanese Cuisine", emoji: "🍣", blurb: "Something delicate and special.", reaction: "Elegant choice. I'll do my best to match your good taste (no promises)." },
    { id: "korean", label: "Korean Food", emoji: "🍗", blurb: "A little spicy, a lot of happiness.", reaction: "Spicy and happy! I'll keep the water ready and the chicken coming." },
    { id: "italian", label: "Italian Food", emoji: "🍝", blurb: "Pasta, pizza, and a romantic atmosphere.", reaction: "Pasta for two? I'll try not to stare at you while we share dessert. (I'll fail.)" },
    { id: "vietnamese", label: "Vietnamese Food", emoji: "🍜", blurb: "Something familiar and comforting.", reaction: "Comfort food with the girl I love. Honestly, the best kind of luxury." },
    { id: "surprise", label: "Surprise Me!", emoji: "✨", blurb: "I'll leave the choice to you.", reaction: "You trust your driver completely? Say less. Get ready to be spoiled." },
  ] satisfies FoodOption[],

  /** The id of the option that is mutually exclusive with the others. */
  surpriseFoodId: "surprise",

  atmospheres: [
    { id: "cozy", label: "Cozy and quiet", icon: "coffee", emoji: "☕", reaction: "Soft lights, a quiet corner, just us. I'll save the best seat." },
    { id: "candlelight", label: "Romantic with candlelight", icon: "candle", emoji: "🕯️", reaction: "Candlelight it is. Fair warning: you'll look even prettier, which shouldn't be possible." },
    { id: "lively", label: "A lively place with good vibes", icon: "party", emoji: "🎉", reaction: "Good vibes and good food! I'll keep up. Dancing, maybe. A little." },
    { id: "view", label: "Somewhere with a beautiful view", icon: "view", emoji: "🌇", reaction: "A beautiful view for a beautiful girl. I'll try to look at the view. (Impossible.)" },
    { id: "anywhere", label: "Anywhere, as long as we're together", icon: "heart", emoji: "💗", reaction: "Anywhere, as long as we're together. That's my answer too." },
  ] satisfies AtmosphereOption[],
} as const;
