/* One source of truth for every concept: facts, plus the set deadline they count down to. See SOURCES.csv for every photo. */
window.IM = {
  name: 'Irina Meier',
  handle: '@irine_meier',
  line: 'Model, professional cosplayer, performer and just your superhero.',
  email: 'booking@irinameier.com',
  links: {
    instagram: 'https://www.instagram.com/irine_meier/',
    patreon: 'https://www.patreon.com/irinemeier',
    etsy: 'https://www.etsy.com/shop/IrinaMeierStore',
    youtube: 'https://www.youtube.com/channel/UC84Q7fDP_ICrpojUSs4_nDA'
  },
  credit: 'Concept preview. Photos are publicly available images of Irina Meier, used until she supplies or approves originals.',

  patreon: {
    rhythm: 'A new themed photoshoot every month. Two or three photos go public; the rest of the set is for members.',
    deadline: 'Each set closes on the last day of its month at 23:59, US Pacific time.',
    delivery: 'Rewards arrive by email at the start of the following month.',
    tiers: [
      { name: 'Silver', gets: 'A few photos from each monthly set' },
      { name: 'Gold', gets: 'A few photos from each monthly set' },
      { name: 'Platinum', gets: 'A seven-photo mini set' },
      { name: 'Sapphire', gets: 'The full monthly shoot, 30 photos or more' },
      { name: 'Diamond', gets: 'The full shoot, plus past shoots' },
      { name: 'Legendary', gets: 'The full shoot, plus past shoots' }
    ],
    perks: [
      'Signed prints and handwritten letters',
      'Up to 30% off prints, photobooks and calendars',
      'Personal replies to messages'
    ]
  },

  /* Monthly sets, from the titles of her public Patreon posts. Months for July and August 2026 follow the feed order. */
  sets: [
    { name: 'Talia Yang', from: 'Cyberpunk: Edgerunners Season 2', when: 'October 2026' },
    { name: 'Shani', from: 'The Witcher 3', when: 'September 2026', look: 'shani' },
    { name: 'The Warrior', from: 'Her own theme', when: 'August 2026' },
    { name: 'Daenerys Targaryen', from: 'Game of Thrones', when: 'July 2026', look: 'daenerys' },
    { name: 'The Forest Keeper', from: 'Her own theme', when: 'May 2026' },
    { name: 'Boa Hancock', from: 'One Piece', when: 'August 2025', look: 'boa' }
  ],
  feed: [
    { name: 'Yennefer', note: 'The Witcher' },
    { name: 'Lara Croft in Socotra', note: 'Back by request' },
    { name: 'Versailles', note: 'Now in the Secret Vault' },
    { name: 'What Happens in Vegas', note: 'Back by request' },
    { name: 'My Dark Era', note: 'Final call' }
  ],

  shop: [
    { name: '2027 Wall Calendars', note: 'Just launched. Patrons get up to 30% off.', href: 'https://www.patreon.com/irinemeier' },
    { name: 'UNIT NO.2', note: 'Her hardcover photobook. Just launched.', href: 'https://www.patreon.com/irinemeier' },
    { name: 'Signed prints', note: 'Prints and postcards from her Etsy shop.', href: 'https://www.etsy.com/shop/IrinaMeierStore' }
  ],

  press: [
    { outlet: 'Dexerto', about: 'Her Triss Merigold from The Witcher 3', href: 'https://www.dexerto.com/cosplay/incredible-witcher-cosplay-shows-gentler-side-to-fearless-triss-merigold-1319743' },
    { outlet: 'COGconnected', about: 'A 2021 feature on her work', href: 'https://cogconnected.com/2021/10/irina-meier-cosplay-2021/' },
    { outlet: 'AIPT', about: 'Her D.Va mech from Overwatch', href: 'https://aiptcomics.com/2019/03/22/overwatch-d-va-mech-cosplay-by-irine-meier/' },
    { outlet: 'AIPT', about: 'Her Triss Merigold, again', href: 'https://aiptcomics.com/2018/03/23/the-witcher-3-triss-merigold-cosplay-by-irine-meier/' },
    { outlet: 'Russia Beyond', about: 'Among the most popular Russian cosplayers', href: 'https://www.rbth.com/lifestyle/332837-5-most-popular-russian-female-cosplayers' },
    { outlet: 'VGTimes', about: 'Her Talia Yang, in the best cosplay of October 2026', href: 'https://vgtimes.com/articles/169028-best-cosplay.html' },
    { outlet: 'VGTimes', about: 'Her Daenerys Targaryen, in the best cosplay of summer 2026', href: 'https://vgtimes.com/cosplay/152284-best-cosplay-of-summer.html' },
    { outlet: 'VGTimes', about: 'Her Boa Hancock, her third One Piece character', href: 'https://vgtimes.com/news/132693-cosplayer-irina-meier-brings-one-pieces-boa-hancock-to-life.html' },
    { outlet: 'Multiplayer.it', about: 'Her Gemma from Monster Hunter Wilds, July 2025', href: 'https://multiplayer.it/notizie/cosplay-gemma-monster-hunter-wilds-irine-meier-soffre-deserto.html' },
    { outlet: 'Multiplayer.it', about: 'Her Triss Merigold for The Witcher 3 at ten, May 2025', href: 'https://multiplayer.it/notizie/cosplay-triss-merigold-irine-meier-celebra-dieci-anni-di-the-witcher-3.html' },
    { outlet: 'Multiplayer.it', about: "Her Shadowheart from Baldur's Gate 3, November 2024", href: 'https://multiplayer.it/notizie/cosplay-shadowheart-baldurs-gate-3-firmato-irine-meier-meraviglioso.html' }
  ],

  /* img = file stem in assets/photos/web (add -800.webp or -1600.webp). w/h = size of the -1600 file.
     more = further photos of the same look, each with its own img, w, h, alt (and focus).
     zoom/zoomAt = scale a same-shape crop onto her half of a composite image (layout only, the file is untouched).
     confirmed:false = no public source names the character for this photo; ask her before launch. */
  looks: [
    { id: 'talia', name: 'Talia Yang', from: 'Cyberpunk: Edgerunners Season 2', when: 'October 2026', img: 'vgtimes-2026-10-talia-yang', w: 1280, h: 1600, rarity: 'Sapphire',
      alt: 'Irina Meier as Talia Yang from Cyberpunk: Edgerunners, with long pink hair and a black face mask under blue and pink neon tubes' },
    { id: 'shani', name: 'Shani', from: 'The Witcher 3', when: 'September 2026', img: '2026-09-shani-theme', w: 1280, h: 1600, rarity: 'Sapphire',
      alt: 'Irina Meier as Shani from The Witcher 3, in a candlelit tavern holding a wooden tankard' },
    { id: 'daenerys', name: 'Daenerys Targaryen', from: 'Game of Thrones', when: 'July 2026', img: 'got-daenerys-theme', w: 1280, h: 1600, rarity: 'Sapphire',
      alt: 'Irina Meier as Daenerys Targaryen in a blue scaled vest, seated on a carved wooden chair',
      more: [{ img: 'vgtimes-2026-07-daenerys', w: 1280, h: 1600, alt: 'Irina Meier as Daenerys Targaryen in a pale draped gown, seated on a daybed and looking over her shoulder' }] },
    { id: 'boa', name: 'Boa Hancock', from: 'One Piece', when: 'August 2025', img: '2025-08-boa-hancock-theme', w: 1280, h: 1600, rarity: 'Sapphire', focus: '88% 30%', zoom: 2.2, zoomAt: '100% 28%',
      alt: 'Irina Meier as Boa Hancock, standing in sunlit water beside the manga artwork of the character' },
    { id: 'karlach', name: 'Karlach', from: "Baldur's Gate 3", when: 'Winter 2024-25', img: 'vgtimes-2025-02-karlach', w: 1080, h: 1350, rarity: 'Platinum',
      alt: "Irina Meier as Karlach from Baldur's Gate 3, with red skin and curled horns, holding a flame beside a bonfire" },
    { id: 'nami', name: 'Nami', from: 'One Piece', when: '', img: 'vgtimes-onepiece-nami-1', w: 1280, h: 1600, rarity: 'Platinum',
      alt: 'Irina Meier as Nami from One Piece in a green bikini top and jeans, holding the Straw Hat pirate flag',
      more: [{ img: 'vgtimes-onepiece-nami-2', w: 1280, h: 1600, alt: 'Irina Meier as Nami from One Piece in a pirate hat, fanning out banknotes in a stone cellar' }] },
    { id: 'robin', name: 'Nico Robin', from: 'One Piece', when: '', img: 'vgtimes-onepiece-nico-robin-1', w: 1080, h: 1350, rarity: 'Platinum', confirmed: false,
      alt: 'Irina Meier as Nico Robin from One Piece, climbing a pool ladder out of the sea, sunglasses on her head',
      more: [{ img: 'vgtimes-onepiece-nico-robin-2', w: 1280, h: 1600, alt: 'Irina Meier as Nico Robin from One Piece in an open blue jacket and pink sarong, by a bright window' }] },
    { id: 'blazer', name: 'Blonde Blazer', from: 'Dispatch', when: '2026', img: 'blonde-blazer-teaser', w: 1280, h: 1600, rarity: 'Platinum',
      alt: 'Irina Meier as Blonde Blazer in a navy satin gown with a red crystal pendant' },
    { id: 'widow', name: 'Black Widow', from: 'Marvel', when: '', img: 'black-widow-theme', w: 1067, h: 1600, rarity: 'Platinum',
      alt: 'Irina Meier as Black Widow in a black tactical suit inside an industrial hall' },
    { id: 'december', name: 'December theme', from: 'Character to confirm', when: 'December', img: 'december-theme', w: 1067, h: 1600, rarity: 'Platinum', confirmed: false,
      alt: 'Irina Meier in a white bob wig and black vinyl dress, making a heart with white gloves' },
    { id: 'tape', name: 'Project Black Tape', from: 'Tape art', when: '', img: 'project-black-tape', w: 1080, h: 1350, rarity: 'Platinum', mark: 'ModelsInfo.com watermark kept as found',
      alt: 'Irina Meier in an outfit made of iridescent tape, on desert rocks at sunset' },
    { id: 'triss', name: 'Triss Merigold', from: 'The Witcher 3', when: '2023', img: 'vgtimes-2023-04-triss-2', w: 1281, h: 1600, rarity: 'Gold',
      alt: 'Irina Meier as Triss Merigold from The Witcher 3, drinking from a wooden tankard in a tavern',
      more: [
        { img: 'vgtimes-2023-04-triss-1', w: 720, h: 900, alt: 'Irina Meier as Triss Merigold in a tooled leather bodice, by a candle sconce in a tavern' },
        /* Dexerto's composite: she is the left half, the game character the right. Portrait frames only, so the crop stays on her. */
        { img: 'dexerto-2020-triss-composite', w: 1280, h: 720, focus: '4% 50%', portraitOnly: true, alt: 'Close portrait of Irina Meier as Triss Merigold, with long auburn hair' },
        /* Dexerto, May 2020, credited to her Instagram: the game's Triss is the left half, she is the right. */
        { img: 'dexerto-2020-05-triss-composite', w: 1600, h: 900, focus: '96% 30%', portraitOnly: true, alt: 'Irina Meier with long red hair in a white off-shoulder top printed with pink flowers, in a sunlit garden' }
      ] },
    { id: 'lara', name: 'Lara Croft', from: 'Tomb Raider', when: '2021', img: 'cog-2021-featured', w: 890, h: 520, rarity: 'Gold', focus: '38% 50%',
      alt: 'Irina Meier as Lara Croft, crawling along a sandy ridge' },
    { id: 'warrior', name: 'Feathered warrior', from: 'Character to confirm', when: '2021', img: 'cog-2021-im5', w: 1280, h: 1600, rarity: 'Gold', confirmed: false,
      alt: 'Irina Meier in a feathered gold and turquoise headdress among tropical leaves' },
    { id: 'steampunk', name: 'Steampunk', from: 'Her own look', when: '2021', img: 'cog-2021-im15', w: 1200, h: 800, rarity: 'Gold', focus: '66% 40%', mark: 'Photo: Aleksey Vododokhov',
      alt: 'Irina Meier in a steampunk corset beside a vintage typewriter and iron gears' },
    { id: 'village', name: 'Village morning', from: 'Character to confirm', when: '2021', img: 'cog-2021-im9', w: 1280, h: 1600, confirmed: false,
      alt: 'Irina Meier with long red hair in a linen dress beside a fence, geese behind her' },
    { id: 'harley', name: 'Harley Quinn', from: 'DC', when: '2020', img: '2020-cutout-harley-quinn', w: 370, h: 520, rarity: 'Silver', cutout: true,
      alt: 'Irina Meier as Harley Quinn, laughing with a pistol in hand' },
    { id: 'mera', name: 'Mera', from: 'DC', when: '2020', img: '2020-cutout-mera', w: 310, h: 530, rarity: 'Silver', cutout: true,
      alt: 'Irina Meier as Mera in green scaled armour and a gold crown' },
    { id: 'blackcat', name: 'Black Cat', from: 'Marvel', when: '2020', img: '2020-cutout-black-cat', w: 328, h: 520, rarity: 'Silver', cutout: true,
      alt: 'Irina Meier as Black Cat in a black catsuit with white fur trim and a mask' },
    { id: 'ciri', name: 'Cyber Ciri', from: 'The Witcher', when: '2020', img: '2020-cutout-cyber-ciri', w: 244, h: 500, rarity: 'Silver', cutout: true,
      alt: 'Irina Meier as a cyberpunk Ciri with violet hair and glowing belt lights',
      more: [{ img: 'cog-2021-im3', w: 1279, h: 1600, alt: 'Irina Meier as a cyberpunk Ciri with silver hair, on a motorbike in a neon-lit street' }] },
    { id: 'bowsette', name: 'Bowsette', from: 'Fan character', when: '2020', img: '2020-cutout-bowsette', w: 380, h: 580, cutout: true,
      alt: 'Irina Meier as Bowsette, wearing a gold crown and black dress' },
    { id: 'hunter', name: 'Demon Hunter', from: '', when: '2020', img: '2020-cutout-demon-hunter', w: 400, h: 540, cutout: true,
      alt: 'Irina Meier as a demon hunter in leather armour with a crossbow' },
    { id: 'polka', name: 'Just me', from: 'No costume', when: '2020', img: '2020-cutout-just-me', w: 375, h: 550, rarity: 'Diamond', cutout: true,
      alt: 'Irina Meier in a navy polka dot dress, holding her glasses' },
    { id: 'evening', name: 'Just me', from: 'No costume', when: '', img: 'black-dress-modelsinfo', w: 1080, h: 1350, rarity: 'Legendary', mark: 'ModelsInfo.com watermark kept as found',
      alt: 'Irina Meier in a black evening dress in a hotel corridor' }
  ]
};

/* When the current set closes: the last day of its month at 23:59 US Pacific, daylight time included. */
(() => {
  const TZ = 'America/Los_Angeles';
  const partsIn = (date, tz) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
    .formatToParts(date).filter((p) => p.type !== 'literal').map((p) => [p.type, +p.value]));
  const offsetMin = (date, tz) => { const p = partsIn(date, tz); return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(date.getTime() / 1000) * 1000) / 60000; };
  const wallToUtc = (y, m0, d, h, mi, tz) => { const g = Date.UTC(y, m0, d, h, mi); const first = g - offsetMin(new Date(g), tz) * 60000; return new Date(g - offsetMin(new Date(first), tz) * 60000); };
  window.IM.tz = TZ;
  window.IM.deadline = (now = new Date()) => {
    const p = partsIn(now, TZ);
    let y = p.year, m0 = p.month - 1;
    for (;;) {
      const d = wallToUtc(y, m0, new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(), 23, 59, TZ);
      if (d > now) return d;
      m0 += 1; if (m0 > 11) { m0 = 0; y += 1; }
    }
  };
})();
