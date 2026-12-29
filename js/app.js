const app = document.getElementById('app');

const SERIES = {
  'arcane-ascension': {
    id: 'arcane-ascension',
    theme: 'arcane',
    title: 'ARCANE ASCENSION',
    subtitle: 'Heir of the Fallen God',
    tagline: '“They saw an F-Rank. The world had yet to witness his true potential.”',
    synopsis: "Aren Valerius wakes in a fallen noble house on the day of the Awakening Ceremony — and is branded F-Rank before the whole empire. But a hidden System, born from a Fallen God's last soul power, sees what the world cannot. Battle Mage, shadow dragon, a saint who doubts heaven, and a rival in golden chains — Aren will climb from humiliation to demigod, against demons and gods alike.",
    cover: 'assets/covers/arcane-ascension.webp',
    total: 85,
    titles: () => EPISODE_TITLES,
    heights: () => (typeof PAGE_HEIGHTS !== 'undefined' ? PAGE_HEIGHTS : {}),
    progressKey: 'aa-progress',
    lastKey: 'aa-last-episode',
    resumeKey: 'aa-resume',
    badges: ['Isekai', 'Battle Mage', 'Academy', 'Dungeon', 'Divine System', 'Progression'],
    seasons: [
      { n: 1, from: 1, to: 12, name: 'Season 1 — F-Rank to Shadow Seed' },
      { n: 2, from: 13, to: 28, name: 'Season 2 — Academy War & Dragon' },
      { n: 3, from: 29, to: 45, name: 'Season 3 — Divine Wing' },
      { n: 4, from: 46, to: 65, name: 'Season 4 — Demon-Divine War' },
      { n: 5, from: 66, to: 85, name: 'Season 5 — Heir of the Fallen God' },
    ],
  },
  'dont-report-that-bug': {
    id: 'dont-report-that-bug',
    theme: 'bug',
    title: "DON'T REPORT THAT BUG!",
    subtitle: 'The System is broken. Please don\'t tell anyone.',
    tagline: '“The System is broken. He\'s the only one who read the patch notes.”',
    synopsis: "Kael Vance is a broke dungeon porter with STR 1 — until a deprecated class, [Unpaid Beta-Tester], lets him see the seams in a divine System nobody has updated in a thousand years. Every exploit he uses in public gets hotfixed at dawn, an Auditor is hunting the anomaly, and his little sister's medicine won't pay for itself. Seal seven Anchor Shrines, out-cheat heaven's paperwork, and whatever you do — don't report that bug.",
    cover: 'assets/covers/dont-report-that-bug.webp',
    total: 120,
    titles: () => BUG_TITLES,
    heights: () => (typeof BUG_HEIGHTS !== 'undefined' ? BUG_HEIGHTS : {}),
    progressKey: 'bug-progress',
    lastKey: 'bug-last-episode',
    resumeKey: 'bug-resume',
    badges: ['System LitRPG', 'Tactical Action', 'Deadpan Comedy', 'Adventure', 'Exploits', 'Found Family'],
    seasons: [
      { n: 1, from: 1, to: 18, name: 'Season 1 — Ashenport & the Whispering Quarry' },
      { n: 2, from: 19, to: 38, name: 'Season 2 — Frostbound Shrine' },
      { n: 3, from: 39, to: 62, name: 'Season 3 — Iron-Railway & the Forge-Cities' },
      { n: 4, from: 63, to: 90, name: 'Season 4 — The Gilded Cloud-Market' },
      { n: 5, from: 91, to: 120, name: 'Season 5 — Upper Spire & the Maintenance Sovereign' },
    ],
  },
  'oriba': {
    id: 'oriba',
    theme: 'oriba',
    title: 'ORIBA',
    subtitle: 'Severed Edge, Iron Fist',
    tagline: '“Every magic sword he touches shatters. So he learned to punch magic off people.”',
    synopsis: "Kuroda Ren is a dirt-broke brawler-swordsman cursed by a Dead Meridian: any spirit-blade he channels cracks to iron dust in ten seconds, and he owes 300 silver ryō to an underground fighting pit. Then an outlawed ink-spirit Ledger wakes on his bandages, and his zero-range style — Steel Bind, drop-hand fist, Golden Seam — starts shattering the Bell-Mages' spells and stealing their elements. Twelve fortress Bells rule the archipelago. There used to be thirteen.",
    cover: 'assets/covers/oriba.webp',
    total: 120,
    titles: () => ORIBA_TITLES,
    heights: () => (typeof ORIBA_HEIGHTS !== 'undefined' ? ORIBA_HEIGHTS : {}),
    progressKey: 'oriba-progress',
    lastKey: 'oriba-last-episode',
    resumeKey: 'oriba-resume',
    badges: ['Pure Swordplay', 'CQC Martial Arts', 'Seal Sorcery', 'Deadpan Comedy', 'Debt & Recoil', 'Monochrome + Gold'],
    seasons: [
      { n: 1, from: 1, to: 24, name: 'Season 1 — First Bell & Tide-Silk' },
      { n: 2, from: 25, to: 48, name: 'Season 2 — Tide-Silk & Iron-Furnace' },
      { n: 3, from: 49, to: 72, name: 'Season 3 — Iron-Furnace & Ash Monasteries' },
      { n: 4, from: 73, to: 96, name: 'Season 4 — Ash Monasteries & Mirror-Court' },
      { n: 5, from: 97, to: 120, name: 'Season 5 — Mirror-Court & Apex Storm' },
    ],
  },
  'ash-of-the-fallen-sovereign': {
    id: 'ash-of-the-fallen-sovereign',
    theme: 'ash',
    title: 'ASH OF THE FALLEN SOVEREIGN',
    subtitle: 'From Fallen Baron to Founding Emperor',
    tagline: '“He died an emperor of nothing. He woke a Baron in the mud. This time, he builds it all.”',
    synopsis: "Cassian Vane died at the Demon Gate with his house destroyed, his sister shipped into a forced marriage, and his brother dead. He wakes at nineteen in the leaking manor of a barely-surviving Barony — with every past-life memory intact, in a world with no System anywhere. His only cheat is a forbidden Triple-Engine: Mana, Qi, and Blade Aura in one body, at a price his nerves will pay. Baron to Viscount to Count to Emperor — every rank earned with land, income, soldiers, and victory. No System. No mercy. One empire.",
    cover: 'assets/covers/ash-of-the-fallen-sovereign.webp',
    total: 120,
    titles: () => ASH_TITLES,
    heights: () => (typeof ASH_HEIGHTS !== 'undefined' ? ASH_HEIGHTS : {}),
    progressKey: 'ash-progress',
    lastKey: 'ash-last-episode',
    resumeKey: 'ash-resume',
    badges: ['Empire Building', 'Regression', 'No System', 'Triple-Engine', 'Swordplay & CQC', 'Politics & War'],
    seasons: [
      { n: 1, from: 1, to: 24, name: 'Season 1 — Baron to Viscount' },
      { n: 2, from: 25, to: 48, name: 'Season 2 — Viscount to Count' },
      { n: 3, from: 49, to: 72, name: 'Season 3 — Count to Marquess' },
      { n: 4, from: 73, to: 96, name: 'Season 4 — Duke of the North' },
      { n: 5, from: 97, to: 120, name: 'Season 5 — Archduke to Emperor' },
    ],
  },
  'the-last-sanctuary': {
    id: 'the-last-sanctuary',
    theme: 'sanctuary',
    title: 'THE LAST SANCTUARY',
    subtitle: 'Every door opens for someone',
    tagline: '\u201cThey opened a door for him first. Now he opens doors for everyone.\u201d',
    synopsis: "In a world swallowed by Black Fog, convoys survive by selling seats, water and protection \u2014 and leaving the seatless to die. Seo Min-Jun had no seat and no power, until Evelyn and Serin rammed a Tier 1 anomaly wolf off the road and dragged him into their vehicle's back space. His Mechanical Sequence System lets him build and repair by gesture \u2014 but every creation carries a bill: points, mental power, real materials, maintenance. Seat by seat, door by door, a moving convoy becomes the last sanctuary humanity has.",
    cover: 'assets/covers/the-last-sanctuary.webp',
    total: 132,
    titles: () => SANCTUARY_TITLES,
    heights: () => ({}),
    progressKey: 'sanctuary-progress',
    lastKey: 'sanctuary-last-episode',
    resumeKey: 'sanctuary-resume',
    badges: ['Post-Apocalyptic', 'Convoy Building', 'Mechanical Sequence', 'Found Family', 'Survival', 'Hope'],
    seasons: [
      { n: 1, from: 1, to: 30, name: 'Season 1 \u2014 Last Horizon' },
      { n: 2, from: 31, to: 63, name: 'Season 2 \u2014 The Price of a Seat' },
      { n: 3, from: 64, to: 97, name: 'Season 3 \u2014 Artificial Dawn' },
      { n: 4, from: 98, to: 132, name: 'Season 4 \u2014 Elysium' },
    ],
  },
  'last-breath-reaper': {
    id: 'last-breath-reaper',
    theme: 'breath',
    title: 'LAST BREATH REAPER',
    subtitle: 'Nobody owns another person\'s breath',
    tagline: '\u201cEvery soul leaves one last breath. He can hear them all \u2014 and each mercy costs his own.\u201d',
    synopsis: "Rio Vanitas hears the last breath of every dying soul. His mother sold hers to save him, his heart stopped, and Yoru \u2014 a Demon God sealed in his chest \u2014 breathes for him now, counting down from 10,000 breaths on his wrist. Four forbidden blades chose him: Moon, Blood, Curse and God. With Captain Serina and the demon Akane at his side, Rio cuts demons and curses alike \u2014 purify, destroy, or save \u2014 while the Breath King hunts the boy who refuses to let anyone own another person's breath.",
    cover: 'assets/covers/last-breath-reaper.webp',
    total: 150,
    titles: () => BREATH_TITLES,
    heights: () => ({}),
    progressKey: 'breath-progress',
    lastKey: 'breath-last-episode',
    resumeKey: 'breath-resume',
    badges: ['Soul Blades', 'Breath Forms', 'Domains', 'Demons & Curses', 'Mercy Cost', 'Dark Fantasy'],
    seasons: [
      { n: 1, from: 1, to: 30, name: 'Season 1 \u2014 The Boy Who Heard His Mother' },
      { n: 2, from: 31, to: 60, name: 'Season 2 \u2014 Blood Oath and Betrayal' },
      { n: 3, from: 61, to: 90, name: 'Season 3 \u2014 All Blades Mastered, All Prices Paid' },
      { n: 4, from: 91, to: 120, name: 'Season 4 \u2014 Breathless War' },
      { n: 5, from: 121, to: 150, name: 'Season 5 \u2014 Nobody Owns Breath' },
    ],
  },
  'cursed-monarch': {
    id: 'cursed-monarch',
    theme: 'cursed',
    title: 'CURSED MONARCH',
    subtitle: 'The Hero Who Came Back Wrong',
    tagline: '\u201cThey erased his name from history. He came back to write every nameless name on the wall.\u201d',
    synopsis: "Noa was the weakest porter in the hero party \u2014 and the hidden vessel Captain Dain planned to sacrifice. Betrayed, erased from history, and buried nameless, he wakes 300 years later reborn into the betrayer's own descendant family, memories intact, with Curse King Vharok sealed inside him. Every curse power costs a memory. Every shadow he raises returns at full strength, with its name. From 10 shadows to 10,000, Noa will build an army of the forgotten \u2014 and make history say their names.",
    cover: 'assets/covers/cursed-monarch.webp',
    total: 126,
    titles: () => CURSED_TITLES,
    heights: () => ({}),
    progressKey: 'cursed-progress',
    lastKey: 'cursed-last-episode',
    resumeKey: 'cursed-resume',
    badges: ['Rebirth', 'Shadow Army', 'Curse King', 'Betrayal', 'Domain', 'Names Restored'],
    seasons: [
      { n: 1, from: 1, to: 30, name: 'Season 1 \u2014 Reborn Porter' },
      { n: 2, from: 31, to: 61, name: 'Season 2 \u2014 New Party' },
      { n: 3, from: 62, to: 93, name: 'Season 3 \u2014 Nameless War' },
      { n: 4, from: 94, to: 126, name: 'Season 4 \u2014 Cursed Monarch' },
    ],
  },
  'the-last-monster-god': {
    id: 'the-last-monster-god',
    theme: 'monster',
    title: 'THE LAST MONSTER GOD',
    subtitle: 'He didn\'t inherit the throne. He buried it.',
    tagline: '\u201cThe monsters kneel. The gods are afraid. He just wanted lunch.\u201d',
    synopsis: "Cael Veyron is a markless, lazy, food-greedy low-rank hunter everyone calls useless \u2014 until an ancient monster stops a battle, kneels in the mud, and calls him Your Majesty. Monsters kneel to what he is, then argue about what he owes: kneeling is recognition, not obedience. No System, no levels \u2014 only memory, debt, and a seal thinning inside his soul, while seven eyes watch from above the clouds and Mochi, a baby dragon who claims to be an ancient destroyer, keeps growing. The throne is not waiting for Cael. The throne is hunting him.",
    cover: 'assets/covers/the-last-monster-god.webp',
    total: 121,
    titles: () => MONSTER_TITLES,
    heights: () => ({}),
    progressKey: 'monster-progress',
    lastKey: 'monster-last-episode',
    resumeKey: 'monster-resume',
    badges: ['Dark Fantasy', 'Monster Nations', 'No System', 'Kneeling Law', 'Found Family', 'Comedy'],
    seasons: [
      { n: 1, from: 1, to: 29, name: 'Season 1 \u2014 The Boy Who Wasn\'t Supposed to Exist' },
      { n: 2, from: 30, to: 59, name: 'Season 2 \u2014 The Forgotten Kingdom' },
      { n: 3, from: 60, to: 90, name: 'Season 3 \u2014 The Monster Continent' },
      { n: 4, from: 91, to: 121, name: 'Season 4 \u2014 The Last Monster God' },
    ],
  },
  'level-up-on-credit': {
    id: 'level-up-on-credit',
    theme: 'credit',
    title: 'LEVEL UP ON CREDIT',
    subtitle: 'Everyone gets a System. His gives loans.',
    tagline: '\u201cS-Rank skill. Ten seconds. Payment due tomorrow.\u201d',
    synopsis: "Ren is a broke delivery boy who awakens last \u2014 and his System does not reward him, it lends to him. Borrow any skill, even a legend's sword arm, for ten seconds; then Bibi, the tiny greedy loan-spirit, collects: monster cores, labour, secrets, kindnesses the Ledger cannot price. Default, and she repossesses something of yours \u2014 your strength, your voice, your sense of direction. With Vera Thorne, a top-ranked swordswoman terrible with money, and Grom, a giant tank who faints at blood, Ren climbs Towers that are really collection agencies \u2014 toward the oldest unpaid account in the world.",
    cover: 'assets/covers/level-up-on-credit.webp',
    total: 117,
    titles: () => CREDIT_TITLES,
    heights: () => ({}),
    progressKey: 'credit-progress',
    lastKey: 'credit-last-episode',
    resumeKey: 'credit-resume',
    badges: ['Loan System', 'Borrowed Skills', 'Tower Hunters', 'Debt Comedy', 'Found Family', 'Bibi'],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 The First Loan' },
      { n: 2, from: 28, to: 56, name: 'Season 2 \u2014 The Hunter Exam' },
      { n: 3, from: 57, to: 86, name: 'Season 3 \u2014 The Collectors' },
      { n: 4, from: 87, to: 117, name: 'Season 4 \u2014 The Final Debt' },
    ],
  },
  'golden-flash': {
    id: 'golden-flash', theme: 'golden', title: 'GOLDEN FLASH', subtitle: 'SSS-Rank Military Mall',
    tagline: '\u201cThey called his awakening worthless. Then he bought a weapon from the future.\u201d',
    synopsis: "Kang Min-Jae is a mocked F-Rank quartermaster whose Military Supply Mall sells tomorrow's arsenal \u2014 second-hand, battle-damaged, and paid for with other people's genuine astonishment. Every purchase needs crew, ammunition, fuel, maintenance, training and a licence, and every public reveal makes him a bigger target for PMCs, generals and the Void Beasts learning his silhouette. With Major Seo Yeon-hee, shield-bearer Park Do-hyun and engineer Han Ji-woo, Min-Jae builds an army that can actually be fed, fuelled and repaired \u2014 while the receipts hint the future that sold him its surplus may already be losing its war.",
    cover: 'assets/covers/golden-flash.webp', total: 118, titles: () => GOLDEN_TITLES, heights: () => ({}),
    progressKey: 'golden-progress', lastKey: 'golden-last-episode', resumeKey: 'golden-resume',
    badges: ['Military Mall', 'Shock Points', 'Future Salvage', 'Logistics War', 'Procurement Comedy', 'Void Beasts'],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 The Useless Awakening' },
      { n: 2, from: 28, to: 56, name: 'Season 2 \u2014 First Military' },
      { n: 3, from: 57, to: 86, name: 'Season 3 \u2014 Private Military War' },
      { n: 4, from: 87, to: 118, name: 'Season 4 \u2014 Golden Flash' },
    ],
  },
  'throw-the-spell-straight': {
    id: 'throw-the-spell-straight', theme: 'spell', title: 'THROW THE SPELL STRAIGHT', subtitle: 'My Sword Is Hungry!',
    tagline: '\u201cThrow it straight. My sword is hungry.\u201d',
    synopsis: "In Vespera, knights hate magic and mages despise swords. Rian Kell, a debt-ridden battlefield scavenger, finds a cracked sword core that can eat a spell only if he cuts it perfectly along its glowing seam \u2014 at least 80% precision, or the meal explodes. With Chomp, the tiny forge-imp food critic living in the blade, buff-cannon scholar Isolde Vance deliberately shooting her own partner, and shield-bearer Garrick Stone carrying spare swords like umbrellas, every enemy mage becomes both a threat and lunch \u2014 while two monopolies that erased the Spellblades decide he must be erased too.",
    cover: 'assets/covers/throw-the-spell-straight.webp', total: 124, titles: () => SPELL_TITLES, heights: () => ({}),
    progressKey: 'spell-progress', lastKey: 'spell-last-episode', resumeKey: 'spell-resume',
    badges: ['Spell-Eating Sword', 'Forge System', 'Tactical Comedy', 'Found Family', 'Chomp', 'War Fantasy'],
    seasons: [
      { n: 1, from: 1, to: 29, name: 'Season 1 \u2014 Ash-Border and the Broken Garrison' },
      { n: 2, from: 30, to: 60, name: 'Season 2 \u2014 Ruby Valley and the Mercenary City' },
      { n: 3, from: 61, to: 92, name: 'Season 3 \u2014 Dragon-Bone Wastes and the Anti-Magic Golem' },
      { n: 4, from: 93, to: 124, name: 'Season 4 \u2014 High Astral Citadel and the Eclipse Forge' },
    ],
  },
  'please-fight-me-fairly-god': {
    id: 'please-fight-me-fairly-god', theme: 'fair', title: 'PLEASE FIGHT ME FAIRLY, GOD', subtitle: 'The Level 1 Equalizer',
    tagline: '\u201cNow fight me fairly.\u201d',
    synopsis: "In a world where Level decides worth, Milo Hart is a Lv.1 porter who carries other heroes' bags. Then the Referee System chooses him: survive an enemy's three named attacks, and he can Equalize any hostile foe down to Lv.1 \u2014 dragon, guild queen, Demon King, even god. But every stripped Level must be poured into an object by sunset, or it crushes him. With Foul, the tiny golden whistle imp, a proud tiny dragon, and a legendary kettle, the weakest porter alive starts challenging the Ladder itself.",
    cover: 'assets/covers/please-fight-me-fairly-god.webp', total: 120, titles: () => FAIR_TITLES, heights: () => ({}),
    progressKey: 'fair-progress', lastKey: 'fair-last-episode', resumeKey: 'fair-resume',
    badges: ['Referee System', 'Level Equalizer', 'Porter MC', 'Tiny Dragon', 'Level Relics', 'Found Family'],
    seasons: [
      { n: 1, from: 1, to: 29, name: 'Season 1 \u2014 The Equalizer Is Wanted' },
      { n: 2, from: 30, to: 59, name: 'Season 2 \u2014 Relic Wars' },
      { n: 3, from: 60, to: 90, name: 'Season 3 \u2014 The Demon King Requests a Duel' },
      { n: 4, from: 91, to: 120, name: 'Season 4 \u2014 God at Level One' },
    ],
  },
  'the-sky-is-an-ocean': {
    id: 'the-sky-is-an-ocean', theme: 'sky', title: 'THE SKY IS AN OCEAN', subtitle: 'Fishing for Dragons',
    tagline: '\u201cNever. Grandpa said a fisher never lets go.\u201d',
    synopsis: "The sky is a colossal upside-down ocean: fish, whales and dragons swim overhead, rain is leaking seawater, and the sea level falls a little more every year. Renji Cole, a Lv.1 sky fisher, can hook anything \u2014 but his bait is his own luck, and every catch costs him accidents. When he hooks a calamity-class dragon and refuses to cut the line, the Admiralty, pirates, the Deep Court and a bounty ledger all come for the boy whose line goes all the way up \u2014 to where his grandfather has been holding the ocean for thirty years.",
    cover: 'assets/covers/the-sky-is-an-ocean.webp', total: 110, titles: () => SKY_TITLES, heights: () => ({}),
    progressKey: 'sky-progress', lastKey: 'sky-last-episode', resumeKey: 'sky-resume',
    badges: ['Sky Fishing', 'Luck Bait', 'Tide System', 'Found Family', 'Deep Court', 'Holding Together'],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 The Boy Who Fished the Sky' },
      { n: 2, from: 28, to: 55, name: 'Season 2 \u2014 Islands Above' },
      { n: 3, from: 56, to: 83, name: 'Season 3 \u2014 The Falling Sea' },
      { n: 4, from: 84, to: 110, name: 'Season 4 \u2014 The Deep Above' },
    ],
  },
  'the-map-that-bleeds': {
    id: 'the-map-that-bleeds', theme: 'atlas', title: 'THE MAP THAT BLEEDS', subtitle: 'The Boy Who Redraws the World',
    tagline: '\u201cPlease stop bleeding on geography.\u201d',
    synopsis: "The nine continents are the bodies of nine dead gods, and the ninth is still alive \u2014 asleep, dreaming, and moving a little further every night. Kael Rune, a Lv.1 cartographer, can redraw any place he has walked and make the world obey the map \u2014 but the ink is his own blood, and every erasure costs a memory. Arrested for unlicensed geography after his village wakes up in a desert, Kael is bought by sky-pirate queen Vespera Gale and dragged across a world that will not stay still, searching for his sister Sera, who was erased from every map ever drawn.",
    cover: 'assets/covers/the-map-that-bleeds.webp', total: 110, titles: () => MAP_TITLES, heights: () => ({}),
    progressKey: 'map-progress', lastKey: 'map-last-episode', resumeKey: 'map-resume',
    badges: ['Living Cartography', 'Blood Ink', 'Atlas System', 'Compass the Fox', 'Erasure Price', 'Found Family'],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 Unlicensed Geography' },
      { n: 2, from: 28, to: 55, name: 'Season 2 \u2014 The Continent Turns' },
      { n: 3, from: 56, to: 83, name: 'Season 3 \u2014 The Erasure War' },
      { n: 4, from: 84, to: 110, name: 'Season 4 \u2014 The Living Continent' },
    ],
  },
  'chant-or-die-mage': {
    id: 'chant-or-die-mage', theme: 'verse', title: 'CHANT OR DIE, MAGE!', subtitle: 'The Rhyming Spellblade',
    tagline: '\u201cO flame that sleeps in dragon\u2019s breath, awake and dance the dance of death!\u201d',
    synopsis: "Kael Thorne is a Lv.1 mage who can only cast in rhyming poetry \u2014 two lines for a spark, four for a firestorm, eight for a dragon, sixteen for a city. Every verse must be new, every rhyme must land, and if he is interrupted mid-poem the gathered power detonates through him. Expelled from the Academy, mocked by silent battle-mages, and haunted by his dead master who never finished the sixteenth line, Kael fights earplug squads, silence fields and rhyme-stealing church poets with a sword named Verse and a parrot who finishes his lines \u2014 badly.",
    cover: 'assets/covers/chant-or-die-mage.webp', total: 110, titles: () => CHANT_TITLES, heights: () => ({}),
    progressKey: 'chant-progress', lastKey: 'chant-last-episode', resumeKey: 'chant-resume',
    badges: ['Verse Magic', 'Rhyme or Fizzle', 'Spellblade', 'Echo the Parrot', 'Backlash Risk', 'Found Family'],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 The Boy Who Failed the Ten Lines' },
      { n: 2, from: 28, to: 55, name: 'Season 2 \u2014 Silence Fields' },
      { n: 3, from: 56, to: 83, name: 'Season 3 \u2014 The Rhyme War' },
      { n: 4, from: 84, to: 110, name: 'Season 4 \u2014 The Sixteenth Line' },
    ],
  },
  'wrong-door-sorry': {
    id: 'wrong-door-sorry', theme: 'door', title: 'WRONG DOOR, SORRY!', subtitle: 'Every Door Is the Wrong Door',
    tagline: '\u201cSorry! Wrong door!\u201d',
    synopsis: "Talis is a courier in a world where every door is a portal \u2014 and he has a gift for opening exactly the wrong one. A delivery to a lighthouse lands him in a bodyguard\u2019s staircase; a knock meant for a bakery opens onto a war council. With Mira the bodyguard, Brok the door-maker, and a lantern that sparks at lies, Talis runs packages through Fog-Harbor, the Hinge Academy and the Sun-Citadel while the Lock-Seal squad hunts the boy whose wrong doors keep arriving at the right place \u2014 all the way to the First Door, and home.",
    cover: 'assets/covers/wrong-door-sorry.webp', total: 122, titles: () => WRONG_DOOR_TITLES, heights: () => ({}),
    progressKey: 'door-progress', lastKey: 'door-last-episode', resumeKey: 'door-resume',
    badges: ['Portal Doors', 'Courier Chaos', 'Knock System', 'Wrong-Door Comedy', 'Found Family', 'Destination: Home'],
    seasons: [
      { n: 1, from: 1, to: 28, name: 'Season 1 \u2014 Fog-Harbor and the Lighthouse' },
      { n: 2, from: 29, to: 58, name: 'Season 2 \u2014 The Hinge Academy' },
      { n: 3, from: 59, to: 90, name: 'Season 3 \u2014 The Lock-Seal Hunt' },
      { n: 4, from: 91, to: 122, name: 'Season 4 \u2014 The Sun-Citadel and the First Door' },
    ],
  },
  'the-train-that-never-stops': {
    id: 'the-train-that-never-stops', theme: 'rail', title: 'THE TRAIN THAT NEVER STOPS', subtitle: 'Punch My Ticket to Heaven',
    tagline: '\u201cSorry. I punched it wrong.\u201d',
    synopsis: "Humanity lives on a thousand-car train crossing an endless void, where the front cars are palaces, the back cars are slums, tickets are paid for in memories, and once a year the last car is uncoupled and dropped into the dark with everyone inside. Juno Vale, a Lv.1 ticket-puncher from the last car, discovers that the way he punches a ticket rewrites the passenger's destination \\u2014 he can send the poor to paradise and an army to prison, but every change costs him one of his own memories, and he can never punch his own ticket.",
    cover: 'assets/covers/the-train-that-never-stops.webp', total: 110, titles: () => TRAIN_TITLES, heights: () => ({}),
    progressKey: 'train-progress', lastKey: 'train-last-episode', resumeKey: 'train-resume',
    badges: ["Memory Tickets", "Destination Punch", "Thousand Cars", "Dropping Day", "Class War", "Found Family"],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 The Wrong Punch' },
      { n: 2, from: 28, to: 55, name: 'Season 2 \u2014 Up the Line' },
      { n: 3, from: 56, to: 83, name: 'Season 3 \u2014 The Memory Market' },
      { n: 4, from: 84, to: 110, name: 'Season 4 \u2014 Your Seat' },
    ],
  },
  'my-shadow-works-the-night-shift': {
    id: 'my-shadow-works-the-night-shift', theme: 'ash', title: 'MY SHADOW WORKS THE NIGHT SHIFT', subtitle: 'I Sleep, My Shadow Grinds',
    tagline: '\u201cWE NEED TO TALK ABOUT MY SALARY.\u201d',
    synopsis: "Renji Vale, 23, Lv. 1, is the Day Guild's most useless clerk, passed over for promotion eleven times. What nobody knows is that when he falls asleep at night, his shadow stands up, leaves his body, and goes to work: clearing dungeons, killing night bosses, and bringing home loot. Renji wakes up leveled, bruised, richer, and with no memory of any of it. Then the shadow starts leaving notes on the wall: Boss killed today. Day off tomorrow. \u2014 Shade",
    cover: 'assets/covers/my-shadow-works-the-night-shift.webp', total: 110, titles: () => SHADOW_TITLES, heights: () => ({}),
    progressKey: 'shadow-progress', lastKey: 'shadow-last-episode', resumeKey: 'shadow-resume',
    badges: ["Night Shift", "Salary Notes", "Day Off", "Shared Body", "Found Family", "Brothers"],
    seasons: [
      { n: 1, from: 1, to: 27, name: 'Season 1 \u2014 Clock In' },
      { n: 2, from: 28, to: 55, name: 'Season 2 \u2014 Night Court' },
      { n: 3, from: 56, to: 83, name: 'Season 3 \u2014 The Watchman' },
      { n: 4, from: 84, to: 110, name: 'Season 4 \u2014 Day Off Tomorrow' },
    ],
  },
};

let currentSeries = null;
let currentEpisode = 0;
let saveTimer = null;

const pad = (n, w) => String(n).padStart(w, '0');
const seasonOf = (s, ep) => s.seasons.find(x => ep >= x.from && ep <= x.to);
const epDir = (s, ep) => `series/${s.id}/season-${pad(seasonOf(s, ep).n, 2)}/episode-${pad(ep, 2)}`;
const epCover = (s, ep) => `${epDir(s, ep)}/00.webp`;
const epPage = (s, ep, p) => `${epDir(s, ep)}/${pad(p, 2)}.webp`;
const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

function getProgress(s) {
  try { return JSON.parse(localStorage.getItem(s.progressKey) || 'null'); }
  catch (e) { return null; }
}
function lastRead(s) {
  const p = getProgress(s);
  return p && p.ep ? p.ep : parseInt(localStorage.getItem(s.lastKey) || '0', 10);
}

function saveProgress() {
  if (!currentSeries || !currentEpisode) return;
  const imgs = document.querySelectorAll('.pages img');
  if (!imgs.length) return;
  const y = window.scrollY + 80;
  let page = 0, frac = 0;
  imgs.forEach((img, i) => {
    const top = img.offsetTop, h = img.offsetHeight || 1;
    if (y >= top) { page = i; frac = Math.min(1, Math.max(0, (y - top) / h)); }
  });
  const data = { ep: currentEpisode, page, frac, scrollY: window.scrollY, ts: Date.now() };
  localStorage.setItem(currentSeries.progressKey, JSON.stringify(data));
  localStorage.setItem(currentSeries.lastKey, String(currentEpisode));
}

function resumeEpisode(seriesId, ep) {
  const s = SERIES[seriesId];
  sessionStorage.setItem(s.resumeKey, '1');
  location.hash = `#/${seriesId}/episode/${ep}`;
}
window.resumeEpisode = resumeEpisode;

function setTheme(seriesId) {
  const theme = seriesId && SERIES[seriesId] ? SERIES[seriesId].theme : null;
  for (const s of Object.values(SERIES)) {
    document.body.classList.toggle('theme-' + s.theme, s.theme === theme);
  }
}

function episodeCards(s, from, to) {
  const last = lastRead(s);
  const titles = s.titles();
  let html = '<div class="grid">';
  for (let ep = from; ep <= to; ep++) {
    const badge = ep === last ? '<span class="readBadge">Continue here</span>' : '';
    html += `<a class="epCard" href="#/${s.id}/episode/${ep}">${badge}
      <img loading="lazy" src="${epCover(s, ep)}" alt="Episode ${ep} cover">
      <div class="meta"><div class="num">EPISODE ${ep}</div>
      <div class="title">${esc(titles[ep])}</div></div></a>`;
  }
  return html + '</div>';
}

function seasonSection(s, active) {
  const season = s.seasons[active - 1];
  let tabs = '<div class="seasonTabs">';
  for (const x of s.seasons) {
    tabs += `<button class="${x.n === active ? 'active' : ''}" onclick="location.hash='#/${s.id}/episodes/${x.n}'">Season ${x.n}</button>`;
  }
  tabs += '</div>';
  return tabs + `<h2>${season.name}</h2>` + episodeCards(s, season.from, season.to);
}

function continueBtn(s) {
  const p = getProgress(s);
  if (p && p.ep >= 1 && p.ep <= s.total) {
    return `<button class="btn" onclick="resumeEpisode('${s.id}', ${p.ep})">Continue Episode ${p.ep} — Page ${(p.page || 0) + 1}</button>
       <a class="btn secondary" href="#/${s.id}/episode/1">Start from Episode 1</a>`;
  }
  return `<a class="btn" href="#/${s.id}/episode/1">Start Reading — Episode 1</a>`;
}

const ARTWORK = {
  "arcane-ascension": [
    {
      "src": "assets/artwork/arcane-ascension/00-main-cover.webp",
      "label": "Main Cover"
    },
    {
      "src": "assets/artwork/arcane-ascension/01-main-character.webp",
      "label": "Main Character"
    },
    {
      "src": "assets/artwork/arcane-ascension/02-friend.webp",
      "label": "Friend"
    },
    {
      "src": "assets/artwork/arcane-ascension/03-family.webp",
      "label": "Family"
    },
    {
      "src": "assets/artwork/arcane-ascension/04-rival.webp",
      "label": "Rival"
    },
    {
      "src": "assets/artwork/arcane-ascension/05-enemy.webp",
      "label": "Enemy"
    },
    {
      "src": "assets/artwork/arcane-ascension/06-environment.webp",
      "label": "Environment"
    },
    {
      "src": "assets/artwork/arcane-ascension/07-adult-female.webp",
      "label": "Adult Female"
    },
    {
      "src": "assets/artwork/arcane-ascension/08-teacher-guild-merchant.webp",
      "label": "Teacher Guild Merchant"
    }
  ],
  "dont-report-that-bug": [
    {
      "src": "assets/artwork/dont-report-that-bug/00-main-cover.webp",
      "label": "Main Cover"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/01-main-character.webp",
      "label": "Main Character"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/02-friend.webp",
      "label": "Friend"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/03-family-rival-helper.webp",
      "label": "Family Rival Helper"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/04-rival.webp",
      "label": "Rival"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/05-enemy.webp",
      "label": "Enemy"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/06-environment.webp",
      "label": "Environment"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/07-adult-female.webp",
      "label": "Adult Female"
    },
    {
      "src": "assets/artwork/dont-report-that-bug/08-system.webp",
      "label": "System"
    }
  ],
  "oriba": [
    {
      "src": "assets/artwork/oriba/00-main-cover.webp",
      "label": "Main Cover"
    },
    {
      "src": "assets/artwork/oriba/01-main-character.webp",
      "label": "Main Character"
    },
    {
      "src": "assets/artwork/oriba/03-family-rival-friend-helper.webp",
      "label": "Family Rival Friend Helper"
    },
    {
      "src": "assets/artwork/oriba/06-environment.webp",
      "label": "Environment"
    },
    {
      "src": "assets/artwork/oriba/07-adult-female.webp",
      "label": "Adult Female"
    },
    {
      "src": "assets/artwork/oriba/09-scene-people.webp",
      "label": "Scene People"
    }
  ],
  "ash-of-the-fallen-sovereign": [
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/00-main-cover.webp",
      "label": "Main Cover"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/01-main-character.webp",
      "label": "Main Character"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/02-friend-helper-butler.webp",
      "label": "Friend Helper Butler"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/03-family.webp",
      "label": "Family"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/04-rival.webp",
      "label": "Rival"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/05-enemy.webp",
      "label": "Enemy"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/06-environment.webp",
      "label": "Environment"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/07-adult-female.webp",
      "label": "Adult Female"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/08-teacher-guild-merchant.webp",
      "label": "Teacher Guild Merchant"
    },
    {
      "src": "assets/artwork/ash-of-the-fallen-sovereign/09-scene-people.webp",
      "label": "Scene People"
    }
  ],
  "the-last-sanctuary": [
    { "src": "assets/artwork/the-last-sanctuary/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/the-last-sanctuary/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/the-last-sanctuary/02-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/the-last-sanctuary/03-convoy-followers.webp", "label": "Convoy Followers" },
    { "src": "assets/artwork/the-last-sanctuary/04-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/the-last-sanctuary/05-seol-ah-ice.webp", "label": "Seol-ah \u2014 Ice Sequence" },
    { "src": "assets/artwork/the-last-sanctuary/06-serin-verdant.webp", "label": "Serin \u2014 Verdant" },
    { "src": "assets/artwork/the-last-sanctuary/07-demo-chapter1.webp", "label": "Demo \u2014 Chapter 1" },
    { "src": "assets/artwork/the-last-sanctuary/08-demo-fight.webp", "label": "Demo \u2014 Fight" }
  ],
  "last-breath-reaper": [
    { "src": "assets/artwork/last-breath-reaper/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/last-breath-reaper/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/last-breath-reaper/02-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/last-breath-reaper/03-environment-domains.webp", "label": "Environment & Domains" },
    { "src": "assets/artwork/last-breath-reaper/04-four-forbidden-blades.webp", "label": "Four Forbidden Blades" },
    { "src": "assets/artwork/last-breath-reaper/05-eclipse-god-blade.webp", "label": "Eclipse God Blade" },
    { "src": "assets/artwork/last-breath-reaper/06-demo-chapter1.webp", "label": "Demo \u2014 Chapter 1" },
    { "src": "assets/artwork/last-breath-reaper/07-demo-bankai-domain.webp", "label": "Demo \u2014 Bankai & Domain" },
    { "src": "assets/artwork/last-breath-reaper/08-demo-final-merge.webp", "label": "Demo \u2014 Final Merge" }
  ],
  "cursed-monarch": [
      {
          "src": "assets/artwork/cursed-monarch/00-main-cover.webp",
          "label": "Main Cover"
      },
      {
          "src": "assets/artwork/cursed-monarch/01-art-style-and-main-character-noa.webp",
          "label": "Noa — Main Character"
      },
      {
          "src": "assets/artwork/cursed-monarch/02-female-leads-elise-kira.webp",
          "label": "Elise & Kira"
      },
      {
          "src": "assets/artwork/cursed-monarch/03-new-party-lucan-borin-sylvara.webp",
          "label": "New Party — Lucan, Borin, Sylvara"
      },
      {
          "src": "assets/artwork/cursed-monarch/04-family-dainhart.webp",
          "label": "House Dainhart"
      },
      {
          "src": "assets/artwork/cursed-monarch/05-old-party-dain-mira-brom-vael.webp",
          "label": "Old Party — Dain, Mira, Brom, Vael"
      },
      {
          "src": "assets/artwork/cursed-monarch/06-enemies-vharok-demon-kings-church.webp",
          "label": "Enemies — Vharok & the Church"
      },
      {
          "src": "assets/artwork/cursed-monarch/07-shadow-generals-army.webp",
          "label": "Shadow Generals & Army"
      },
      {
          "src": "assets/artwork/cursed-monarch/08-adult-female-cast.webp",
          "label": "Adult Female Cast"
      },
      {
          "src": "assets/artwork/cursed-monarch/09-scene-people-academy-church-town.webp",
          "label": "Scene People — Academy, Church, Town"
      },
      {
          "src": "assets/artwork/cursed-monarch/10-environment-places.webp",
          "label": "Environment & Places"
      },
      {
          "src": "assets/artwork/cursed-monarch/11-themed-text-boxes-system-ui.webp",
          "label": "Themed Text Boxes & System UI"
      },
      {
          "src": "assets/artwork/cursed-monarch/12-shadow-soldiers-army-expanded.webp",
          "label": "Shadow Army Expanded"
      },
      {
          "src": "assets/artwork/cursed-monarch/13-demo-panel-ch1-porter-death.webp",
          "label": "Demo — Chapter 1 Porter Death"
      },
      {
          "src": "assets/artwork/cursed-monarch/14-demo-panel-domain-vs-kira.webp",
          "label": "Demo — Domain vs Kira"
      },
      {
          "src": "assets/artwork/cursed-monarch/15-demo-panel-finale-10000.webp",
          "label": "Demo — Finale 10,000"
      },
      {
          "src": "assets/artwork/cursed-monarch/16-demo-panel-full-dialogue.webp",
          "label": "Demo — Full Dialogue"
      }
  ],
  "the-last-monster-god": [
    { "src": "assets/artwork/the-last-monster-god/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/the-last-monster-god/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/the-last-monster-god/02-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/the-last-monster-god/03-family-rival-helper.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/the-last-monster-god/04-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/the-last-monster-god/05-demo-kneel.webp", "label": "Demo — The Kneeling" },
    { "src": "assets/artwork/the-last-monster-god/06-demo-fight.webp", "label": "Demo — Fight" }
  ],
  "level-up-on-credit": [
    { "src": "assets/artwork/level-up-on-credit/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/level-up-on-credit/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/level-up-on-credit/02-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/level-up-on-credit/03-family-rival-helper.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/level-up-on-credit/04-scene-people-foes.webp", "label": "Scene People & Foes" },
    { "src": "assets/artwork/level-up-on-credit/05-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/level-up-on-credit/06-demo-loan-shield.webp", "label": "Demo — The Loan Shield" },
    { "src": "assets/artwork/level-up-on-credit/07-demo-guild-bank.webp", "label": "Demo — Guild Bank" },
    { "src": "assets/artwork/level-up-on-credit/08-demo-fight.webp", "label": "Demo — Fight" }
  ],
  "golden-flash": [
    { "src": "assets/artwork/golden-flash/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/golden-flash/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/golden-flash/02-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/golden-flash/03-family-rival-helper.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/golden-flash/04-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/golden-flash/05-demo-scene.webp", "label": "Demo Scene" },
    { "src": "assets/artwork/golden-flash/06-demo-fight.webp", "label": "Demo Fight" }
  ],
  "throw-the-spell-straight": [
    { "src": "assets/artwork/throw-the-spell-straight/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/throw-the-spell-straight/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/throw-the-spell-straight/02-family-rival-helper.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/throw-the-spell-straight/03-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/throw-the-spell-straight/04-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/throw-the-spell-straight/05-demo-scene.webp", "label": "Demo Scene" },
    { "src": "assets/artwork/throw-the-spell-straight/06-demo-fight.webp", "label": "Demo Fight" }
  ],
  "please-fight-me-fairly-god": [
    { "src": "assets/artwork/please-fight-me-fairly-god/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/please-fight-me-fairly-god/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/please-fight-me-fairly-god/02-family-rival-helper.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/please-fight-me-fairly-god/03-adult-female.webp", "label": "Adult Female" },
    { "src": "assets/artwork/please-fight-me-fairly-god/04-new-adult-female.webp", "label": "New Adult Female" },
    { "src": "assets/artwork/please-fight-me-fairly-god/05-new-male-cast.webp", "label": "New Male Cast" },
    { "src": "assets/artwork/please-fight-me-fairly-god/06-lilia-group.webp", "label": "Princess Lilia Group" },
    { "src": "assets/artwork/please-fight-me-fairly-god/07-environment.webp", "label": "Environment" },
    { "src": "assets/artwork/please-fight-me-fairly-god/08-demo-fight.webp", "label": "Demo Fight" },
    { "src": "assets/artwork/please-fight-me-fairly-god/09-womens-duel.webp", "label": "Women's Duel" }
  ],
  "the-sky-is-an-ocean": [
    { "src": "assets/artwork/the-sky-is-an-ocean/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/the-sky-is-an-ocean/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/the-sky-is-an-ocean/02-adult-female.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/the-sky-is-an-ocean/03-demo-dragon-catch.webp", "label": "Demo Dragon Catch" },
    { "src": "assets/artwork/the-sky-is-an-ocean/04-new-characters.webp", "label": "New Characters" }
  ],
  "the-map-that-bleeds": [
    { "src": "assets/artwork/the-map-that-bleeds/00-main-cover-living-continent.webp", "label": "Main Cover" },
    { "src": "assets/artwork/the-map-that-bleeds/01-main-cast-atlas.webp", "label": "Main Cast" },
    { "src": "assets/artwork/the-map-that-bleeds/02-adult-female-atlas.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/the-map-that-bleeds/03-demo-page-river.webp", "label": "Demo Page" },
    { "src": "assets/artwork/the-map-that-bleeds/04-environment-nine-continents.webp", "label": "Environment" }
  ],
  "chant-or-die-mage": [
    { "src": "assets/artwork/chant-or-die-mage/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/chant-or-die-mage/01-main-cast.webp", "label": "Main Cast" },
    { "src": "assets/artwork/chant-or-die-mage/02-adult-female.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/chant-or-die-mage/03-demo-incantation.webp", "label": "Demo Incantation" }
  ],
  "wrong-door-sorry": [
    { "src": "assets/artwork/wrong-door-sorry/00-main-cover.webp", "label": "Main Cover" },
    { "src": "assets/artwork/wrong-door-sorry/01-main-cast-sheet.webp", "label": "Main Cast" },
    { "src": "assets/artwork/wrong-door-sorry/02-adult-female-sheet.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/wrong-door-sorry/03-family-rival-helper-sheet.webp", "label": "Family, Rival & Helper" },
    { "src": "assets/artwork/wrong-door-sorry/04-environment-sheet.webp", "label": "Environment" }
  ],
  "the-train-that-never-stops": [
    { "src": "assets/artwork/the-train-that-never-stops/00-main-cover-train.webp", "label": "Main Cover" },
    { "src": "assets/artwork/the-train-that-never-stops/01-main-cast-train.webp", "label": "Main Cast" },
    { "src": "assets/artwork/the-train-that-never-stops/02-adult-female-train-v2-distinct.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/the-train-that-never-stops/03-demo-page-wrong-punch.webp", "label": "Demo Page" }
  ],
  "my-shadow-works-the-night-shift": [
    { "src": "assets/artwork/my-shadow-works-the-night-shift/00-main-cover-night-shift.webp", "label": "Main Cover" },
    { "src": "assets/artwork/my-shadow-works-the-night-shift/01-main-cast-night-shift.webp", "label": "Main Cast" },
    { "src": "assets/artwork/my-shadow-works-the-night-shift/02-adult-female-night-shift.webp", "label": "Adult Female Cast" },
    { "src": "assets/artwork/my-shadow-works-the-night-shift/03-demo-page-night-shift.webp", "label": "Demo Page" },
    { "src": "assets/artwork/my-shadow-works-the-night-shift/04-environment-night-shift.webp", "label": "Environment" }
  ],
};


function setNav(name){
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===name));
}
function artworkPage(filter){
  currentSeries=null; currentEpisode=0; setTheme(null); setNav('artwork');
  document.title='Artwork — SHADOWSCROLL';
  const active=filter||'all';
  let tabs='<div class="seasonTabs artTabs">';
  tabs+=`<button class="${active==='all'?'active':''}" onclick="location.hash='#/artwork'">All</button>`;
  for(const s of Object.values(SERIES)){
    tabs+=`<button class="${active===s.id?'active':''}" onclick="location.hash='#/artwork/${s.id}'">${esc(s.title)}</button>`;
  }
  tabs+='</div>';
  let sections='';
  for(const s of Object.values(SERIES)){
    if(active!=='all' && active!==s.id) continue;
    const items=(ARTWORK[s.id]||[]).map(a=>`
      <figure class="artCard">
        <button class="artBtn" onclick="openArtwork('${a.src}','${esc(s.title)} — ${esc(a.label)}')" aria-label="View ${esc(a.label)}">
          <img loading="lazy" src="${a.src}" alt="${esc(s.title)} ${esc(a.label)} artwork">
        </button>
        <figcaption><strong>${esc(a.label)}</strong><span>${esc(s.title)}</span></figcaption>
      </figure>`).join('');
    sections+=`<section class="artSection"><div class="artHead"><h2>${esc(s.title)}</h2><a class="btn small secondary" href="#/${s.id}">Read</a></div><div class="artGrid">${items}</div></section>`;
  }
  app.innerHTML=`<div class="wrap artWrap"><div class="kicker">SHADOWSCROLL</div><h1>Artwork</h1><p class="tagline">Character sheets, covers and worlds — tap any artwork to view it larger.</p>${tabs}${sections}</div>
  <div id="artLightbox" class="artLightbox" hidden onclick="if(event.target===this)closeArtwork()">
    <button class="artClose" onclick="closeArtwork()" aria-label="Close">×</button>
    <figure><img id="artLightboxImg" alt=""><figcaption id="artLightboxCap"></figcaption></figure>
  </div>`;
  window.scrollTo(0,0);
}
function openArtwork(src,cap){
  const box=document.getElementById('artLightbox'); if(!box) return;
  document.getElementById('artLightboxImg').src=src;
  document.getElementById('artLightboxImg').alt=cap;
  document.getElementById('artLightboxCap').textContent=cap;
  box.hidden=false; document.body.style.overflow='hidden';
}
function closeArtwork(){
  const box=document.getElementById('artLightbox'); if(box) box.hidden=true;
  document.body.style.overflow='';
}
window.openArtwork=openArtwork; window.closeArtwork=closeArtwork;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeArtwork();});

function continuePage(){
  currentSeries=null; currentEpisode=0; setTheme(null); setNav('continue');
  document.title='Continue — SHADOWSCROLL';
  const cards=Object.values(SERIES).map(s=>{
    const p=getProgress(s);
    const action=(p&&p.ep)
      ? `<button class="btn" onclick="resumeEpisode('${s.id}', ${p.ep})">Continue Episode ${p.ep} — Page ${(p.page||0)+1}</button>`
      : `<a class="btn secondary" href="#/${s.id}">Start Reading</a>`;
    return `<article class="continueCard"><img src="${s.cover}" alt="${esc(s.title)} cover"><div><h2>${esc(s.title)}</h2><p class="tagline">${esc(s.subtitle)}</p>${action}</div></article>`;
  }).join('');
  app.innerHTML=`<div class="wrap"><div class="kicker">SHADOWSCROLL</div><h1>Continue</h1><p class="tagline">Pick up exactly where you stopped.</p><div class="continueGrid">${cards}</div></div>`;
  window.scrollTo(0,0);
}


const SOCIAL_ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="8 6 3 12 8 18"/><polyline points="16 6 21 12 16 18"/><line x1="13.5" y1="4" x2="10.5" y2="20"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.4 8.9H3.5V21h2.9V8.9zM5 3a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 5 3zm5 6.9v1.7h.1c.4-.8 1.4-1.9 3-1.9 3.2 0 3.8 2.1 3.8 4.9V21h-2.9v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H7V8.9h3z" transform="translate(1.5 0)"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8.2v2.8h2.4V21h3z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>`,
  portfolio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`
};
const SOCIALS = [
  {key:'github',name:'GitHub',handle:'Md-HridoyNur',url:'https://github.com/Md-HridoyNur'},
  {key:'linkedin',name:'LinkedIn',handle:'hridoynur',url:'https://www.linkedin.com/in/hridoynur'},
  {key:'facebook',name:'Facebook',handle:'md.hridoy.nur.2026',url:'https://www.facebook.com/md.hridoy.nur.2026'},
  {key:'instagram',name:'Instagram',handle:'hridoy__nur',url:'https://www.instagram.com/hridoy__nur/'},
  {key:'portfolio',name:'Portfolio',handle:'hridoynur-portfolio.netlify.app',url:'https://hridoynur-portfolio.netlify.app/'},
  {key:'email',name:'Email',handle:'mdhridoynur5300@gmail.com',url:'mailto:mdhridoynur5300@gmail.com'}
];
function socialAttrs(url){ return url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'; }
function aboutPage(){
  currentSeries=null; currentEpisode=0; setTheme(null); setNav('about');
  document.title='About — SHADOWSCROLL';
  const cards=SOCIALS.map(x=>`
    <a class="socialCard${x.key==='portfolio'?' featured':''}" href="${x.url}"${socialAttrs(x.url)}>
      <span class="socialCardIcon">${SOCIAL_ICONS[x.key]}</span>
      <span class="socialCardText"><strong>${x.name}</strong><span>${x.handle}</span></span>
      <span class="socialArrow" aria-hidden="true">↗</span>
    </a>`).join('');
  app.innerHTML=`<div class="wrap aboutWrap">
    <img class="homeLogo" src="assets/logo/shadowscroll-icon.webp" alt="SHADOWSCROLL logo">
    <div class="kicker">SHADOWSCROLL</div>
    <h1>About</h1>
    <p class="aboutCreator">Created by <strong>Md Hridoy Nur</strong></p>
    <p class="tagline">Every Shadow Has a Story.</p>
    <a class="btn" href="https://hridoynur-portfolio.netlify.app/" target="_blank" rel="noopener">Visit Portfolio ↗</a>
    <section class="aboutSection">
      <h2>What is SHADOWSCROLL?</h2>
      <p class="aboutText">SHADOWSCROLL is a dark manhwa library built for readers who love shadow, curse, revenge and rebirth. Every series here starts from a locked idea and grows into a full world — with its own cast, rules, artwork and reading experience. <strong>Every Shadow Has a Story.</strong></p>
    </section>
    <section class="aboutSection">
      <h2>How We Work</h2>
      <div class="workGrid">
        <article class="workCard"><span class="workNum">01</span><h3>Concept Lock</h3><p>Story, world and power rules are locked first — what the hero can do, what the world cannot do, and where the story must end.</p></article>
        <article class="workCard"><span class="workNum">02</span><h3>Full Script</h3><p>Season and episode beats are written before production, with dialogue, suspense, comedy breathers and cliffhangers planned in advance.</p></article>
        <article class="workCard"><span class="workNum">03</span><h3>Character &amp; World Art</h3><p>Main cast, family, rival, enemy and environment sheets are made first, so every face and place stays consistent.</p></article>
        <article class="workCard"><span class="workNum">04</span><h3>Demo Panels</h3><p>Demo pages check the art style, panel flow and dialogue before full production begins. If it does not read well, it does not ship.</p></article>
        <article class="workCard"><span class="workNum">05</span><h3>Episode Production</h3><p>Each episode is built page by page — cover first, then varied panels, themed dialogue and fight scenes with real cost and tension.</p></article>
        <article class="workCard"><span class="workNum">06</span><h3>Reader Experience</h3><p>Finally it lands here: a clean library, an artwork gallery grouped by story, and continue reading that resumes exactly where you stopped.</p></article>
      </div>
    </section>
    <h2>Connect</h2>
    <div class="socialGrid">${cards}</div>
  </div>`;
  window.scrollTo(0,0);
}

function library() {
  currentSeries = null; currentEpisode = 0; setTheme(null);
  document.title = 'SHADOWSCROLL — Manhwa'; setNav(location.hash==='#/library'?'library':'home');
  const cards = Object.values(SERIES).map(s => {
    const p = getProgress(s);
    const cont = p && p.ep
      ? `<button class="btn small" onclick="event.preventDefault();resumeEpisode('${s.id}', ${p.ep})">Continue Ep. ${p.ep} · Page ${(p.page || 0) + 1}</button>`
      : '';
    return `<a class="seriesCard" href="#/${s.id}">
      <img src="${s.cover}" alt="${esc(s.title)} cover">
      <div class="seriesMeta">
        <div class="kicker">SHADOWSCROLL</div>
        <h2>${esc(s.title)}</h2>
        <div class="tagline">${esc(s.subtitle)}</div>
        <p class="tagline">${esc(s.tagline)}</p>
        <span class="btn">Enter</span>${cont}
      </div></a>`;
  }).join('');
  app.innerHTML = `<section class="library">
    <img class="homeLogo" src="assets/logo/shadowscroll-icon.webp" alt="SHADOWSCROLL logo"><h1>SHADOWSCROLL</h1>
    <p class="tagline">Every Shadow Has a Story.</p>
    <div class="seriesGrid">${cards}</div>
  </section>`;
  window.scrollTo(0, 0);
}

function home(s) {
  setNav('library'); currentSeries = s; currentEpisode = 0; setTheme(s.id);
  document.title = `${s.title} — ${s.subtitle}`;
  app.innerHTML = `<div class="wrap">
    <section class="hero">
      <img src="${s.cover}" alt="${esc(s.title)} cover">
      <div>
        <div class="kicker">SHADOWSCROLL</div>
        <h1>${esc(s.title)}</h1>
        <div class="tagline">${esc(s.subtitle)}</div>
        <p class="tagline">${esc(s.tagline)}</p>
        <p class="synopsis">${esc(s.synopsis)}</p>
        <div class="badges">${s.badges.map(b => `<span class="badge">${b}</span>`).join('')}</div>
        ${continueBtn(s)}
        <a class="btn secondary" href="#/library">← Library</a><a class="btn secondary" href="#/artwork/${s.id}">Artwork</a>
      </div>
    </section>
    <h2 id="episodes">Episodes</h2>
    ${seasonSection(s, 1)}
  </div>`;
  window.scrollTo(0, 0);
}

function episodesPage(s, season) {
  setNav('library'); currentSeries = s; currentEpisode = 0; setTheme(s.id);
  document.title = `Episodes — ${s.title}`;
  const active = Math.min(s.seasons.length, Math.max(1, season || 1));
  app.innerHTML = `<div class="wrap">
    <a class="muted" href="#/${s.id}">← ${esc(s.title)}</a>
    <h1 style="font-size:40px">Episodes</h1>${seasonSection(s, active)}</div>`;
  window.scrollTo(0, 0);
}

function reader(s, ep) {
  setNav('library');
  ep = Math.min(s.total, Math.max(1, ep));
  currentSeries = s; currentEpisode = ep; setTheme(s.id);
  localStorage.setItem(s.lastKey, String(ep));
  const season = s.seasons.find(x => ep >= x.from && ep <= x.to);
  const heights = s.heights()[ep] || [];
  const titles = s.titles();
  let pages = '';
  for (let p = 0; p < 16; p++) {
    const h = heights[p] || 1700;
    pages += `<img ${p > 1 ? 'loading="lazy"' : ''} width="680" height="${h}"
      style="aspect-ratio:680/${h}" src="${epPage(s, ep, p)}"
      alt="Episode ${ep} page ${p}">`;
  }
  const prev = ep > 1
    ? `<a class="btn secondary" href="#/${s.id}/episode/${ep - 1}">← Episode ${ep - 1}</a>`
    : `<span class="btn secondary disabled">← Previous</span>`;
  const next = ep < s.total
    ? `<a class="btn" href="#/${s.id}/episode/${ep + 1}">Episode ${ep + 1} →</a>`
    : `<span class="btn disabled">The End</span>`;
  app.innerHTML = `<div class="progressBar" id="progressBar"></div>
  <div class="readerWrap">
    <div class="readerHead">
      <div class="num">${esc(s.title)} · SEASON ${season.n} · EPISODE ${ep}</div>
      <h1>${esc(titles[ep])}</h1>
      <a class="muted" href="#/${s.id}/episodes/${season.n}">← All episodes</a>
    </div>
    <div class="pages">${pages}</div>
    <div class="readerNav">${prev}${next}</div>
    <div style="text-align:center"><a class="muted" href="#/${s.id}/episodes/${season.n}">Back to Season ${season.n} episodes</a></div>
  </div>`;
  document.title = `Episode ${ep} — ${s.title}`;

  const shouldResume = sessionStorage.getItem(s.resumeKey) === '1';
  sessionStorage.removeItem(s.resumeKey);
  const p = getProgress(s);
  if (shouldResume && p && p.ep === ep && p.page > 0) {
    requestAnimationFrame(() => {
      const imgs = document.querySelectorAll('.pages img');
      const img = imgs[p.page];
      if (img) window.scrollTo(0, img.offsetTop + (p.frac || 0) * img.offsetHeight - 80);
    });
  } else {
    window.scrollTo(0, 0);
    saveProgress();
  }
}

const IDS = Object.keys(SERIES).join('|');
function route() {
  saveProgress();
  const hash = location.hash || '#/';
  let m;
  // Legacy ARCANE routes (old bookmarks / saved links)
  if ((m = hash.match(/^#\/episode\/(\d+)/))) { reader(SERIES['arcane-ascension'], parseInt(m[1], 10)); return; }
  if ((m = hash.match(/^#\/episodes(?:\/(\d+))?/))) { episodesPage(SERIES['arcane-ascension'], parseInt(m[1] || '1', 10)); return; }
  if (hash === '#/home') { home(SERIES['arcane-ascension']); return; }
  if ((m = hash.match(new RegExp('^#/artwork(?:/(' + IDS + '))?/?$')))) { artworkPage(m[1]||'all'); return; }
  if (hash === '#/continue') { continuePage(); return; }
  if (hash === '#/about') { aboutPage(); return; }
  if (hash === '#/library') { library(); return; }
  // Series routes: #/<slug>, #/<slug>/episodes/<season>, #/<slug>/episode/<ep>
  if ((m = hash.match(new RegExp('^#/(' + IDS + ')/episode/(\\d+)')))) { reader(SERIES[m[1]], parseInt(m[2], 10)); return; }
  if ((m = hash.match(new RegExp('^#/(' + IDS + ')/episodes(?:/(\\d+))?')))) { episodesPage(SERIES[m[1]], parseInt(m[2] || '1', 10)); return; }
  if ((m = hash.match(new RegExp('^#/(' + IDS + ')/?$')))) { home(SERIES[m[1]]); return; }
  library();
}

window.addEventListener('hashchange', route);
window.addEventListener('scroll', () => {
  const bar = document.getElementById('progressBar');
  if (bar) {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  if (currentEpisode) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveProgress, 250);
  }
}, { passive: true });
window.addEventListener('beforeunload', saveProgress);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveProgress();
});
route();

// Until image folders are uploaded, missing images show a dark placeholder instead of a broken icon.
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG') t.classList.add('imgMissing');
}, true);
