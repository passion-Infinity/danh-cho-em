/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE DATE FOR US — main configuration
 *  Everything personal about the invitation lives in this file.
 *  (The birthday surprise lives in ./birthday.ts so it is never
 *   downloaded before the day itself, and the story in ./story.ts.)
 * ─────────────────────────────────────────────────────────────
 */

export type FoodOption = {
  id: string;
  label: string;
  emoji: string;
  blurb: string;
  /** A few words shown right after she picks it in a duel. */
  quip: string;
  /** Shown when this dish wins the whole tournament. */
  reaction: string;
};

export type AtmosphereOption = {
  id: string;
  label: string;
  /** Short name printed under the pin on the map. */
  short: string;
  emoji: string;
  /** Where the pin sits on the map, in percent (0–100). */
  x: number;
  y: number;
  /** Shown after she drives there. */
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
   *   https://your-site/?preview=birthday&key=<previewKey>
   *   https://your-site/?preview=invitation&key=<previewKey>
   * The same key unlocks the "host view" (email status + edit button).
   * Change it to something only you know before sharing the link.
   */
  preview: { enabled: true, key: "change-me-before-sharing" },

  /**
   * The little secret code that unlocks the invitation. Codes are
   * case-insensitive. NOTE: a playful gate, not real security.
   */
  access: {
    enabled: true,
    codes: ["1612"],
    hint: "Hint: the day I'm claiming you for the evening (day and month).",
    copy: {
      eyebrow: "Restricted",
      headline: "This invitation is locked",
      sub: "Enter the code I gave you.",
      placeholder: "Secret code",
      button: "Unlock",
      wrong: [
        "Not that one. Try again.",
        "Closer. (It wasn't.) Once more?",
        "Need a hint? I'll allow it.",
        "Fine. The hint is below.",
      ],
      needHint: "Need a hint?",
      success: "Access granted.",
    },
  },

  /**
   * Her answers are emailed to you through FormSubmit (free, no backend).
   * The first submission sends an activation email to the address below;
   * click the link once. `endpointId` is the private alias FormSubmit gives
   * you after activation (keeps the real address out of the page code).
   */
  notify: {
    enabled: true,
    email: "nguyenlamcongdanh02052000@gmail.com",
    endpointId: "94338e6d5a3459690a3518f511a5acc9",
    subject: "She replied! A little date for us",
  },

  /** localStorage key for her saved answers. Bump the version to reset. */
  storageKey: "a-little-date-for-us:v1",

  /** Calendar file + ticket defaults. */
  calendar: {
    eventTitle: "Our little date",
    defaultStart: "19:00",
    durationHours: 3,
  },

  /** Text printed on the ticket (on screen and in the downloadable image). */
  ticket: {
    title: "A Little Date for Us",
    classLabel: "ADMIT ONE + DRIVER",
    passenger: "You",
    driver: "Me",
    seat: "Front passenger, reserved",
    pickup: "At your door",
    returnLine: "Home safe, guaranteed",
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
      pickerConfirm: "This day works for me",
      next: "Next",
      noted: "Noted. I'm clearing my whole {weekday}.",
    },
    food: {
      headline: "Let's make your tummy happy!",
      sub: "Seven quick showdowns. Go with your gut, there's no undo.",
      rounds: { "8": "Quarter-final", "4": "Semi-final", "2": "Final" } as Record<string, string>,
      counter: "{n} of {total}",
      winner: "Tonight's winner",
      runnerUp: "Runner-up: {name}",
      next: "Next",
    },
    atmosphere: {
      headline: "What kind of evening are you dreaming of?",
      sub: "Tap a destination. I'll drive.",
      home: "Your place",
      next: "Next",
    },
    extra: {
      headline: "Anything else I should know?",
      sub: "All optional.",
      fields: {
        place: {
          label: "A place you love",
          placeholder: "That tiny spot you've been wanting to try...",
        },
        time: {
          label: "What time suits you?",
          placeholder: "Around 7pm? Later, if you need to unwind first.",
        },
        requests: {
          label: "Any special requests?",
          placeholder: "Allergies, dress code, a certain song...",
        },
        message: {
          label: "A little message for me",
          placeholder: "Say anything. I'll read every word.",
        },
      },
      next: "Next",
    },
    official: {
      headline: "Make it official",
      sub: "Rate your driver in advance, then sign.",
      ratingLabel: "Driver rating, pre-trip",
      ratingReplies: [
        "One star. Understood. I'll take the long road to redemption.",
        "Two stars. Harsh, but the tank is full and I'm humble.",
        "Three stars. Fair. I'm on probation.",
        "Four stars. Noted. I'll earn the fifth.",
        "Five stars, before the trip even starts. Pressure accepted.",
      ],
      signLabel: "Passenger signature",
      signHint: "Sign with your finger or mouse",
      clear: "Clear",
      send: "Send",
      needSignature: "A signature makes it official.",
    },
    processing: {
      title: "Processing your request",
      lines: [
        "Clearing the diary for {weekday}",
        "Filling the tank",
        "Ironing a shirt (reluctantly)",
        "Practising punctuality",
        "Request approved",
      ],
    },
    confirmation: {
      headline: "Well, looks like we have a date!",
      closing:
        "I can't promise the perfect evening, but I can promise that I'll do my best to make it special.",
      countdown: "Until we're on the road",
      saveTicket: "Save our little date ♡",
      saveCalendar: "Add to calendar",
      saved: "Saved. Check your downloads.",
      noTakeBacks: "Answers are locked in. No take-backs.",
      change: "Change something",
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

  /** The dishes that fight in the knockout tournament (keep exactly 8). */
  foods: [
    { id: "seafood", label: "Seafood", emoji: "🦐", blurb: "Fresh seafood and a little seaside mood.", quip: "Bold.", reaction: "Seafood. I'll handle the shells, you deliver the verdict." },
    { id: "bbq", label: "BBQ / Grilled Food", emoji: "🥩", blurb: "A little smoky, a little cozy.", quip: "Fire. Noted.", reaction: "Smoke, fire, meat. Simple and correct. I'll grill, you supervise." },
    { id: "hotpot", label: "Hotpot", emoji: "🍲", blurb: "Warm soup, delicious food, and long conversations.", quip: "A long dinner. Good.", reaction: "Hotpot is a long-conversation food. Perfect, I have a lot to say." },
    { id: "japanese", label: "Japanese Cuisine", emoji: "🍣", blurb: "Something delicate and special.", quip: "Refined.", reaction: "Precision and restraint. You'd notice if I got the wasabi wrong. I won't." },
    { id: "korean", label: "Korean Food", emoji: "🍗", blurb: "A little spicy, a lot of happiness.", quip: "Spicy. Respect.", reaction: "Spicy and brave. I'll keep the water close and my dignity out of the way." },
    { id: "italian", label: "Italian Food", emoji: "🍝", blurb: "Pasta, pizza, and a romantic atmosphere.", quip: "A classic.", reaction: "Pasta for two. I'll pretend I know what al dente means." },
    { id: "vietnamese", label: "Vietnamese Food", emoji: "🍜", blurb: "Something familiar and comforting.", quip: "Home flavours.", reaction: "Home flavours, no performance. My favourite kind of dinner." },
    { id: "surprise", label: "Surprise Me!", emoji: "✨", blurb: "I'll leave the choice to you.", quip: "Trusting me? Brave.", reaction: "Full trust, no menu. Now I have something to live up to." },
  ] satisfies FoodOption[],

  /** The "map" of evenings. Positions are percentages of the map. */
  atmospheres: [
    { id: "cozy", label: "Cozy and quiet", short: "Cozy & quiet", emoji: "☕", x: 17, y: 30, reaction: "A quiet corner, soft lights. I'll get there early and take the good seat." },
    { id: "candlelight", label: "Romantic with candlelight", short: "Candlelight", emoji: "🕯️", x: 50, y: 17, reaction: "Candlelight. Fair warning: it will not help me concentrate." },
    { id: "lively", label: "A lively place with good vibes", short: "Good vibes", emoji: "🎉", x: 82, y: 36, reaction: "Noise, laughter, good energy. I'll keep up. Dancing is unconfirmed." },
    { id: "view", label: "Somewhere with a beautiful view", short: "A view", emoji: "🌇", x: 66, y: 74, reaction: "A view it is. I'll try to look at it." },
    { id: "anywhere", label: "Anywhere, as long as we're together", short: "Anywhere", emoji: "💗", x: 24, y: 74, reaction: "Anywhere works. That's my answer too." },
  ] satisfies AtmosphereOption[],
} as const;
