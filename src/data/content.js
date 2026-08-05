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
        "Take your time with it, sayang. there's no rush. I just wanted you to have something to hold onto today. JANGAN MALES BACA!!!!!!!!",
      ],
    },

    story1: {
      title: 'Our first photo together! :p',
      paragraphs: [
        'Happy soalnya hasil fotonya lucu n bagus! we look good together didnt we?? hehe. Jujur gue takut foto sm lu terlalu deket soalnya lu bawa cewe lu waktu itu anjayyyy',
        'I did not plan for you to matter this much. You just kept showing up in the small moments, in the ordinary days, until I realized those days were not ordinary anymore.',
        'Anyway waktu itu aku sebenernya mau ijin gaikut foto tau karna i have another plans, cuma akhirnya aku mutusin dateng buat foto and its good decision.',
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
        'Lu tau sendiri lah how i saw u, kaya gue mikir "wah ni orang brengsek nih, gamungkin gue cinlok ama ni orang even kita bakal banyak interaksi karna kordes wakordes" disaat semua orang ngira aku bakal cinlok sama kamu, im the one yang malah ngatain mereka THERES NO WAY!!',
        "I don't remember the exact moment it changed. I just remember noticing, on an ordinary day, that I was looking forward to you more than anything else.",
        "Sebenernya juga waktu pildun aku kaget dapet dm kaya gitu dan langsung mikir kalo harus jaga jarak sama kamu cuz cewe lu galak, gue gamau ada between u and her aja waktu itu dan gamau bikin cewe lain sakit hati karna aku. The moment kamu ceritain terkait hal itu habis pildun i felt so sadd :( i wanna hold u but i cant karna aku juga nangkep kalo km ga terlalu nyaman doin physical touch kaya gitu. Sebenernya juga disitu feeling aku ke kamu pure empati and aku happy bisa denger kamu ketawa se lega itu selama kkn, aku mikirnya kaya gitu pas itu.",
      ],
    },

    story3: {
      title: "Why I'm Telling You This",
      paragraphs: [
        "I'm telling you all of this because I don't want the little things to go unsaid, especially not today.",
        'I just want you to know that my feeling its pure and i love the way u are, nggak ada rasa kasihan atau something apapun itu yang ada di pikiran kamu. Awalnya berat untuk aku mutusin semua ini, nggak bohong semua masa lalu kamu berat untuk aku terima, but trust me, sayang. I dont care anymore about ur past, lets grow together, im here, really.',
        "I hope u can trust me like i trust u, i know its not that simple but ill wait and support u.",
      ],
    },

    memories: {
      title: 'First moment i thought u look cute hmmm',
      paragraphs: [
        'I keep a quiet collection of moments with you, the conversations that ran late into the night, the little jokes that only make sense to us, the times you showed up exactly when I needed you to.',
        'KAMU DISINI LUCUUU BANGET, idk ya tapi aku merasa cuma aku yang interest sama kamu waktu itu and theres no way u felt the same HAHAHA.',
        'Disini ur laugh start sounds cute to me.',
      ],
      media: { type: 'video', src: '/videos/memories-friends.mp4', alt: 'A moment from that time together', style: 'cinematic' },
    },

    appreciation: {
      title: 'MY FAV PHOTO HEHE',
      paragraphs: [
        "U LOOK GOOD IN HERE, thanks to ur batik itu.",
        'I love this moment soalnya aku suka liat kamu interact sm bocah bocah itu, aku juga post foto bpi itu ke third dan mama papa aku blg "kok fotonya deketan, cinlok ya kamu sama yang tinggi itu" trs aku disitu blg ENGGAAAAA IH YA ITU KARNA KORDES WAKORDES AJA.',
        'Disini juga aku notice parfum kamu enak!',
      ],
      media: { type: 'photo', src: '/images/memories-group.jpeg', alt: 'Foto sama bpi but i hope theres just two of us >:(', style: 'tilted' },
    },

    futureWishes: {
      title: 'Future Wishes',
      paragraphs: [
        'Whatever comes next, I hope we get to face it together, the ordinary days and the big ones alike.',
        'I am looking forward to more late night conversations, more small moments worth remembering, and more years of getting to know you even better than I already do.',
        "SEMANGAT SAYANGKUUU, U RE NOT ALONE, iam here.",
      ],
      // Shown on this chapter's forward page-turn control instead of the
      // default hint, to build a little anticipation right before the finale.
      nextHint: 'One more thing',
    },

    birthdayChapter: {
      eyebrow: 'Happy Birthday, Sayang',
      lead: "It's finally your day, dont mention anything about turning 20 ya anjir, kamu neyebelin. I hope u winning this life sama aku ataupun nggak sama aku. I hope every plans u write terlaksana tanpa hambatan yang besar i know u can do it, baby. Semoga dunia nggak jahat lagi sama kamu, karna aku bakal marah dan sedih banget. Aku tau aku nggak bisa bantu kamu banyak, ill try my best.",
    },

    personalLetter: {
      eyebrow: 'A Letter, Just for You',
      paragraphs: [
        'Today is your day, and I wanted to make sure you felt exactly how loved you are.',
        'I hope this year brings you the same warmth, patience, and joy that you give so freely to everyone around you, starting with me :P',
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
      quote: ['I really hope that we could grow together and fix things up.', 'Once again, freely comes to me when the world gets mean to you okay??'],
      replayLabel: 'Read the story again',
    },
  },
};
