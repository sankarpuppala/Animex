// ══════════════════════════════════════════════════
// ANIMEX DATA — Curated by Naga Siva Sankar, IISc
// ══════════════════════════════════════════════════

const CURATOR = {
  name: "Naga Siva Sankar",
  alias: "Suburu Ackerman",
  college: "IISc Bangalore",
  dept: "Mathematics and Computing",
  bio: "Sleeping all the day, Binge watch anime all night. Been watching anime since I was 12. I don't just watch.I analyze, I feel, I obsess. Every recommendation here has hit me somewhere real.",
  watching: "Re:Zero -Season 4",
  allTimeTop: "Attack on Titan",
  avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=SivaSankar&backgroundColor=1a1a2e",
  stats: { watched: 43, episodes: "4,000+", years: 7, dropped: 12 }
};

// ── TOP 10 (NEW ORDER) ────────────────────────────
const TOP10 = [
  {
    id: 1, rank: 1,
    title: "ONE PIECE",
    japanese: "ワンピース",
    genres: ["Shonen","Adventure","Fantasy"],
    year: 1999, episodes: "1100+", rating: 9.8,
    communityRating: 4.7, votes: 128400, status: "Ongoing",
    studio: "Toei Animation",
    curatorsNote: "People say it's too long. Those people haven't hit Marineford arc. The emotional payoff of 1000 episodes is like nothing else in fiction.",
    synopsis: "Monkey D. Luffy stretches more than his body — he stretches what adventure means. The world-building here is so insanely layered, Oda planned details 20 years before revealing them. This isn't just an anime, it's a life commitment.",
    image: "https://i.pinimg.com/1200x/5e/50/20/5e50206c481371c09adbe4d85601295b.jpg",
    color: "#f97316", badge: "#1 Legend",
    deepTake: "One Piece is fundamentally about found family and what it means to be free. Every villain is a broken version of the hero.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/one-piece/ep-1116", icon: "▶" }]
  },
  {
    id: 2, rank: 2,
    title: "ATTACK ON TITAN",
    japanese: "進撃の巨人",
    genres: ["Action","Dark Fantasy","Thriller"],
    year: 2013, episodes: "94", rating: 9.9,
    communityRating: 4.95, votes: 415000, status: "Completed",
    studio: "WIT Studio / MAPPA",
    curatorsNote: "The ending divided the fandom. I don't care. The journey from 'kill all titans' to understanding WHY they exist is the greatest narrative reversal in anime history.",
    synopsis: "Humanity in walls. Titans outside. Then the walls fall, and everything you thought you knew gets slowly, methodically dismantled episode by episode.",
    image: "https://i.pinimg.com/736x/bb/41/6c/bb416c3a933655f97242bd977e88e3df.jpg",
    color: "#94a3b8", badge: "#1 Rated",
    deepTake: "AoT is a war allegory. Marley vs Eldians mirrors real colonial history. Eren Yeager is both a freedom fighter and a war criminal — and both are true.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/shingeki-no-kyojin-season-2", icon: "▶" }]
  },
  {
    id: 3, rank: 3,
    title: "NARUTO",
    japanese: "ナルト",
    genres: ["Shonen","Action","Ninja"],
    year: 2002, episodes: "720", rating: 9.5,
    communityRating: 4.6, votes: 210000, status: "Completed",
    studio: "Pierrot",
    curatorsNote: "Naruto taught me that hard work beats talent. Then Shippuden taught me the world is more complicated than that. Both lessons needed.",
    synopsis: "The loser kid who nobody believed in becomes the most powerful ninja alive. But that's not the point — it's HOW he gets there, through sheer stubborn love for everyone around him.",
    image: "https://i.pinimg.com/1200x/3a/8c/63/3a8c63737ae2d94f9d4f09f477e3df34.jpg",
    color: "#f59e0b", badge: "Childhood",
    deepTake: "The Pain arc is a masterclass in moral philosophy — can peace exist without understanding suffering?",
    links: [
      { label: "AniWatch", url: "https://aniwatch.com.es/filter?keyword=naruto", icon: "▶" },
      { label: "Netflix", url: "https://www.netflix.com/search?q=naruto&jbv=80000603", icon: "N" }
    ]
  },
  {
    id: 4, rank: 4,
    title: "HUNTER X HUNTER",
    japanese: "ハンター×ハンター",
    genres: ["Shonen","Adventure","Fantasy"],
    year: 2011, episodes: "148", rating: 9.7,
    communityRating: 4.85, votes: 320000, status: "Completed",
    studio: "Madhouse",
    curatorsNote: "Madhouse made every arc feel like a different anime. Chimera Ant arc alone is a 60-episode masterpiece that redefines what shonen can do.",
    synopsis: "Gon searches for his father across a world of Hunters, dark continents, and impossible powers. Every arc reinvents the show — and somehow it just keeps getting better.",
    image: "https://i.pinimg.com/1200x/e9/fb/80/e9fb800a8c630650e11af32bbfcb7b5e.jpg",
    color: "#22c55e", badge: "Best Power System",
    deepTake: "HxH is a meditation on obsession. Every protagonist is dangerously consumed by something — Gon by his father, Killua by Gon, Kurapika by revenge.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/hunter-x-hunter-2011/ep-1", icon: "▶" }]
  },
  {
    id: 5, rank: 5,
    title: "RE:ZERO",
    japanese: "Re:ゼロから始める異世界生活",
    genres: ["Isekai","Psychological","Drama"],
    year: 2016, episodes: "50+", rating: 9.4,
    communityRating: 4.7, votes: 195000, status: "Ongoing",
    studio: "White Fox",
    curatorsNote: "Subaru is one of the most realistically broken protagonists ever written. Re:Zero takes the isekai cliché and turns it into pure psychological horror.",
    synopsis: "Subaru dies. He wakes up. He dies again. Every time he resets, the trauma stays. This is isekai stripped of all its power-fantasy comfort.",
    image: "https://i.pinimg.com/736x/aa/77/4a/aa774a16900f376f5889b3a08a75b23a.jpg",
    color: "#a855f7", badge: "Trauma Loop",
    deepTake: "Re:Zero is about confronting your worst self. Subaru's growth isn't about getting stronger — it's about learning he was never the hero he thought he was.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/re-zero-kara-hajimeru-isekai-seikatsu/ep-1", icon: "▶" }]
  },
  {
    id: 6, rank: 6,
    title: "DEMON SLAYER",
    japanese: "鬼滅の刃",
    genres: ["Shonen","Action","Supernatural"],
    year: 2019, episodes: "55+", rating: 9.6,
    communityRating: 4.8, votes: 175000, status: "Ongoing",
    studio: "ufotable",
    curatorsNote: "ufotable said 'we will make every frame a painting' and delivered. The animation alone is worth watching even with no sound.",
    synopsis: "When your sister gets turned into a demon and you have to become a demon slayer to save her — while she's in a box the whole time — that's just beautifully weird storytelling.",
    image: "https://i.pinimg.com/1200x/69/c6/8a/69c68aa15a6be16bd5fa6ee8428a72b9.jpg",
    color: "#ef4444", badge: "Masterpiece",
    deepTake: "Every villain in Demon Slayer was once a victim. Muzan is a coward, not a conqueror — and that makes him scarier.",
    links: [
      { label: "AniWatch", url: "https://aniwatch.com.es/watch/kimetsu-no-yaiba/ep-26", icon: "▶" },
      { label: "Netflix", url: "https://www.netflix.com/search?q=demon+slayer&jbv=81091393", icon: "N" }
    ]
  },
  {
    id: 7, rank: 7,
    title: "BLACK CLOVER",
    japanese: "ブラッククローバー",
    genres: ["Shonen","Action","Magic"],
    year: 2017, episodes: "170", rating: 9.0,
    communityRating: 4.4, votes: 140000, status: "Completed",
    studio: "Pierrot",
    curatorsNote: "The first 30 episodes test your patience. Push through. Asta's scream becomes the sound of pure determination. The Elf arc is straight fire.",
    synopsis: "A magic-less boy in a world of magic. He just yells louder until the universe gives in. Black Clover is shonen distilled to its rawest form.",
    image: "https://i.pinimg.com/736x/bc/d1/f6/bcd1f65137fca54b1ed32122000fec23.jpg",
    color: "#000000", badge: "Pure Shonen",
    deepTake: "Black Clover is about defiance — the powerless refusing to accept their place. Asta's anti-magic is a metaphor for breaking systemic destiny.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/black-clover/ep-1", icon: "▶" }]
  },
  {
    id: 8, rank: 8,
    title: "MONSTER",
    japanese: "モンスター",
    genres: ["Thriller","Psychological","Drama"],
    year: 2004, episodes: "74", rating: 9.5,
    communityRating: 4.9, votes: 158000, status: "Completed",
    studio: "Madhouse",
    curatorsNote: "74 episodes of slow-burn perfection. Naoki Urasawa wrote the most intelligent thriller in anime history. Johan Liebert is unforgettable.",
    synopsis: "A surgeon saves a child. That child grows up to be a serial killer. The surgeon hunts him across Germany. No flashy action — just pure psychological dread.",
    image: "https://i.pinimg.com/736x/d8/bc/29/d8bc29024ccb36542c83c0b8ae783075.jpg",
    color: "#475569", badge: "Greatest Villain",
    deepTake: "Is a life worth saving if it will destroy others? Johan Liebert is arguably the greatest anime villain ever written.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/monster/ep-1", icon: "▶" }]
  },
  {
    id: 9, rank: 9,
    title: "VINLAND SAGA",
    japanese: "ヴィンランド・サガ",
    genres: ["Action","Historical","Drama"],
    year: 2019, episodes: "48", rating: 9.6,
    communityRating: 4.8, votes: 71000, status: "Completed",
    studio: "WIT Studio / MAPPA",
    curatorsNote: "Season 2 Farmland Arc — people called it 'boring' because there were no fights. Those people fundamentally missed the point of the entire first season.",
    synopsis: "Vikings, revenge, and then — surprisingly — a meditation on what it means to live without being a warrior. One of the most mature stories in anime.",
    image: "https://i.pinimg.com/736x/65/89/d9/6589d9052e118d58bce5bc124cee9613.jpg",
    color: "#64748b", badge: "Profound",
    deepTake: "Thorfinn's journey from rage to peace is the whole thesis: a true warrior needs no sword. Askeladd is one of fiction's greatest characters.",
    links: [
      { label: "AniWatch", url: "https://aniwatch.com.es/watch/vinland-saga/ep-1", icon: "▶" },
      { label: "Netflix", url: "https://www.netflix.com/search?q=vinland&jbv=81249833", icon: "N" }
    ]
  },
  {
    id: 10, rank: 10,
    title: "CHAINSAW MAN",
    japanese: "チェンソーマン",
    genres: ["Action","Dark Fantasy","Supernatural"],
    year: 2022, episodes: "12+", rating: 9.2,
    communityRating: 4.6, votes: 165000, status: "Ongoing",
    studio: "MAPPA",
    curatorsNote: "MAPPA's animation is filthy good. Denji is the most unhinged shonen protagonist ever — he just wants bread, jam, and to touch a girl. Beautifully stupid, deeply tragic.",
    synopsis: "A poor kid with a chainsaw demon for a heart hunts other devils for the government. Sounds dumb. Becomes one of the most emotionally devastating modern anime.",
    image: "https://i.pinimg.com/736x/50/d6/f4/50d6f405c0793c8af84b7fd3c50f448b.jpg",
    color: "#dc2626", badge: "Modern Classic",
    deepTake: "Chainsaw Man is about poverty, exploitation, and how trauma turns kids into weapons. Denji's small dreams are the saddest thing in fiction.",
    links: [{ label: "AniWatch", url: "https://aniwatch.com.es/watch/chainsaw-man/ep-1", icon: "▶" }]
  }
];

// ── MOST RATED (by community score) ───────────────
const MOST_RATED = [
  { title:"Fullmetal Alchemist: Brotherhood", rating:9.15, votes:"2.1M", year:2009, studio:"Bones", tag:"#1 on MAL", img:"https://i.pinimg.com/1200x/5a/e8/ba/5ae8bafacc3fe0db459741b8fc37e82e.jpg" },
  { title:"Steins;Gate", rating:9.08, votes:"1.3M", year:2011, studio:"White Fox", tag:"Time Travel King", img:"https://i.pinimg.com/1200x/69/6e/59/696e5907b44b05c90f0d9bd29c10a522.jpg" },
  { title:"Hunter x Hunter (2011)", rating:9.05, votes:"1.8M", year:2011, studio:"Madhouse", tag:"Best Power System", img:"https://i.pinimg.com/1200x/97/c4/20/97c42011a53ad8c10cbeb4321a5df65f.jpg" },
  { title:"Gintama°", rating:9.10, votes:"890K", year:2015, studio:"Bandai Namco", tag:"Comedy GOAT", img:"https://i.pinimg.com/736x/d9/5f/4e/d95f4eb9819c1f7a1f962edc7c7f0f16.jpg" },
  { title:"Clannad: After Story", rating:9.04, votes:"780K", year:2008, studio:"Kyoto Animation", tag:"Cry Guarantee", img:"https://i.pinimg.com/1200x/af/1c/ef/af1cef18d908dab389314734f5ef5161.jpg" },
  { title:"Mob Psycho 100 II", rating:9.18, votes:"620K", year:2019, studio:"Bones", tag:"Hidden GOAT", img:"https://i.pinimg.com/1200x/4b/d4/7c/4bd47c4b8e89dd8fdd3495a8a6d380ef.jpg" }
];

// ── UNDERRATED / DEEP CONCEPT (Hidden Gems) ───────
const UNDERRATED = [
  {
    title: "Neon Genesis Evangelion",
    japanese: "新世紀エヴァンゲリオン",
    year: 1995, studio: "Gainax", rating: 8.6,
    tag: "Existential Breakdown",
    whyGem: "A complete deconstruction of the mecha genre wrapped in raw psychological honesty. Hideaki Anno turned his own depression into one of anime's most influential works.",
    img: "https://i.pinimg.com/1200x/4b/d4/7c/4bd47c4b8e89dd8fdd3495a8a6d380ef.jpg"
  },
  {
    title: "Texhnolyze",
    japanese: "テクノライズ",
    year: 2003, studio: "Madhouse", rating: 8.1,
    tag: "Nihilism: The Anime",
    whyGem: "Probably the most uncompromisingly bleak anime ever made — almost no dialogue, crushing atmosphere. A masterpiece for those who can endure it.",
    img: "https://i.pinimg.com/736x/81/a9/6e/81a96e185d138b760e6399587f252d82.jpg"
  },
  {
    title: "Mushishi",
    japanese: "蟲師",
    year: 2005, studio: "Artland", rating: 8.7,
    tag: "Meditative Masterpiece",
    whyGem: "No battles, no power systems — just quiet, hauntingly beautiful stories about humans and nature that read like visual poetry.",
    img: "https://i.pinimg.com/736x/2f/4f/1b/2f4f1b7bfa7c298ddd056212b2b49d73.jpg"
  },
  {
    title: "Made in Abyss",
    japanese: "メイドインアビス",
    year: 2017, studio: "Kinema Citrus", rating: 8.7,
    tag: "Beautiful & Devastating",
    whyGem: "The cute art style is a trap. Underneath is some of the most disturbing, gorgeously animated storytelling about obsession and sacrifice ever made.",
    img: "https://i.pinimg.com/1200x/31/8f/3f/318f3f2b51e621d963683f7212c3c621.jpg"
  },
  {
    title: "Serial Experiments Lain",
    japanese: "シリアルエクスペリメンツレイン",
    year: 1998, studio: "Triangle Staff", rating: 8.1,
    tag: "Internet as God",
    whyGem: "Made in 1998. Predicted the internet age and digital identity collapse with terrifying accuracy. More relevant every single year.",
    img: "https://i.pinimg.com/736x/4c/fe/03/4cfe0356d39d21b0b9c594e1638b60e9.jpg"
  },
  {
    title: "Ping Pong the Animation",
    japanese: "ピンポン THE ANIMATION",
    year: 2014, studio: "Tatsunoko Production", rating: 8.6,
    tag: "Sports + Philosophy",
    whyGem: "The 'ugly' art style hides one of anime's most thoughtful character studies — about ambition, talent, and what you do when you're not the hero.",
    img: "https://i.pinimg.com/1200x/82/22/38/822238cafb34dce19a0f8bcb4b3a9233.jpg"
  }
];

// ── DARK / MATURE ANIME (17+) ──────────────────────
const MATURE_ANIME = [
  {
    title: "Berserk (1997)", rating: 8.9, age: "18+",
    warning: "Extreme Violence · Trauma · Dark Themes",
    whyGem: "The Golden Age arc is one of the greatest tragedies ever animated. Guts is trauma given a body and a sword — and the Eclipse will never leave you.",
    img: "https://i.pinimg.com/1200x/a9/de/dc/a9dedcef16ff2509d4cbe81211bfaf9c.jpg"
  },
  {
    title: "Monster", rating: 9.0, age: "17+",
    warning: "Serial Killer · Psychological · Moral Ambiguity",
    whyGem: "74 episodes of slow-burn psychological dread. Johan Liebert is arguably the greatest anime villain ever written — and you'll feel every chapter.",
    img: "https://i.pinimg.com/736x/c0/c5/65/c0c56599512a70676aa5009eab2d77cf.jpg"
  },
  {
    title: "Haibane Renmei", rating: 8.2, age: "16+",
    warning: "Depression · Existential · Grief",
    whyGem: "Quietly one of the most devastating anime about depression, self-worth, and forgiveness ever made — and almost no one has seen it.",
    img: "https://i.pinimg.com/736x/13/5d/a5/135da5f15746ea0790af092f8f55aa7f.jpg"
  },
  {
    title: "Paranoia Agent", rating: 8.0, age: "17+",
    warning: "Psychological Horror · Social Commentary",
    whyGem: "Satoshi Kon's only TV series — a brutal dissection of mass hysteria and escapism that feels eerily prophetic about modern internet culture.",
    img: "https://i.pinimg.com/736x/c9/e6/ae/c9e6aede5c7c7eb75bd46f75ec5f0b28.jpg"
  },
  {
    title: "Perfect Blue", rating: 8.6, age: "18+",
    warning: "Psychological Horror · Dissociation · Stalking",
    whyGem: "Aronofsky literally bought rights to recreate one scene in Requiem for a Dream. A 1997 film about parasocial obsession that gets more relevant yearly.",
    img: "https://i.pinimg.com/736x/3a/80/77/3a80775de0e68fcf50bef9e65d8103d6.jpg"
  },
  {
    title: "Shigurui: Death Frenzy", rating: 7.8, age: "18+",
    warning: "Extreme Violence · Samurai · Body Horror",
    whyGem: "Disturbingly beautiful feudal Japan brutality. A duel told entirely through backstory — every frame painted with feudal cruelty and obsession.",
    img: "https://i.pinimg.com/736x/f9/0d/16/f90d1664a23ef84edf3f950385531c0b.jpg"
  }
];

// ── COMMUNITY QUOTES ──────────────────────────────
const COMMUNITY_QUOTES = [
  { name:"Aneesh Chavali", college:"BITS Hyderabad", quote:"Attack on Titan's ending hit me like the Rumbling itself. Still processing.", anime:"Attack on Titan", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=riya&backgroundColor=1a1a2e" },
  { name:"Praharsh", college:"IISc Bangalore", quote:"Death Note episode 25 is where I realized anime is a legitimate art form.", anime:"Death Note", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=arjun&backgroundColor=0f0f23" },
  { name:"Rithvik", college:"IISc Bangalore", quote:"Made in Abyss looked cute. I was NOT prepared. Please have someone with you.", anime:"Made in Abyss", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=priya&backgroundColor=1a0000" },
  { name:"Abhilash", college:"IIT Guwahati", quote:"Vinland Saga Season 2 has zero fights and is somehow the best season of any anime I've seen.", anime:"Vinland Saga", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=dev&backgroundColor=0a0a1a" },
  { name:"Aneesh Varla", college:"IISc Bangalore", quote:"Mushishi is what I put on when I need to remember the world is still beautiful.", anime:"Mushishi", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=meena&backgroundColor=0a1a0a" },
  { name:"Tanmay Budda", college:"IISc Bangalore", quote:"Serial Experiments Lain in 2024 is terrifying. We literally became the Wired.", anime:"Serial Experiments Lain", avatar:"https://api.dicebear.com/7.x/adventurer/svg?seed=karthik&backgroundColor=1a1a00" }
];

// ── ICONIC CHARACTERS (verified AniList CDN images) ────
const CHARACTERS = [
  { name:"Subaru Natsuki",     anime:"Re:Zero",        trait:"perseverance",   img:"https://i.pinimg.com/1200x/c1/a5/83/c1a583022c8de73de741b6e43c6f87cb.jpg" },
  { name:"Lelouch",        anime:"Code Geass",       trait:"Genius",     img:"https://i.pinimg.com/1200x/b3/ec/2c/b3ec2c350eafdab61055934f47f05b02.jpg" },
  { name:"Levi Ackerman",    anime:"Attack on Titan",  trait:"Strongest", img:"https://i.pinimg.com/1200x/40/e4/f2/40e4f222740a74b3a284a900e3fdeead.jpg" },
  { name:"Satoru Gojo",     anime:"FMA: JJK", trait:"Honoured One", img:"https://i.pinimg.com/736x/05/6c/2b/056c2b19435ff9901bddddc9881fc52d.jpg" },
  { name:"Killua Zoldyck",   anime:"Hunter x Hunter",  trait:"Loyalty",    img:"https://i.pinimg.com/736x/4e/82/a4/4e82a4168636549766de1031b0874e13.jpg" },
  { name:"Itachi Uchiha",    anime:"Naruto",           trait:"Sacrifice",  img:"https://i.pinimg.com/1200x/5c/79/49/5c79498150bcb21b1d3587c93b0368e3.jpg" },
  { name:"Asta",             anime:"Black Clover",          trait:"Never give up",   img:"https://i.pinimg.com/736x/70/39/7d/70397dc3ed0f5838872e91308820201d.jpg" },
  { name:"Himmel",   anime:"Frieren",      trait:"Hero",       img:"https://i.pinimg.com/1200x/1a/e9/45/1ae945d006a35b02536ad2440f1db9d6.jpg" }
];
