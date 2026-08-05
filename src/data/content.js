/**
 * Single source of truth for all editable content on the site.
 * Edit this file to change any text, the music file, or the recipient's name —
 * no other file needs to change.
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

  sections: {
    welcome: {
      eyebrow: 'For someone special',
      heading: "There's something I want to tell you...",
      subtext: 'Find a quiet moment, turn on your speakers, and let me take you through it.',
      startLabel: 'Begin the story',
    },

    beginning: {
      title: 'The Beginning',
      paragraphs: [
        "Some stories start with fireworks, and some start quietly — a conversation that went a little longer than it should have, a smile that stayed on my mind after the day was over.",
        'I did not plan for you to matter this much. You just kept showing up — in the small moments, in the ordinary days — until I realized those days were not ordinary anymore.',
        "This is my attempt to put that feeling into words, one page at a time. Keep scrolling — there is more I want you to know.",
      ],
      // Optional single photo/video for this section. `type` is 'photo' or
      // 'video'; `style` picks the layout — 'portrait' (round framed medallion),
      // 'cinematic' (large single frame), or 'tilted' (small captioned polaroid).
      // Set to null to show no media here.
      media: { type: 'photo', src: '/images/memories-partners.jpeg', alt: 'The two of us, right at the start', style: 'portrait' },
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

    lookingForward: {
      title: 'Looking Forward',
      paragraphs: [
        'Whatever comes next, I hope we get to face it together — the ordinary days and the big ones alike.',
        'I am looking forward to more late-night conversations, more small moments worth remembering, and more years of getting to know you even better than I already do.',
        "Here's to everything we haven't written yet.",
      ],
    },

    birthday: {
      eyebrow: 'Happy Birthday',
      message: [
        'Today is your day, and I wanted to make sure you felt exactly how loved you are.',
        'I hope this year brings you the same warmth, patience, and joy that you give so freely to everyone around you — starting with me.',
        'Happy birthday. I am so grateful to know you, and even more grateful to love you.',
      ],
      signatureLines: ['With all my love,', 'Nae'],
      // Optional closing video, shown above the signature. Plays silently,
      // on loop, with no controls — a living photo, like the gallery clips.
      // Set to null to omit it.
      video: { src: '/videos/birthday-moment.mp4', alt: 'One more moment, just for you' },
    },
  },
};
