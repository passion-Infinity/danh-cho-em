/**
 * ─────────────────────────────────────────────────────────────
 *  BIRTHDAY SURPRISE — messages
 *  Edit freely. Each string in a list is a separate paragraph.
 *  This file is only loaded on/after the birthday date.
 * ─────────────────────────────────────────────────────────────
 */
export const birthdayConfig = {
  surprise: {
    first: "Today is not just another day...",
    second: "Today is YOUR day! ♡",
    button: "Come in",
  },

  cake: {
    caption: "Somebody made you a little something...",
    button: "Read your card",
  },

  card: {
    headline: "Happy Birthday, My Love!",
    paragraphs: [
      "Today, I just want to remind you how special you are.",
      "I hope your new age brings you endless happiness, beautiful opportunities, good health, and countless reasons to smile.",
      "Thank you for being part of my life and making ordinary days feel a little more special.",
      "May all the little wishes in your heart come true.",
      "And today, I hope you receive all the love you deserve.",
      "Happy Birthday, beautiful! ♡",
    ],
    button: "Make a wish",
  },

  wish: {
    prompt: "Close your eyes, make a wish, and blow out your candles.",
    button: "Blow out the candles",
    micButton: "or blow into your microphone",
    micListening: "Listening... give it a good gentle blow",
    micUnavailable: "Your microphone isn't available, but the button works just as well.",
    answer:
      "I hope your wish comes true. You deserve all the beautiful things in this world.",
    next: "One more thing...",
  },

  final: {
    lead: "One more thing...",
    message:
      "Thank you for choosing to share your little moments with me. Here's to more dates, more laughter, more adventures, and more memories together.",
    signature: "With love, always. ♡",
    replay: "Watch it again",
  },
} as const;
