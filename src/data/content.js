/**
 * Single source of truth for all editable content on the site.
 * Edit this file to change any text, the music file, or the recipient's name —
 * no other file needs to change.
 *
 * `scenes` holds the three intro beats (gift → envelope → cover) that play
 * once, before the book itself. `pages` holds the book's chapters in fixed
 * narrative order — see main.js's `chapterOrder` for how this array is
 * assembled into the actual book.
 */

export const content = {
  meta: {
    siteTitle: 'For Bevan Fabian',
    recipientName: 'BEBEEEEE',
    authorName: 'Nae',
  },

  music: {
    // Replace the file at assets/audio/background-music.mp3 to change the music,
    // or update this path to point at a different file in assets/audio/.
    src: '/audio/background-music.mp3',
    defaultVolume: 0.35,
  },

  scenes: {
    gift: {
      message: 'Someone prepared something special for you.',
      buttonLabel: 'Open the Gift',
    },
    envelope: {
      toLabel: 'To',
      buttonLabel: 'Break the Seal',
    },
    cover: {
      title: 'A Little Story',
      subtitlePrefix: 'For',
      startLabel: 'Open the Book',
    },
  },

  pages: {
    introduction: {
      title: 'Before We Begin',
      paragraphs: [
        "This isn't just a website. It's a small book I put together, one page at a time, just for you.",
        "Take your time with it — there's no rush. I just wanted you to have something to hold onto today.",
      ],
    },

    story1: {
      title: 'The Beginning',
      paragraphs: [
        'Some stories start with fireworks, and some start quietly — a conversation that went a little longer than it should have, a smile that stayed on my mind after the day was over.',
        'I did not plan for you to matter this much. You just kept showing up — in the small moments, in the ordinary days — until I realized those days were not ordinary anymore.',
        'This is my attempt to put that feeling into words, one page at a time. Turn the page — there is more I want you to know.',
      ],
      // Optional single photo/video for this chapter. `type` is 'photo' or
      // 'video'; `style` picks the layout — 'portrait' (round framed medallion),
      // 'cinematic' (large single frame), or 'tilted' (small captioned polaroid).
      // Set to null to show no media here.
      media: { type: 'photo', src: '/images/memories-partners.jpeg', alt: 'The two of us, right at the start', style: 'portrait' },
    },

    story2: {
      title: 'Somewhere In Between',
      paragraphs: [
        'Somewhere between the long calls and the quiet days, this stopped feeling like something new and started feeling like something steady.',
        "I don't remember the exact moment it changed. I just remember noticing, on an ordinary day, that I was looking forward to you more than anything else.",
        "That's the part nobody warns you about — how quietly the important things arrive.",
      ],
    },

    story3: {
      title: "Why I'm Telling You This",
      paragraphs: [
        "I'm telling you all of this because I don't want the little things to go unsaid, especially not today.",
        'So before we get to the memories, the thank-yous, and the birthday wishes — I wanted you to have the beginning too, in my own words.',
        "Here's everything that came after.",
      ],
    },

    memories: {
      title: 'Memories',
      paragraphs: [
        'I keep a quiet collection of moments with you — the conversations that ran late into the night, the little jokes that only make sense to us, the times you showed up exactly when I needed you to.',
        'Some memories are big and easy to point to. Most of them are small: a message that made me smile in the middle of a busy day, a laugh I still remember the sound of.',
        'Every one of them is a reason this day means something to me.',
      ],
      media: { type: 'video', src: '/videos/memories-friends.mp4', alt: 'A moment from that time together', style: 'cinematic' },
    },

    appreciation: {
      title: 'Appreciation',
      paragraphs: [
        "I don't say this enough, so let me say it clearly here: I appreciate you. The way you listen, the patience you show me, the effort you put into showing up even when things are hard.",
        'You have a way of making the people around you feel steadier, and I have felt that more times than I can count.',
        'Thank you for being exactly who you are. This world is genuinely better with you in it — and my life certainly is.',
      ],
      media: { type: 'photo', src: '/images/memories-group.jpeg', alt: 'All of us together, that night', style: 'tilted' },
    },

    futureWishes: {
      title: 'Future Wishes',
      paragraphs: [
        'Whatever comes next, I hope we get to face it together — the ordinary days and the big ones alike.',
        'I am looking forward to more late-night conversations, more small moments worth remembering, and more years of getting to know you even better than I already do.',
        "Here's to everything we haven't written yet.",
      ],
      // Shown on this chapter's forward page-turn control instead of the
      // default hint, to build a little anticipation right before the finale.
      nextHint: 'One more thing',
    },

    birthdayChapter: {
      eyebrow: 'Happy Birthday',
      lead: "It's finally your day.",
    },

    personalLetter: {
      eyebrow: 'A Letter, Just for You',
      paragraphs: [
        'Today is your day, and I wanted to make sure you felt exactly how loved you are.',
        'I hope this year brings you the same warmth, patience, and joy that you give so freely to everyone around you — starting with me.',
        'Happy birthday. I am so grateful to know you, and even more grateful to love you.',
      ],
      signatureLines: ['With all my love,'],
      // Optional closing video, shown above the signature. Plays silently,
      // on loop, with no controls — a living photo, like the gallery clips.
      // Set to null to omit it.
      video: { src: '/videos/birthday-moment.mp4', alt: 'One more moment, just for you' },
    },

    // The book's closing sequence — not a numbered chapter. Plays out on its
    // own once turned to (see ending.js): a handwritten "one more thing",
    // a last look at the name, a closing quote, then the book quietly closes
    // and the music fades. See PROJECT_SPEC.md's "Closing Experience".
    ending: {
      handwrittenLine: 'One more thing...',
      birthdayLinePrefix: 'Happy Birthday,',
      quote: ['Some stories never truly end.', 'They simply become beautiful memories.'],
      replayLabel: 'Read the story again',
    },
  },
};
