"use strict";

// Character note: Cubie's pronouns are they/them and it/its.

// Art is authored locally; achievements and shop purchases unlock Customs.
const CubieCustoms = (() => {
  const achievementModel = typeof module !== "undefined" && module.exports
    ? require("./achievements.js") : Achievements;
  const achievementCatalog = achievementModel.catalog;
  const expansion = typeof module !== "undefined" && module.exports
    ? require("./customs-expansion.js") : CubieExpansion;
  const tierLabels = {
    bronze: "Bronze", silver: "Silver", gold: "Gold", crystal: "Crystal",
    diamond: "Diamond", rainbow: "Rainbow", empyrorite: "Empyrorite", black: "Black",
  };
  const tierOrder = Object.keys(tierLabels);
  const flavorText = {
    santa: "Checking the list twice. Everyone gets a little joy.",
    gaster: "Probably nothing.",
    medal_bronze: "Twenty small victories. One very proud little square.",
    medal_silver: "Fifteen silver linings, polished into one outfit.",
    medal_gold: "Ten golden moments. Please keep fingerprints to a minimum.",
    medal_crystal: "Five bright memories, caught inside a crystal.",
    medal_diamond: "Three impossible-looking victories. One unbreakable grin.",
    medal_rainbow: "Two rainbows walked into a closet. Cubie walked out.",
    medal_empyrorite: "One legendary achievement. An emerald glow that never forgets.",
    classic: "The original little square with a very big heart.",
    trooper: "A few scuffs. Still ready for one more try.",
    pumpkin: "Won the crown. Kept the pumpkin. Refuses to become pie.",
    bookworm: "Just one more chapter. And maybe a tiny bookmark nap.",
    wizard: "Knows every spell except the one that finds missing socks.",
    detective: "The clues were square. This case just got personal.",
    envelope: "Special delivery: one smile. No postage required.",
    rainbow: "Read so many words, the colors started reading back.",
    typewriter: "Click. Clack. A strongly worded letter asking for more snacks.",
    lightning: "A bright idea with absolutely no indoor voice.",
    racecar: "Zero to zoom before you can say buckle up.",
    rocket: "Mission control says stop waving at every star.",
    turtle: "Home is wherever you bring your shell.",
    lifeguard: "No running by the pool. Floating is encouraged.",
    cactus: "Would love a hug. Still working out the details.",
    astronaut: "One small float for Cubie. One giant craving for moon cheese.",
    ninja: "You saw nothing. Especially that little victory wiggle.",
    comet: "Passing through your sky with a tail full of wishes.",
    knight: "Brave of heart. Squeaky of armor.",
    dragon: "Breathes fire. Blows on hot soup anyway.",
    moon: "Keeps a night-light on for the stars.",
    diamond: "Under all that pressure, Cubie decided to sparkle.",
    champion: "The trophy is Cubie. Please do not put juice in Cubie.",
    samurai: "Twenty perfect fights. One very carefully polished helmet.",
    crown: "By royal decree, everyone gets a snack break.",
    scarecrow: "The crows keep visiting. Cubie is too polite to scare them.",
    ghost: "Boo! Sorry. Was that too loud?",
    star: "A little wish that learned how to smile.",
    pixel: "Low resolution. High enthusiasm.",
    mushroom: "A spare life and a hat with excellent shade.",
    rockstar: "The encore is mostly happy squeaking.",
    vortex: "Pulls in nearby stars, loose buttons, and compliments.",
    ton_618: "No hits. Just an unreasonable amount of gravity.",
    phantom_king: "Not a scratch. Not a quiet moment in the afterlife.",
    jester: "The king asked for a joke. Cubie brought a whole outfit.",
    patchwork: "A few loose stitches. Not a single lost hope.",
    heart: "One hundred pets later, you are still the favorite.",
    bumblebee: "Buzzes past every obstacle. Stops for every flower.",
    pharaoh: "Five flawless words, sealed in the royal archives.",
  };
  const catalog = [];
  const square = '<rect x="20" y="28" width="80" height="80" rx="13.8"/>';
  function add(id, name, achievement, color, detail, body = square, layers = {}) {
    const achievements = achievement ? [].concat(achievement) : [];
    // A Custom with alternative unlocks uses its easiest qualifying tier.
    // Its category stays the same regardless of which unlock the player earns.
    const tier = achievements.map(id => achievementCatalog.find(a => a.id === id).tier)
      .sort((a, b) => tierOrder.indexOf(a) - tierOrder.indexOf(b))[0];
    catalog.push({ id, name, tier, flavor: flavorText[id], achievements, color, detail, body, ...layers });
  }
  const impossibleCubies = [
    ['whiteout', 'Whiteout Cubie', 30, '#dfefff', 'Found a smile in the middle of a whiteout.'],
    ['slipstream', 'Slipstream Cubie', 60, '#a9d9f0', 'Leans into every impossible turn.'],
    ['absolute_zero', 'Absolute Zero Cubie', 120, '#c3f0f4', 'Ice-cold focus. A warm little heart.'],
    ['white_dwarf', 'White Dwarf Cubie', 180, '#f7f1da', 'A tiny star that outlasted the impossible.'],
  ];
  const geomayhemCustoms = [
    ['geo_scout','Expedition Scout Cubie','geo_start','#a7c8a0','A little backpack. A big first step.'],
    ['geo_polygon','Polygon Rookie Cubie','geo_kills_10','#d3aa82','Ten shapes down. Still learning the angles.'],
    ['geo_waveguard','Wave Guard Cubie','geo_wave_1','#91b9bd','One wave cleared. One tiny shield held high.'],
    ['geo_collector','Corner Collector Cubie','geo_kills_25','#d7b889','Every little corner deserves a place in the pouch.'],
    ['geo_circuit','Circuit Runner Cubie','geo_waves_5','#8bbcd7','Found a rhythm in the grid.'],
    ['geo_spark','Spark Apprentice Cubie','geo_stars_3','#b2a4e4','One small evolution. One very bright idea.'],
    ['geo_arsenal','Arsenal Cubie','geo_loadout_4','#7293ac','Four tools. One extremely prepared friend.'],
    ['geo_victor','Arena Victor Cubie','geo_win_1','#ddb76f','Twenty waves and a well-earned little crown.'],
    ['geo_relic','Relic Keeper Cubie','geo_relics_3','#ac94d7','Three tiny treasures with very big stories.'],
    ['geo_nova','Nova Engineer Cubie','geo_stars_5','#74bdd0','Five stars of carefully assembled brilliance.'],
    ['geo_rift','Rift Warden Cubie','geo_arena_5','#8574b7','Keeps the rift open for friends.'],
    ['geo_hunter','Prism Hunter Cubie','geo_kills_500','#789fac','Sees every angle. Misses no opportunity to wave.'],
    ['geo_voyager','Star Voyager Cubie','geo_arena_8','#8d9be0','Eight arenas behind. A universe ahead.'],
    ['geo_conductor','Orbit Conductor Cubie','geo_evolved_3','#b18bdd','Three evolved stars, perfectly in tune.'],
    ['geo_sovereign','Mayhem Sovereign Cubie','geo_arena_10','#e0bf7d','Ten arenas bow to one little smile.'],
    ['geo_seraph','Zero Point Seraph Cubie','geo_flawless_10','#c2e9ef','Untouched by the final storm. Radiant with kindness.'],
  ];
  add("classic", "Classic Cubie", "welcome", "#c6f783", "");
  add("party", "Party Cubie", "website_10_hours", "#7555b5",
    '<path d="M35 31 60-14 85 31Z" fill="#ed8dce"/>', square,
    { faceColor: "#fff5cf", flavor: "Ten hours together. Every moment deserves confetti." });
  for (const [key,name,seconds,color,flavor] of impossibleCubies)
    add(key, name, `dodge_impossible_${seconds}`, color, `<circle cx="60" cy="68" r="36" fill="${color}"/>`, square, { flavor });
  const chaosCubies = [
    ['chaos_rookie', 'Chaos Rookie Cubie', 'chaos_start', '#73d8da', 'A bright beginning in a very strange sky.', '<path d="M22 35h76v11H22Z" fill="#2b687d"/><path d="m51 31 9-14 9 14Z" fill="#fff09e"/>'],
    ['chaos_confetti', 'Confetti Cubie', 'chaos_survive_15', '#f4a7cc', 'Every falling block is an excuse for a party.', '<path d="M37 30 60 4 83 30Z" fill="#8a74d8"/><path d="m40 19 10 3m6-12 5 5m9 3 6 5" stroke="#fff1a0" stroke-width="4"/><path d="M25 95h10m13 7 6-7m26 0 8 7" stroke="#ffe999" stroke-width="4"/>'],
    ['chaos_wild', 'Wild Card Cubie', 'chaos_survive_30', '#a4db81', 'Never met a color it did not like.', '<path d="M20 28h27v17H20Zm27 0h26v17H47Zm26 0h27v17H73Z" fill="#8ad8ef"/><path d="M20 96h27v12H20Z" fill="#ff918b"/><path d="M47 96h26v12H47Z" fill="#ffe786"/><path d="M73 96h27v12H73Z" fill="#b99bf3"/>'],
    ['chaos_conductor', 'Carnival Conductor Cubie', 'chaos_survive_60', '#bda1eb', 'Keeps the beat while everything falls apart.', '<path d="M28 31V6h64v25M17 31h86" fill="#333451" stroke="#ffe79b" stroke-width="4"/><path d="m39 91 21 8 21-8v17l-21-8-21 8Z" fill="#ff8eaa"/>'],
    ['chaos_stormcoat', 'Stormcoat Cubie', 'chaos_survive_120', '#f1ca72', 'Forecast: blocks, with a chance of more blocks.', '<path d="M22 45Q20 5 60 5t38 40l-14-9H36Z" fill="#eaac48" stroke="#fff0ab" stroke-width="3"/><path d="M26 95h68v13H26Z" fill="#b78035"/><circle cx="60" cy="99" r="3" fill="#ffeec0"/>'],
    ['chaos_orbit', 'Carnival Orbit Cubie', 'chaos_survive_180', '#9b9de7', 'The center of attention, and occasionally gravity.', '<ellipse class="chaos-cubie-orbit" cx="60" cy="24" rx="47" ry="12" fill="none" stroke="#fff0aa" stroke-width="4"/><circle cx="101" cy="18" r="6" fill="#f8a8d6"/><path d="m27 99 5-7 5 7m43 0 5-7 5 7" stroke="#d5e9ff" fill="none"/>'],
    ['chaos_monarch', 'Mayhem Monarch Cubie', 'chaos_survive_300', '#dfb6f2', 'Five minutes of chaos. A crown well earned.', '<path d="m27 31-5-25 20 13L60 0l18 19L98 6l-5 25Z" fill="#ffe287" stroke="#fff5c9" stroke-width="2"/><path d="m60 8 7 10-7 10-7-10Z" fill="#b291ef"/><path d="M23 95q37 18 74 0v13H23Z" fill="#7861a7"/>'],
    ['chaos_glass', 'Glasswing Cubie', 'chaos_clean_30', '#b3e3ef', 'Not a scratch on that sparkling composure.', '<path d="M22 38h76M26 43v48M34 99h50" stroke="#f5ffff" stroke-width="3" fill="none"/><path d="m83 24 5-12 5 12-5 12Z" fill="#ffffff"/>'],
    ['chaos_pristine', 'Pristine Prism Cubie', 'chaos_clean_60', '#ead5ff', 'A whole minute of perfectly unruffled sparkle.', '<path d="m60 1 18 16-18 16-18-16Z" fill="#9ff1e8" stroke="#fff" stroke-width="2"/><path d="M23 96h74" stroke="#ffb8d9" stroke-width="5"/><path d="M28 103h64" stroke="#fff1a5" stroke-width="4"/>'],
    ['chaos_weaver', 'Needlethread Cubie', 'chaos_near_10', '#efba8d', 'Squeezes a little smile through every gap.', '<path d="M20 34h80v9H20Z" fill="#576e91"/><path d="M29 100q10-14 20 0t20 0 20 0" stroke="#fff0bb" stroke-width="3" fill="none"/><path d="m90 27 15-20" stroke="#d8f6ff" stroke-width="3"/>'],
    ['chaos_stardancer', 'Starstep Cubie', 'chaos_near_25', '#87cddf', 'A close call is just another dance step.', '<path d="m60 0 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#ffe88c"/><path d="M23 99h28m18 0h28" stroke="#b699ed" stroke-width="7"/>'],
    ['chaos_medic', 'Field Medic Cubie', 'chaos_heal_4', '#9be4c7', 'Always packs a little extra kindness.', '<path d="M27 28V12h66v16Z" fill="#f3fff1"/><path d="M56 14h8v10h-8Zm-4 3h16v4H52Z" fill="#428de0"/><path d="M26 95h68v13H26Z" fill="#4a9f9b"/>'],
    ['chaos_patchwork', 'Miracle Patch Cubie', 'chaos_heal_12', '#dcb4b1', 'Carefully stitched together, ready for anything.', '<path d="M23 30h23v14H23Z" fill="#b2e8d5"/><path d="M74 95h24v13H74Z" fill="#d9caef"/><path d="M28 36h13m-9-4v8m5-8v8M78 101h16m-12-4v8m7-8v8" stroke="#617879" stroke-width="2"/>'],
    ['chaos_jackpot', 'Chaos Jackpot Cubie', 'chaos_score_3000', '#f6d38a', 'Three thousand tiny reasons to keep smiling.', '<path d="M25 28V10h70v18Z" fill="#bf8e4c"/><circle cx="60" cy="18" r="8" fill="#fff0a0"/><path d="M57 18h6m-3-4v8" stroke="#a07135" stroke-width="2"/><path d="M25 96h70v12H25Z" fill="#976abe"/>'],
  ];
  for (const [id, name, achievement, color, flavor, detail] of chaosCubies)
    add(id, name, achievement, color, detail, square, { flavor });
  add("galactic_smith", "Galactic Smith Cubie", "galactic_forge", "#b69aff", `<path d="M24 30L34 9 60 19 86 9 96 30Z" fill="#d6c8ff"/><path d="M28 83h64v25H28Z" fill="#302350"/><path d="M78 50l22-22M86 19l20 20 9-9-20-20Z" stroke="#90f9ff" stroke-width="6" fill="#b69aff"/><path d="M37 91h46l-9 8H46Z" fill="#90f9ff"/>`, square, {flavor: "Ten perfect strikes. A galaxy forged into steel."});
  for(const game of achievementModel.sideGames)game.targets.forEach((target,index)=>{
    const art=sideRewardDesign(game.mode,index);
    add(`${game.mode}_cubie_${target}`,`${game.names[index]} Cubie`,`${game.mode}_milestone_${target}`,art.color,art.detail,art.body,{...art,flavor:`Earned through ${game.name}. ${game.names[index]} is ready for another adventure.`});
  });
  for (const [id,name,achievement,color,flavor] of geomayhemCustoms)
    add(id,name,achievement,color,`<path d="M24 34h72" stroke="${color}"/>`,square,{flavor});
  add("choo_choo", "Choo Choo Cubie", "website_5_hours", "#408bc0",
    '<circle cx="60" cy="28" r="6" fill="#173f66" stroke="#f3c35f" stroke-width="2"/><circle cx="60" cy="28" r="3.5" fill="#fff2bc"/><circle cx="59" cy="27" r="1.3" fill="#fffef4"/>' +
    '<path d="M24 52v40m72-40v40" stroke="#23567e" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M22 34h76v17H22Z" fill="#173f66"/>' +
    '<path d="M27 37h20v11H27Zm46 0h20v11H73Z" fill="#b9e9f2" stroke="#e7b85c" stroke-width="2"/>' +
    '<path d="m29 39 7 7m43-7 7 7" stroke="#f0fcff" stroke-width="2" opacity=".75"/>' +
    '<circle cx="60" cy="68" r="34" fill="#173f66" stroke="#f3c35f" stroke-width="3"/>' +
    '<circle cx="60" cy="68" r="29" fill="#91d5e7" stroke="#d3f0f5" stroke-width="1.5"/>' +
    '<path d="M36 84a29 29 0 0 0 48 0" fill="none" stroke="#56a5c2" stroke-width="2" stroke-linecap="round"/>' +
    [0,45,90,135,180,225,270,315].map(deg => {
      const angle = deg * Math.PI / 180;
      return `<circle cx="${60+32*Math.cos(angle)}" cy="${68+32*Math.sin(angle)}" r="1" fill="#fff2be"/>`;
    }).join('') +
    '<path d="M39 47q21-17 42 0" fill="none" stroke="#e6faff" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M18 98h84v12H18Z" fill="#ce4758" stroke="#ffb28f" stroke-width="1.5"/>' +
    ['#ff617c','#ffac45','#ffdf5c','#7ee2a5','#66cfff','#b894ff'].map((color,i) => `<rect x="${36+i*8}" y="100" width="8" height="4" fill="${color}"/>`).join('') +
    '<path d="M32 110h56l10 13H22Z" fill="#324c69" stroke="#a5bed2" stroke-width="2"/>' +
    '<path d="m37 113-6 8m17-8-3 8m15-8v8m12-8 3 8m8-8 6 8" stroke="#d5e7ee" stroke-width="2"/>' +
    [25,95].map(x => `<rect x="${x-7}" y="99" width="14" height="9" rx="3" fill="#1e334c" stroke="#a5bed2" stroke-width="2"/>`).join('') +
    '<path d="M21 99h78M25 109h70" stroke="#ffcc9c" stroke-width="1" opacity=".7"/>' +
    '<path d="M20 101h10m60 0h10" stroke="#738da4" stroke-width="1.5" stroke-linecap="round"/>' +
    '<rect x="55" y="106" width="10" height="8" rx="2" fill="#1e334c" stroke="#f3c35f" stroke-width="2"/>', square, {
      flavor: "Five hours of adventures. Next stop: another smile!", faceColor: "#17374b",
      back: [10,96].map(x => `<g><rect x="${x}" y="94" width="14" height="31" rx="5" fill="#142638" stroke="#8da8bd" stroke-width="1.5"/><rect x="${x+3}" y="97" width="8" height="25" rx="3" fill="#314c65"/><path d="M${x+4} 99v21" stroke="#b6c9d6" stroke-width="1.5"/><path d="M${x+6} 101h5m-5 5h5m-5 5h5m-5 5h5" stroke="#182d41" stroke-width="2"/></g>`).join('') +
        '<path d="M24 114h72" stroke="#263f5b" stroke-width="5"/>' +
        '<path d="M14 32h92l-8-10H22Z" fill="#db5364" stroke="#ffb28f" stroke-width="1.5"/>' +
        '<path d="M51 24V7h18v17M47 4h26v7H47Z" fill="#263f5b" stroke="#f3c35f" stroke-width="2"/>' +
        '<path d="M20 29h80M54 10v11" stroke="#ffe0a2" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M50 5h20" stroke="#fff0b9" stroke-width="1.5"/>' +
        [0,1,2].map(i => `<circle class="choo-steam" style="animation-delay:${-i*.8}s" cx="60" cy="0" r="${5+i*2}" fill="#e4f6ff"/>`).join(''),
    });
  add("three_d", "3D Cubie", "cube_pet_500", "#c6f783",
    '<path d="M60 20 104 45v50l-44 25-44-25V45Z" fill="#c6f783"/>', square,
    { flavor: "Five hundred clicks opened up a whole new dimension." });
  add("chocolate", "Chocolate Cubie", "healing_20", "#64351f",
    '<rect x="23" y="31" width="74" height="74" rx="7" fill="#442518"/>' +
    Array.from({length:9}, (_, i) => {
      const x = 26 + i%3*23, y = 34 + Math.floor(i/3)*23;
      return `<rect x="${x}" y="${y}" width="20" height="20" rx="2" fill="${i%2 ? '#875034' : '#79442c'}"/><path d="M${x+2} ${y+17}v-15h15" fill="none" stroke="#b87a51" stroke-width="1.3"/><path d="M${x+4} ${y+18}h14v-14" fill="none" stroke="#542a1a" stroke-width="1.5"/>`;
    }).join('') +
    '<path d="M19 88 31 94 43 88 56 96 69 91 82 98 101 87v22H19Z" fill="#bbc9d9" stroke="#eff6ff" stroke-width="1"/><path d="m22 90 9 14 12-14 13 17 13-14 13 15 16-17" fill="none" stroke="#8397ae" stroke-width="1.2"/><path d="M18 101q42 9 84 0v14H18Z" fill="#9e4661"/><path d="M24 109h72" stroke="#e8a8b3" stroke-width="1.4"/>',
    '<path d="M27 28H70Q67 39 79 39Q75 51 88 50Q87 61 100 59V101Q100 108 93 108H27Q20 108 20 101V35Q20 28 27 28Z"/>',
    { faceColor: "#fff0cc", flavor: "Twenty little pick-me-ups. One very sweet smile." });
  add("satellite", "Satellite Cubie", "play_singularity", "#bac7d8",
    '<rect x="26" y="34" width="68" height="68" rx="9" fill="#d6e0ea" stroke="#71859e" stroke-width="1.5"/><path d="M32 39h56M31 96h58" stroke="#f5fbff" stroke-width="2"/>' +
    '<g class="cubie-motion motion-sway" style="transform-origin:60px 28px"><path d="M60 29V10l12-7" fill="none" stroke="#92a9c2" stroke-width="3"/><circle cx="73" cy="3" r="4" fill="#86e6ff" stroke="#e0faff" stroke-width="1.2"/><path d="M48 15q12 12 24 0" fill="#8da1bb" stroke="#e4efff" stroke-width="1.5"/></g>' +
    '<g fill="#71859e"><circle cx="31" cy="39" r="1.5"/><circle cx="89" cy="39" r="1.5"/><circle cx="31" cy="96" r="1.5"/><circle cx="89" cy="96" r="1.5"/></g>', square, {
      flavor: "A tiny signal from a very friendly corner of space.",
      back: '<path d="M-8 65h136" stroke="#71859e" stroke-width="5"/>' +
        [-1, 1].map(side => `<g transform="translate(${side < 0 ? -16 : 106} 40)"><g class="cubie-motion motion-sway" style="transform-origin:15px 25px;animation-delay:${side < 0 ? '-.8' : '-2'}s"><rect width="30" height="50" rx="2" fill="#204777" stroke="#a6c7eb" stroke-width="2"/><path d="M10 1v48M20 1v48M1 10h28M1 20h28M1 30h28M1 40h28" stroke="#60b6ee" stroke-width="1"/><path d="M3 3h24" stroke="#d1f2ff" stroke-width="1.5"/></g></g>`).join(''),
    });
  add("trooper", "Trooper Cubie", "dodge_early_death", "#a9cbb9",
    '<path d="M29 36h20M27 40h11" fill="none" stroke="#d5efe0" stroke-width="3" stroke-linecap="round"/>' +
    '<g transform="rotate(-14 75 39)"><rect x="58" y="32" width="34" height="14" rx="5" fill="#8b6446" opacity=".25" transform="translate(0 2)"/><rect x="58" y="32" width="34" height="14" rx="5" fill="#edc69f" stroke="#b4815a" stroke-width="1.2"/><rect x="69" y="34" width="12" height="10" rx="2" fill="#ffe2bf"/><path d="M71 36h8m-8 3h8m-8 3h8" stroke="#e6bb90" stroke-width=".9"/><g fill="#b4815a"><circle cx="62" cy="37" r=".8"/><circle cx="65" cy="41" r=".8"/><circle cx="85" cy="37" r=".8"/><circle cx="88" cy="41" r=".8"/></g></g>' +
    '<path d="m27 78 7-3m-7 9 10-4M87 60l5-3" fill="none" stroke="#75998b" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M28 94h17v10H32q-4-2-4-10Z" fill="#799d91"/><path d="M30 97h12m-10 4h9" stroke="#c9e2d5" stroke-width="1.3" stroke-dasharray="2 2"/>' +
    '<path d="m77 93-3 15 8-4 6 4-1-15Z" fill="#9c6e51"/><path d="m78 95-1 9 5-3 4 3-1-9Z" fill="#e4b58d"/>' +
    '<circle cx="82" cy="90" r="9" fill="#8c5d40"/><circle cx="82" cy="89" r="8" fill="#c59167" stroke="#f4d2ae" stroke-width="1.5"/>' +
    '<path d="m82 83 1.6 3.5 3.9.4-2.9 2.6.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.9-2.6 3.9-.4Z" fill="#ffe1aa"/>');
  add("bumblebee", "Bumblebee Cubie", "dodge_close_10", "#f4cb64",
    '<path d="M24 42h72v8H24ZM24 87h72v9H24Z" fill="#67503c"/>' +
    '<path d="M39 30 33 15M81 30l6-15" stroke="#67503c" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="32" cy="12" r="5" fill="#67503c"/><circle cx="88" cy="12" r="5" fill="#67503c"/>' +
    '<path d="M29 35h23M30 101h57" stroke="#fff0b4" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse cx="30" cy="78" rx="6" ry="3" fill="#e99b71"/><ellipse cx="90" cy="78" rx="6" ry="3" fill="#e99b71"/>', square, {
      back: '<g class="cubie-motion motion-wing" style="transform-origin:36px 52px"><path d="M31 55C-3 52 0 12 18 21q17 7 22 30" fill="#c7e9e8" stroke="#8bbfc7" stroke-width="3"/><path d="m17 30 13 18" stroke="#efffff" stroke-width="3"/></g>' +
        '<g class="cubie-motion motion-wing" style="transform-origin:84px 52px"><path d="M89 55c34-3 31-43 13-34Q85 28 80 51" fill="#c7e9e8" stroke="#8bbfc7" stroke-width="3"/><path d="m103 30-13 18" stroke="#efffff" stroke-width="3"/></g>',
    });
  add("pharaoh", "Pharaoh Cubie", "hangman_perfect_5", "#edc77b",
    '<path d="M22 39 32 18q28-17 56 0l10 21Z" fill="#3e7895"/>' +
    '<path d="M33 19q27-14 54 0M28 28h64M24 37h72" fill="none" stroke="#f9d681" stroke-width="4"/>' +
    '<path d="M21 40h12v57l-16 8ZM87 40h12l4 65-16-8Z" fill="#3e7895"/>' +
    '<path d="M21 50h12M20 62h13M19 74h14M18 86h15M87 50h12M87 62h13M87 74h14M87 86h15" stroke="#f9d681" stroke-width="4"/>' +
    '<path d="M36 97q24 14 48 0" fill="none" stroke="#3e7895" stroke-width="7"/>' +
    '<path d="M38 98q22 12 44 0" fill="none" stroke="#fff0b8" stroke-width="2"/>' +
    '<path d="M56 37V23q0-8 5-8t5 8l-5 4v10Z" fill="#ffdf86"/><circle cx="62" cy="20" r="2" fill="#438baa"/>');
  add("pumpkin", "Pumpkin Cubie", ["pumpkin_baby", "pumpkin_coward", "pumpkin_phase2", "pumpkin_come_on"], "#ff992f",
    '<path d="M55 34q4-12 0-23l9-4q8 15 1 27" fill="#507b37"/><path d="m59 13 3 15" fill="none" stroke="#88ad50" stroke-width="3" stroke-linecap="round"/>' +
    '<g class="cubie-motion motion-sway" style="transform-origin:65px 27px"><path d="M65 27q7-18 24-14-2 17-24 14" fill="#7da94b"/><path d="m67 25 15-8" stroke="#517b37" stroke-width="2"/></g>' +
    '<path d="M43 32C27 48 27 90 44 103M77 32c16 16 16 58-1 71" fill="none" stroke="#d97721" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M49 34q-8 9-10 21M28 60q-2 13 2 23" fill="none" stroke="#ffca68" stroke-width="3" stroke-linecap="round"/>',
    '<path d="M60 31C48 22 39 28 34 33C13 33 16 91 30 101C39 110 51 109 60 105C69 109 81 110 90 101C104 91 107 33 86 33C81 28 72 22 60 31Z"/>');
  add("bookworm", "Bookworm Cubie", "hangman_win", "#f3d3a0",
    '<path d="M60 32v74" fill="none" stroke="#a87952" stroke-width="2"/>' +
    '<path d="M15 29v73q24-8 45 4 21-12 45-4V29" fill="none" stroke="#a87952" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M79 28v24l-6-5-6 5V28" fill="#e77f89"/>',
    '<path d="M15 29q24-10 45 3 21-13 45-3v73q-24-8-45 4-21-12-45-4z"/>');
  add("wizard", "Word Wizard", "hangman_5", "#c6b2f5",
    '<path d="M28 31L60 1l32 30Z" fill="#7c5bb8"/><path d="M16 31h88" stroke="#b29be6" stroke-width="8"/><path d="M60 10l2.2 5.5 5.8.5-4.5 3.7 1.5 5.8-5-3.2-5 3.2 1.5-5.8L52 16l5.8-.5Z" fill="#fff1a8"/>');
  add("detective", "Clue Cubie", "hangman_hard", "#d5b88b",
    '<path d="M33 30V17h52v13M20 31h80" fill="#856948" stroke="#856948" stroke-width="8"/>' +
    '<path d="M20 86 38 84 50 89h20l12-5 18 2v8q0 14-14 14H34q-14 0-14-14Z" fill="#887052"/>' +
    '<path d="M48 88h24l-12 17Z" fill="#f6e4bc"/><path d="m57 92 3-3 3 3-2 4 3 9-4 3-4-3 3-9Z" fill="#493b34"/>' +
    '<path d="m38 84 14 5 8 19-19-13 4-3-9-3ZM82 84l-14 5-8 19 19-13-4-3 9-3Z" fill="#b99a72" stroke="#6c563e" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M27 99h11m44 0h11M27 101h11m44 0h11" fill="none" stroke="#d0af81" stroke-width="1"/><path d="M60 104v4" stroke="#584632" stroke-width="1"/><g fill="#493b34"><circle cx="48" cy="102" r="1.3"/><circle cx="72" cy="102" r="1.3"/></g>');
  add("envelope", "Letter Carrier", "hangman_perfect", "#fff0c3",
    '<path d="M22 31l38 28 38-28M22 104l21-20M98 104L77 84" fill="none" stroke="#d9ad68" stroke-width="3"/><rect x="81" y="32" width="13" height="14" fill="#f3a4bd"/>');
  add("santa", "Santa Cubie", "santa_song", "#d94c55",
    '<path d="M24 68Q29 77 39 73Q50 68 60 75Q70 68 81 73Q91 77 96 68Q98 87 88 98L83 96Q79 110 70 110L60 119 50 110Q41 110 37 96L32 98Q22 87 24 68Z" fill="#fff8e7" stroke="#ddcdb5" stroke-width="1.5"/><path d="M60 75Q47 67 38 80Q48 84 60 77Q72 84 82 80Q73 67 60 75Z" fill="#fffdf5"/><path d="M34 85q3 14 12 17m40-17q-3 14-12 17M54 100l6 9 6-9" fill="none" stroke="#e8ddc7" stroke-width="1.2" stroke-linecap="round"/><path d="M25 29Q35-8 68 4q25 3 31 24L83 22Q70 7 63 18L56 30Z" fill="#ce3546" stroke="#8b283f" stroke-width="2"/><rect x="20" y="23" width="80" height="13" rx="6" fill="#fff8e7"/><circle cx="100" cy="29" r="9" fill="#fff8e7"/><path d="M28 28h60" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
  add("rainbow", "Rainbow Reader", "hangman_250", "#f7b0d3",
    '<path d="M20 43h80M20 36h80" stroke="#ffdf91" stroke-width="7"/><path d="M20 99h80M20 91h80" stroke="#85dcd2" stroke-width="7"/><path d="M30 25q30-37 60 0" fill="none" stroke="#b9a2ef" stroke-width="8"/>');
  add("typewriter", "Click Clack", "typing_5", "#a8d9d7",
    '<g class="cubie-motion motion-paper"><path d="M37 29V6h46v23" fill="#fff4de" stroke="#467f87" stroke-width="3"/><path d="M45 14h30M45 21h23" stroke="#467f87" stroke-width="2"/></g><path d="M17 102h86l7 11H10z" fill="#467f87"/><path class="cubie-motion motion-keys" d="M24 107h72" stroke="#fff4de" stroke-width="3" stroke-dasharray="5 4"/>');
  add("lightning", "Lightning Cubie", "typing_10", "#ffe778",
    '<path class="cubie-motion motion-energy" d="M26 37L9 58h16L8 84M94 37l17 21H95l17 26" fill="#ffb347" stroke="#ffb347" stroke-width="4"/><path class="cubie-motion motion-energy" style="animation-delay:-1.1s" d="m57 5-8 17h12l-4 14 18-23H63l5-8" fill="#f7c538"/>');
  add("racecar", "Turbo Cubie", "typing_15", "#ff7b7b",
    '<g class="turbo-wheels" fill="#26313a">' +
    [ [12, 38], [96, 38], [12, 82], [96, 82] ].map(([x, y]) =>
      `<g class="turbo-wheel"><rect x="${x}" y="${y}" width="12" height="24" rx="4"/>` +
      `<path class="cubie-motion motion-tread" pathLength="12" stroke-dasharray="2 2" d="M${x + 3} ${y + 5}v14" stroke="#586472" stroke-width="2" stroke-linecap="round"/>` +
      `<rect x="${x + 8}" y="${y + 7}" width="3" height="10" rx="1" fill="#9aaab7"/></g>`).join('') + '</g>' +
    '<path d="M44 28h8v15h-8zM68 28h8v15h-8zM44 94h8v14h-8zM68 94h8v14h-8z" fill="#fff1cf"/>' +
    '<path d="M28 34h10M82 34h10" stroke="#ffd98b" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M29 27v-7M91 27v-7" stroke="#a74150" stroke-width="4"/>' +
    '<rect x="19" y="15" width="82" height="8" rx="3" fill="#c94a59"/><path d="M24 16h72" stroke="#ffb7a6" stroke-width="2"/>' +
    '<path d="M30 104h9M81 104h9" stroke="#a74150" stroke-width="3" stroke-linecap="round"/>');
  add("rocket", "Rocket Fingers", "typing_30", "#d3e6ee",
    '<path d="M22 73L5 102l20-5M98 73l17 29-20-5" fill="#f77e72"/><path class="cubie-motion motion-thrust" style="transform-origin:60px 107px" d="M44 107l16 12 16-12" fill="#ffbb55"/><path d="M40 29L60 4l20 25" fill="#f77e72"/>',
    '<path d="M20 99V53q0-27 40-42 40 15 40 42v46z"/>');
  add("turtle", "Shell Cubie", "dodge_30", "#99cb86",
    '<path d="M25 39l16-7M79 32l16 7M25 91l16 9M79 100l16-9" fill="none" stroke="#4b8960" stroke-width="4"/>',
    '<ellipse cx="60" cy="67" rx="43" ry="43"/>', {
      underBody: '<g fill="#619f6c"><ellipse class="cubie-motion motion-paddle" style="transform-origin:32px 48px" cx="21" cy="48" rx="16" ry="10"/><ellipse class="cubie-motion motion-paddle" style="transform-origin:88px 48px;animation-direction:alternate-reverse" cx="99" cy="48" rx="16" ry="10"/>' +
        '<g class="cubie-motion motion-paddle" style="transform-origin:42px 90px;animation-direction:alternate-reverse"><path d="M42 88Q24 87 15 106q-5 10 6 10 14-3 27-18Z"/><path d="m19 106 5 3" stroke="#a5d898" stroke-width="3"/></g><g class="cubie-motion motion-paddle" style="transform-origin:78px 90px"><path d="M78 88q18-1 27 18 5 10-6 10-14-3-27-18Z"/><path d="m100 106-5 3" stroke="#a5d898" stroke-width="3"/></g></g>',
    });
  add("lifeguard", "Poolside Cubie", "dodge_60", "#81d7f1",
    '<g fill="none" stroke-linecap="round"><path d="M9 103a51 12 0 0 0 102 0" stroke="#bca77f" stroke-width="12"/>' +
    '<path d="M9 101a51 12 0 0 0 102 0" stroke="#ffedce" stroke-width="9"/>' +
    '<path d="M10 103q3 5 12 7M98 110q9-2 12-7" stroke="#ef746e" stroke-width="9"/>' +
    '<path d="M35 111q25 6 50 0" stroke="#fff8e6" stroke-width="2"/></g>' +
    '<path d="M26 32h68l-13-17H39z" fill="#ffedce"/><path d="M26 32h68" stroke="#d9c59c" stroke-width="3"/>' +
    '<path d="M57 18h6v4h4v6h-4v4h-6v-4h-4v-6h4Z" fill="#287cce"/>', square, {
      back: '<path d="M9 103a51 12 0 0 1 102 0" fill="none" stroke="#c9b58e" stroke-width="11"/>' +
        '<path d="M9 101a51 12 0 0 1 102 0" fill="none" stroke="#ffedce" stroke-width="8"/>',
    });
  add("cactus", "Prickly Pal", "dodge_90", "#98c886",
    '<path d="M21 76H9V51M99 76h12V51" fill="none" stroke="#98c886" stroke-width="13" stroke-linecap="round"/><path d="M29 34l4 6M87 38l4-6M31 91l-4 7M89 91l4 7" stroke="#fff0bd" stroke-width="3"/><circle cx="68" cy="23" r="10" fill="#f5a4bf"/><circle cx="68" cy="23" r="4" fill="#ffdc76"/>');
  add("astronaut", "Space Shell", "dodge_120", "#c2d4f2",
    '<rect x="27" y="38" width="66" height="56" rx="22" fill="#a5b8de" stroke="#eff3ff" stroke-width="5"/><rect x="10" y="52" width="12" height="30" rx="4" fill="#eff3ff"/><rect x="98" y="52" width="12" height="30" rx="4" fill="#eff3ff"/><path d="M38 31v-9h44v9" fill="#eff3ff"/>');
  add("ninja", "Merciless Ninja", "dodge_merciless", "#afbed7",
    '<path d="M23 35Q60 28 97 35L100 47Q60 41 20 47Z" fill="#66598c"/><path d="M27 36Q60 31 93 36" fill="none" stroke="#9689b6" stroke-width="1.5" stroke-linecap="round"/><path d="M23 45Q60 40 97 45" fill="none" stroke="#50446f" stroke-width="1.2"/>' +
    '<path d="M20 91Q60 97 100 91V94Q100 108 86 108H34Q20 108 20 94Z" fill="#66598c"/><path d="M23 96Q60 102 97 96" fill="none" stroke="#9689b6" stroke-width="1.5" stroke-linecap="round"/><path d="M25 103Q60 108 95 103" fill="none" stroke="#50446f" stroke-width="1" stroke-linecap="round"/>' +
    '<path d="M57 33Q60 29 63 33L65 36Q60 43 55 36Z" fill="#ffe4a1"/><path d="M94 36Q104 31 107 39Q108 47 99 48L95 44Z" fill="#77679e"/><path d="M99 36q-3 6 2 10" fill="none" stroke="#a294c3" stroke-width="1.3" stroke-linecap="round"/>', square, {
      back: '<path class="cubie-motion ninja-bandana-tail ninja-bandana-lower" d="M99 40C112 40 113 57 133 51L125 65C108 67 108 47 98 47Z" fill="#51436f" stroke="#83729f" stroke-width="1" stroke-linejoin="round"/>' +
        '<path class="cubie-motion ninja-bandana-tail" d="M98 37C112 22 126 39 141 22L137 40C121 51 110 33 99 44Z" fill="#77679e" stroke="#ac9bcd" stroke-width="1" stroke-linejoin="round"/>',
    });
  add("comet", "Comet Cubie", "dodge_360", "#f4d7b2",
    '<path d="M87 43a34 34 0 0 1 4 46" fill="none" stroke="#fff1bb" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="33" cy="76" r="5" fill="#dcae81"/><circle cx="72" cy="98" r="3" fill="#dcae81"/>',
    '<circle cx="60" cy="68" r="41"/>', {
      back: '<path class="cubie-comet-flame comet-outer" d="M57 37C23 22 7 6-13-8 0 16-7 42 11 63q11 15 34 19Z" fill="#df7458"/>' +
        '<path class="cubie-comet-flame comet-middle" d="M57 43C29 34 15 18 1 10 12 29 4 49 24 66l23 7Z" fill="#f5a55e"/>' +
        '<path class="cubie-comet-flame comet-core" d="M57 51C37 40 22 30 14 25c9 19 9 33 31 40Z" fill="#ffe39a"/>' +
        '<path class="cubie-comet-embers" d="M10-1 21 10M-6 26l7 13M28 10l9 8" fill="none" stroke="#ffd68c" stroke-width="3" stroke-linecap="round"/>',
    });
  add("boss", "Boss Cubie", "boss_10", "#9865cc",
    '<path d="M34 46 51 51M69 51 86 46" fill="none" stroke="#111014" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M27 35h20M26 39v9" fill="none" stroke="#c9a5ed" stroke-width="2" stroke-linecap="round"/>', square, {
      flavor: "Cubie drew those angry eyebrows on with dry erase marker. Still smiling underneath.",
    });
  add("knight", "Arena Knight", "boss_win", "#b6c4d5",
    '<path d="M25 36l35-19 35 19M60 18v22" fill="none" stroke="#77899e" stroke-width="6"/><path d="M20 88l-9 15 19 7M100 88l9 15-19 7" fill="#77899e"/><path d="M57 18V2" fill="none" stroke="#77899e" stroke-width="3" stroke-linecap="round"/><path class="cubie-motion knight-flag" d="M58 3C69-10 83 13 96-2L91 13C78 29 68 3 58 14Z" fill="#e78d9f" stroke="#f7b9c7" stroke-width="1" stroke-linejoin="round"/>');
  add("dragon", "Cruel Dragon", "boss_cruel", "#b6d88c",
    '<path d="M25 33L22 9l20 20M78 29L98 9l-3 24" fill="#f7dfa7"/><path class="cubie-motion motion-wing" style="transform-origin:20px 61px;animation-duration:1.6s" d="M20 61L3 43v44l18-10" fill="#76a86e"/><path class="cubie-motion motion-wing" style="transform-origin:100px 61px;animation-duration:1.6s" d="M100 61l17-18v44l-18-10" fill="#76a86e"/><path d="M40 98l6 8 7-8 7 8 7-8 7 8 6-8" fill="#82ae6c"/>');
  add("moon", "Dream Cubie", "boss_nightmare", "#c7bdf4",
    '<path d="M31 35Q4 13 32 7q-6 13 6 18" fill="#ffe7a3"/><path d="m86 10 3 7 8 1-6 5 2 8-7-5-6 5 1-8-6-5 8-1" fill="#ffe7a3"/><circle cx="31" cy="92" r="6" fill="#aaa0d9"/><circle cx="86" cy="35" r="4" fill="#aaa0d9"/>',
    '<circle cx="60" cy="68" r="42"/>');
  add("diamond", "Impossible Gem", "boss_impossible", "#9de7ed",
    '<path d="M17 44h86L80 23H40z" fill="#d3ffff"/><path d="M17 44l20 61M103 44l-20 61M40 23l-7 21M80 23l7 21" stroke="#65becd" stroke-width="3"/>',
    '<path d="M40 23h40l25 23-23 59H38L15 46z"/>');
  add("champion", "Champion Cubie", "boss_25", "#ffdc85",
    '<path d="M20 44H5v23q0 18 19 18M100 44h15v23q0 18-19 18" fill="none" stroke="#e0af50" stroke-width="7"/><path d="M48 104v9h24v-9" fill="#e0af50"/><path d="M37 115h46" stroke="#ffe6a6" stroke-width="7"/>');
  add("samurai", "Arena Sovereign", "boss_clean_streak_20", "#c4e7ce",
    '<path d="M20 38L8 14l31 16M100 38l12-24-31 16" fill="#f5da81"/><path d="M22 35q38-36 76 0" fill="#426d65"/><path d="m60 11 9 14-9 13-9-13z" fill="#e9c36c"/>' +
    '<path d="M24 85h19v19H28q-4 0-4-4ZM77 85h19v15q0 4-4 4H77Z" fill="#426d65"/>' +
    '<path d="M27 90h13M80 90h13M27 96h13M80 96h13" stroke="#6c9582" stroke-width="2"/>');
  add("crown", "Royal Cubie", "pumpkin_3", "#ffcfa0",
    '<path d="M27 31L21 5l23 15L60 1l16 19L99 5l-6 26z" fill="#ffcf62" stroke="#d49d3a" stroke-width="3"/><circle cx="60" cy="23" r="5" fill="#ec8c90"/>');
  add("scarecrow", "Harvest Helper", "pumpkin_10", "#e9c69a",
    '<path d="M18 31h84L77 13H43Z" fill="#bc8c51"/><path d="M30 25l12-19 31 6 17 13" fill="#d4ab69"/><path d="M34 22q26 6 51 0" fill="none" stroke="#8c623e" stroke-width="4"/><path d="m44 11-4 7m12-5-3 7m12-5-2 6m11-4v5M25 29h68" fill="none" stroke="#f1d28e" stroke-width="1" stroke-linecap="round"/>' +
    '<path d="M21 88L4 83M22 94L6 98M99 88l17-5M98 94l16 4" stroke="#e3bb68" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M20 86Q60 90 100 86V94Q100 108 86 108H34Q20 108 20 94Z" fill="#b77664"/><path d="M23 92h74M25 99h70M29 87v16M39 88v18M81 88v18M91 87v16" fill="none" stroke="#e7ab83" stroke-width="1" opacity=".75"/>' +
    '<path d="M33 91H87V108H34Q30 108 30 104V96Z" fill="#507a79"/><path d="M26 80h8l8 18-8 3ZM86 80h8l-8 21-8-3Z" fill="#507a79"/><path d="m29 82 9 16m53-16-9 16M34 105h48" fill="none" stroke="#a6bba0" stroke-width=".9" stroke-dasharray="2 2"/>' +
    '<rect x="33" y="92" width="7" height="6" rx="1.4" fill="#e4bd6d" stroke="#8c6d3e" stroke-width=".8"/><rect x="80" y="92" width="7" height="6" rx="1.4" fill="#e4bd6d" stroke="#8c6d3e" stroke-width=".8"/><path d="M35 94h3m44 0h3" stroke="#fff0b5" stroke-width="1"/>' +
    '<path d="M49 95h22v7q-11 8-22 0Z" fill="#406565" stroke="#acc0a2" stroke-width=".8" stroke-dasharray="2 1.5"/><path d="M51 98h18" stroke="#274e50" stroke-width="1"/><path d="m74 100 9-1 1 7-9 1Z" fill="#d9ab77" stroke="#795b46" stroke-width=".7"/><path d="m76 101 1 4m3-4 1 4" stroke="#fff0c2" stroke-width=".7"/>');
  add("ghost", "Boo Cubie", "name_boo", "#e0e8ff",
    '<ellipse cx="32" cy="78" rx="9" ry="5" fill="#c9bcf0"/><ellipse cx="88" cy="78" rx="9" ry="5" fill="#c9bcf0"/>',
    '<path d="M18 109V63a42 42 0 0 1 84 0v46l-14-9-14 9-14-9-14 9-14-9z"/>');
  add("star", "Starlight Cubie", "name_starlight", "#ffe5a0",
    '<path d="m96 12 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff6cc"/>',
    '<path d="m60 8 17 29 34 7-17 30 4 35-38-11-38 11 4-35L9 44l34-7z"/>');
  add("pixel", "Pixel Cubie", "name_pixel", "#a1dcdd",
    '<path d="M24 29h12v12H24M84 29h12v12H84M24 91h12v12H24M84 91h12v12H84" fill="#5d9eb6"/>',
    '<path d="M30 22h60v10h12v62H90v12H30V94H18V32h12z"/>');
  add("mushroom", "One-Up Cubie", "name_1up", "#f3e6c3",
    '<path d="M9 41q0-37 51-37t51 37z" fill="#55c65b"/><circle cx="40" cy="22" r="8" fill="#fff3d5"/><circle cx="78" cy="23" r="10" fill="#fff3d5"/><path d="M15 42h90" stroke="#27883e" stroke-width="5"/>',
    '<rect x="28" y="34" width="64" height="73" rx="20"/>');
  add("codex", "Codex Cubie", "name_codexisthebest", "#858b98",
    '<rect x="26" y="34" width="68" height="68" rx="3" fill="#343b46" stroke="#b9c0ca" stroke-width="1.5"/>' +
    '<rect x="30" y="38" width="60" height="60" rx="1" fill="#c6f783"/>' +
    '<path d="m34 41 4 3-4 3m7 0h5" fill="none" stroke="#30452b" stroke-width="1.5" stroke-linecap="square"/>' +
    '<path d="M32 51h56M32 57h56M32 63h56M32 69h56M32 75h56M32 81h56M32 87h56M32 93h56" stroke="#84b958" stroke-width=".5" opacity=".2"/>' +
    '<rect x="44" y="108" width="32" height="7" rx="1" fill="#626a79"/><rect x="35" y="114" width="50" height="7" rx="2" fill="#969fad" stroke="#4a5260" stroke-width="1.5"/><path d="M39 116h42" stroke="#c7ced8" stroke-width="1.5"/>',
    '<rect x="20" y="28" width="80" height="80" rx="5"/>', {
      flavor: "A little code. A lot of possibility.",
      back: '<g fill="#9562d2" stroke="#dcc2ff" stroke-width="1.2" stroke-linejoin="round"><path d="M23 80 3 100-13 65-9 23 5 38 12 10 26 52Z"/><path d="M97 80 117 100 133 65 129 23 115 38 108 10 94 52Z"/></g>' +
        '<g fill="#c09af4"><path d="M12 10 7 60 23 80 26 52Z"/><path d="m-9 23 16 37-20 5Z"/><path d="m108 10 5 50-16 20-3-28Z"/><path d="m129 23-16 37 20 5Z"/></g>' +
        '<g fill="#684296"><path d="m7 60-4 40 20-20Z"/><path d="m113 60 4 40-20-20Z"/></g>' +
        '<path d="m12 10-5 50-20 5m20-5 16 20M108 10l5 50 20 5m-20-5-16 20" fill="none" stroke="#e5d5ff" stroke-width="1"/>',
    });
  add("rockstar", "Rockstar Cubie", "name_rocknroy", "#e8545c",
    '<path d="M20 44L34 9l17 20L71 4l5 26 22-14 2 28" fill="#8e273d" stroke="#ff9b91" stroke-width="1.2"/>' +
    '<path d="M20 88 35 84l10 13h30l10-13 15 4v8q0 12-14 12H34q-14 0-14-12Z" fill="#252936"/>' +
    '<path d="m23 89 11-3 10 14m53-11-11-3-10 14" fill="none" stroke="#e5d6c6" stroke-width="2"/>' +
    '<path d="M22 99h76v6H22Z" fill="#642d3c"/><rect x="54" y="98" width="12" height="8" rx="1" fill="#ffe391"/><rect x="57" y="100" width="6" height="4" fill="#252936"/>' +
    '<g fill="#d9e2eb"><circle cx="30" cy="102" r="1.5"/><circle cx="40" cy="102" r="1.5"/><circle cx="80" cy="102" r="1.5"/><circle cx="90" cy="102" r="1.5"/></g>' +
    '<path d="M76 99q6 11 16 0" fill="none" stroke="#d9e2eb" stroke-width="1.4"/><circle cx="104" cy="73" r="6" fill="none" stroke="#ffe391" stroke-width="4"/>');
  add("vortex", "Gravity Cubie", "core_win", "#090b17",
    '<circle cx="60" cy="67" r="39" fill="none" stroke="#8065bd" stroke-width="2"/>' +
    '<path d="M27 48a37 37 0 0 1 63-8" fill="none" stroke="#d5c4ff" stroke-width="2" stroke-linecap="round"/>' +
    '<g class="cubie-gravity-ring" transform="rotate(-12 60 88)" fill="none"><path d="M2 88a58 14 0 0 0 116 0" stroke="#b85d79" stroke-width="10"/>' +
    '<path d="M2 88a58 14 0 0 0 116 0" stroke="#ffb56d" stroke-width="6"/>' +
    '<path d="M2 88a58 14 0 0 0 116 0" stroke="#fff0b6" stroke-width="2"/><path class="cubie-gravity-flow" d="M118 88a58 14 0 0 1-116 0" pathLength="50" stroke="#fffbe3" stroke-width="4" stroke-linecap="round"/></g>',
    '<circle cx="60" cy="67" r="39"/>', {
      faceColor: '#d8e6ff',
      back: '<g class="cubie-gravity-ring" transform="rotate(-12 60 88)" fill="none"><ellipse cx="60" cy="88" rx="58" ry="14" stroke="#b85d79" stroke-width="10"/>' +
        '<ellipse cx="60" cy="88" rx="58" ry="14" stroke="#ffb56d" stroke-width="6"/>' +
        '<ellipse cx="60" cy="88" rx="58" ry="14" stroke="#fff0b6" stroke-width="2"/><ellipse class="cubie-gravity-flow" cx="60" cy="88" rx="58" ry="14" pathLength="100" stroke="#fffbe3" stroke-width="4" stroke-linecap="round"/></g>',
    });
  add("ton_618", "TON 618", "core_flawless", "#10070e",
    '<circle cx="60" cy="67" r="38" fill="none" stroke="#ff354f" stroke-width="2"/>',
    '<circle cx="60" cy="67" r="39"/>', { faceColor: '#ff304c' });
  add("phantom_king", "Phantom King Cubie", "pumpkin_flawless", "#e77925",
    '<path d="M43 32C27 48 27 90 44 103M77 32c16 16 16 58-1 71" fill="none" stroke="#843b27" stroke-width="3"/>',
    catalog.find(item => item.id === 'pumpkin').body, { tier: 'rainbow', faceColor: '#fff18a' });
  add("phantom_emperor", "Phantom Emperor Cubie", "pumpkin_flawless_10", "#ed9c42",
    '<path d="M25 94Q60 116 95 94" stroke="#bdffac" fill="none"/>',
    catalog.find(item => item.id === 'pumpkin').body,
    { flavor: "Ten untouched crowns. An entire afterlife cheering for one little pumpkin." });
  add("living_grimoire", "Living Grimoire Cubie", "hangman_perfect_100", "#53458a",
    '<path d="M25 33H95V103H25Z" fill="#53458a"/>', square,
    { flavor: "A hundred perfect words. The book is now writing compliments about you." });
  add("tempest_seraph", "Tempest Seraph Cubie", "typing_100", "#4679aa",
    '<path d="m60 30 30 38-30 38-30-38Z" fill="#4679aa"/>', square,
    { flavor: "Types so fast the thunder arrives after the victory screen." });
  add("celestial_forge", "Celestial Forge Cubie", "boss_100", "#b35e39",
    '<path d="M23 90 60 105 97 90" stroke="#ffdb84" fill="none"/>', square,
    { flavor: "Forged in 350 victories. Still warm enough to toast a marshmallow." });
  add("abyssal_leviathan", "Abyssal Leviathan Cubie", "dodge_merciless_420", "#205a77",
    '<path d="M20 92Q60 112 100 92" stroke="#79fff2" fill="none"/>', square,
    { flavor: "Seven minutes beneath the impossible. Even the deep sea held its breath." });
  add("jester", "Royal Jester", "wrath_win_5", "#eab4ca",
    '<g class="cubie-motion motion-sway" style="transform-origin:34px 29px;animation-duration:4s"><path d="M22 31Q10 28 9 17Q6 0 26 6Q43 10 48 30Z" fill="#9874c5" stroke="#674788" stroke-width="1.2"/><path d="M16 14Q24 7 36 21" fill="none" stroke="#c9acee" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="18" r="5" fill="#f6ce71" stroke="#ad7e37" stroke-width="1"/><path d="M7 17h4m-2 0v4" stroke="#a97832" stroke-width=".8"/><circle cx="7.5" cy="16" r="1.2" fill="#fff5c9"/></g>' +
    '<g class="cubie-motion motion-sway" style="transform-origin:84px 29px;animation-duration:4.4s;animation-delay:-1s"><path d="M73 30Q81 6 100 6Q117 6 111 22Q103 16 98 32Z" fill="#c95b85" stroke="#904063" stroke-width="1.2"/><path d="M83 22Q95 7 106 13" fill="none" stroke="#f09fbb" stroke-width="2" stroke-linecap="round"/><circle cx="111" cy="22" r="5" fill="#f6ce71" stroke="#ad7e37" stroke-width="1"/><path d="M109 21h4m-2 0v4" stroke="#a97832" stroke-width=".8"/><circle cx="109.5" cy="20" r="1.2" fill="#fff5c9"/></g>' +
    '<g class="cubie-motion motion-sway" style="transform-origin:60px 28px;animation-duration:4.8s;animation-delay:-.5s"><path d="M43 30Q40 7 54-4Q71-17 79 3L75 9Q63-3 65 13L74 30Z" fill="#7552ab" stroke="#54397d" stroke-width="1.2"/><path d="M49 23Q47 4 60-3" fill="none" stroke="#b597de" stroke-width="2" stroke-linecap="round"/><circle cx="77" cy="8" r="5" fill="#f6ce71" stroke="#ad7e37" stroke-width="1"/><path d="M75 7h4m-2 0v4" stroke="#a97832" stroke-width=".8"/><circle cx="75.5" cy="6" r="1.2" fill="#fff5c9"/></g>' +
    '<path d="M22 27Q60 20 98 27L100 37Q60 31 20 37Z" fill="#76529c" stroke="#e8c16f" stroke-width="1.3"/><path d="M25 29Q60 23 95 29" fill="none" stroke="#c6a5df" stroke-width="1"/><path d="m55 28 5-4 5 4-5 5Z" fill="#ffe3a0"/>' +
    '<path d="M20 87Q60 93 100 87V94Q100 108 86 108H34Q20 108 20 94Z" fill="#8c65b1"/><path d="M60 91Q80 90 100 87V94Q100 108 86 108H60Z" fill="#c1628b"/><path d="M60 96v11" stroke="#e9b775" stroke-width="1"/>' +
    '<path d="M22 86 37 89 48 86 60 90 72 86 83 89 98 86 90 99 78 94 69 101 60 95 51 101 42 94 30 99Z" fill="#fff0c5" stroke="#c59858" stroke-width="1" stroke-linejoin="round"/>' +
    '<g fill="#f7d581" stroke="#b28341" stroke-width=".6"><circle cx="30" cy="99" r="1.7"/><circle cx="51" cy="101" r="1.7"/><circle cx="69" cy="101" r="1.7"/><circle cx="90" cy="99" r="1.7"/></g><path d="m39 100 3-3 3 4-3 4Zm36 1 3-4 3 3-3 5Z" fill="#e9bfeb"/><path d="M29 105Q60 110 91 105" fill="none" stroke="#f3d18d" stroke-width="1.3" stroke-linecap="round"/>');
  add("patchwork", "Never Give Up", "determination", "#cdb5dd",
    '<path d="M20 29h28v16H20M75 89h25v17H75" fill="#f4c988"/><path d="M23 41h24M78 93h19" stroke="#795f8a" stroke-width="3" stroke-dasharray="3 3"/><path d="M26 84l14 10M27 90l11-5" stroke="#795f8a" stroke-width="3"/>');
  add("heart", "Best Friend Cubie", "cube_pet_100", "#ffb6c6",
    '<path class="cubie-motion motion-heart" style="transform-origin:60px 28px" d="M45 17c-13-13-24 7 15 21 39-14 28-34 15-21L60 28z" fill="#ec6e97"/><ellipse cx="30" cy="80" rx="9" ry="5" fill="#ee8aa8"/><ellipse cx="90" cy="80" rx="9" ry="5" fill="#ee8aa8"/>');
  add("merciful", "Merciful Cubie", "pumpkin_merciful", "#f5b2d0",
    '<path d="M26 37q34-14 68 0" fill="none" stroke="#fff0f6" stroke-width="3"/>', square,
    { flavor: "Five minutes. Not one shot. A softer kind of strength." });
  add("speedrunner", "Speedrunner Cubie", "pumpkin_speedrunner", "#70d8db",
    '<path d="m68 31-24 38h17l-9 34 29-45H63Z" fill="#fff4a9"/>', square,
    { flavor: "The King was still finishing the dramatic entrance." });
  add("golden_hand", "Hand Cubie", "magenta_counter_100", "#e5b84f",
    '<path d="M39 80q16-12 40-2M44 92q13-7 30-3" fill="none" stroke="#a67924" stroke-width="2"/>',
    '<path d="M34 105Q23 98 20 84L11 64Q7 54 14 51q6-3 12 8l8 12V21q0-14 10-14 9 0 9 14v33V12q0-13 10-13 10 0 10 13v43V22q0-13 9-13 10 0 10 13v39V39q0-12 9-12 9 0 9 12v43q0 17-17 25l-2 5H37Z"/>',
    { flavor: "A hundred royal replies. Every one delivered by hand." });
  add("prismatic", "Prismatic Cubie", "collect_prismatic", "rgba(220,248,255,.025)",
    '<path d="M35 28h50l15 15v50l-15 15H35L20 93V43Z" fill="none" stroke="#e7fcff"/>',
    '<path d="M35 28h50l15 15v50l-15 15H35L20 93V43Z"/>',
    { flavor: "Every triumph leaves a little light inside." });
  add("creeper", "Creeper Cubie", "arcade_deaths_10", "#69bb57",
    '<path d="M22 30h18v16H22m55-16h21v20H77ZM22 86h16v20H22m58-16h18v16H80Z" fill="#408c43"/><path d="M43 31h15v12H43m23 49h12v13H66Z" fill="#a3db75"/>', square,
    { flavor: "Ten dramatic exits. Still sneaking back for another game." });
  add("tetris", "Tetris Cubie", "dodge_square_deaths_50", "#ffd655",
    '<path d="M60 28v80M20 68h80" stroke="#b78921" stroke-width="3"/>',
    '<rect x="20" y="28" width="80" height="80" rx="2"/>',
    { flavor: "Fifty square encounters. Finally on your side." });
  add("forever_friend", "Forever Friend Cubie", "cube_pet_1000", "#a5e5cb",
    '<path d="m25 35-5-22 22 12L60 8l18 17 22-12-5 22Z" fill="#f8d791" stroke="#c49a58" stroke-width="2"/><g class="cubie-motion motion-heart" style="transform-origin:60px 22px"><path d="M60 29C35 17 48 6 60 17 72 6 85 17 60 29Z" fill="#ed87b4"/></g><ellipse cx="30" cy="80" rx="8" ry="5" fill="#f3afbd"/><ellipse cx="90" cy="80" rx="8" ry="5" fill="#f3afbd"/><path d="m22 96 21-5 17 9 17-9 21 5-8 12H30Z" fill="#f8d791"/><path d="M60 105c-20-10-10-20 0-10 10-10 20 0 0 10Z" fill="#ed87b4"/>', square,
    { flavor: "A thousand little hugs. A friendship without an ending.", back: '<g class="cubie-motion motion-wing" style="transform-origin:60px 62px;animation-duration:4s"><path d="M29 83Q-3 73 1 32l13 12 2-19 17 26 10 17M91 83q32-10 28-51l-13 12-2-19-17 26-10 17" fill="#d5fff0" stroke="#80c9b1" stroke-width="2"/><path d="m8 49 19 20m85-20L93 69" stroke="#f8d791" stroke-width="3"/></g>' });
  add("gaster", "Gaster Cubie", "waste_of_time", "#eeeef2",
    '<path d="M38 28l5 12-7 9 6 9M85 104l-5-13 7-8-5-11" fill="none" stroke="#22232d" stroke-width="3"/>' +
    '<path d="M20 96l18-9 22 12 22-12 18 9v12H20Z" fill="#242530"/>' +
    '<g class="cubie-motion motion-hover"><g fill="#f5f5fa" stroke="#242530" stroke-width="2"><ellipse cx="5" cy="78" rx="10" ry="13"/><ellipse cx="115" cy="78" rx="10" ry="13"/></g>' +
    '<g fill="#242530"><ellipse cx="5" cy="78" rx="4" ry="5"/><ellipse cx="115" cy="78" rx="4" ry="5"/></g></g>');
  add("medal_bronze", "Bronze Cubie", "collect_bronze", "#c58b59",
    '<path d="M26 35h68v65H26Z" fill="none" stroke="#e6b98b" stroke-width="3"/>' +
    '<path d="m28 99 64-64" stroke="#f6ce9d" stroke-width="5" opacity=".35"/>' +
    '<g fill="#7b4e35"><circle cx="29" cy="37" r="3"/><circle cx="91" cy="37" r="3"/><circle cx="29" cy="99" r="3"/><circle cx="91" cy="99" r="3"/></g>');
  add("medal_silver", "Silver Cubie", "collect_silver", "#c9d5df",
    '<path d="M26 33h29L27 96Z" fill="#f2f8ff"/><path d="M94 40v61H65Z" fill="#92a5b7"/>' +
    '<path d="M32 31h56M32 35h48M32 39h40M32 99h57M40 103h49" stroke="#f5faff" stroke-width="1.5"/>' +
    '<path d="m102 14 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#e8f4ff"/>');
  add("medal_gold", "Golden Cubie", "collect_gold", "#f3c94d",
    '<path d="M26 34h34L26 82Z" fill="#fff0a6"/><path d="M95 54v46H62Z" fill="#ce921f"/>' +
    '<path d="M29 101h58M25 37v32" stroke="#fff2b2" stroke-width="3"/>' +
    '<path d="m13 12 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#ffe9a0"/><path d="m104 91 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#ffe9a0"/>');
  add("medal_crystal", "Crystal Cubie", "collect_crystal", "#ba9aeb",
    '<path d="m25 36 30-8-15 28Zm70 0-30-8 15 28ZM25 101l15-19 20 22Zm70 0L80 82l-20 22Z" fill="#e6d7ff"/>' +
    '<path d="M30 32 38 7 46 32ZM52 32 60 0 68 32ZM74 32 82 7 90 32Z" fill="#9f7ad1" stroke="#d5b7ff" stroke-width="2"/>' +
    '<path d="M38 7v25h8ZM60 0v32h8ZM82 7v25h8Z" fill="#c5a6ee"/>' +
    '<path d="M27 58v30M91 49v28" stroke="#f6edff" stroke-width="3"/>');
  add("medal_diamond", "Diamond Cubie", "collect_diamond", "#84deee",
    '<path d="M20 42 40 28h40l20 14-20 13H40Z" fill="#d4faff"/>' +
    '<path d="m20 42 20 13-10 35-10-15Zm80 0L80 55l10 35 10-15ZM30 90l30 18 30-18-30 7Z" fill="#42b7d4"/>' +
    '<path d="m40 28 20 14 20-14M40 55l20-13 20 13" fill="none" stroke="#fff" stroke-width="2"/>' +
    '<path d="m105 13 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#c5faff"/>');
  add("medal_rainbow", "Rainbow Cubie", "collect_rainbow", "#ec9cc4",
    '<path d="M34 28h14L20 56V42Z" fill="#ffd781"/><path d="M48 28h18L20 74V56Z" fill="#c6ee91"/>' +
    '<path d="M66 28h18L20 92V74Z" fill="#8ce0dd"/><path d="M84 28h4q12 0 12 12L32 108q-12 0-12-16Z" fill="#99b9ef"/>' +
    '<path d="M100 40v20l-48 48H32Z" fill="#b8a1e9"/><path d="M100 60v20l-28 28H52Z" fill="#f3a7cd"/>' +
    '<path d="m13 10 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff1be"/>');
  add("medal_empyrorite", "Empyrorite Cubie", "collect_empyrorite", "#42dbab",
    '<path d="M20 42 40 28h40l20 14-16 15H36Z" fill="#a6ffda"/>' +
    '<path d="m20 42 16 15-7 36-9-17Zm80 0L84 57l7 36 9-17ZM29 93l31 15 31-15-31 7Z" fill="#168970"/>' +
    '<path d="m60 2 11 14-11 14-11-14Z" fill="#72ffbf" stroke="#dcffe8" stroke-width="2"/>' +
    '<path d="M8 47 2 67l6 20M112 47l6 20-6 20" fill="none" stroke="#93ffd0" stroke-width="3"/>' +
    '<path d="M38 33h44M27 60v17" stroke="#edfff3" stroke-width="2"/>');
  // Attack-earned outfits use the same silhouette, depth, and face as Cubie.
  const attackArt = {
    pumpkin_color_memory: ['#91d9f5',
      '<path class="cubie-motion prism-orange" d="M60 28h26q14 0 14 14v52q0 14-14 14H60Z" fill="#ffb86e"/><path class="cubie-motion prism-blue" d="M32 18h12v12H32M52 18h12v12H52M72 18h12v12H72" fill="#72c9ff"/><path class="cubie-motion prism-orange" d="M42 9h12v12H42M62 9h12v12H62M82 9h12v12H82" fill="#ffab60"/><path d="M28 97h64" stroke="#fff1cc" stroke-width="4"/>',
      'Blue means still. Orange means dance. Cubie remembers both.'],
    pumpkin_bone_gauntlet: ['#e8dfc1',
      '<g class="cubie-motion motion-hover" style="animation-duration:4.5s" fill="#faf4dc"><path d="M29 25h62v9H29Z"/><circle cx="28" cy="25" r="7"/><circle cx="28" cy="34" r="7"/><circle cx="92" cy="25" r="7"/><circle cx="92" cy="34" r="7"/></g><path d="M24 44v43M96 44v43" stroke="#baa987" stroke-width="5"/><path d="M35 96h50M39 102h42" stroke="#fff9e6" stroke-width="4"/>',
      'A closet full of bones. Somehow still the friendliest skeleton.'],
    pumpkin_rotating_rings: ['#c6a9f1',
      '<g fill="none" stroke-width="5"><path d="M8 78Q60 123 112 78" stroke="#ffb262"/><path d="M8 40Q60 1 112 40" stroke="#70d8f4"/></g><path d="m60 10 9 12-9 12-9-12Z" fill="#ffe4a0"/>',
      'Ten spins later, the outfit is dizzy. Cubie is fine.'],
    pumpkin_magenta_fingers: ['#efa9d5',
      '<path class="cubie-motion motion-sway" style="transform-origin:59px 31px" d="M32 31V15q0-7 7-7t7 7V6q0-6 6-6t6 6v10V8q0-6 6-6t6 6v11-4q0-6 6-6t6 6v16Z" fill="#bf548f"/><path d="M26 92h68v12H26Z" fill="#a94d85"/><path d="M34 98h52" stroke="#ffd4e9" stroke-width="3"/><g fill="none" stroke="#ffd38b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path class="cubie-motion counter-shock" d="m10 50-5 10 8-2-3 12"/><path class="cubie-motion counter-shock" style="animation-delay:-.6s" d="m109 50 5 10-8-2 3 12"/></g>',
      'A tiny high five with extremely good timing.'],
    pumpkin_chaos: ['#edb39d',
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:2px;--chaos-y:1px;--chaos-tilt:5deg" d="M20 42q0-14 14-14h26L20 62Z" fill="#53caff"/>' +
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:-2px;--chaos-y:-1px;--chaos-tilt:-5deg;animation-delay:-.3s,-.45s" d="M100 83v11q0 14-14 14H60Z" fill="#cf77ff"/>' +
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:1px;--chaos-y:-5px;--chaos-tilt:6deg;--chaos-speed:.65s;animation-delay:-.1s,-.2s" d="m28 23 9-15 12 14 14-16 10 15 13-9 8 13" fill="none" stroke="#ffce49" stroke-width="5" stroke-linejoin="round"/>' +
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:-4px;--chaos-y:-3px;--chaos-tilt:-12deg;--chaos-speed:.55s;animation-delay:0s,-.35s" d="m7 57 8 6-8 6" fill="none" stroke="#e367b8" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:4px;--chaos-y:3px;--chaos-tilt:12deg;--chaos-speed:.7s;animation-delay:-.2s,-.6s" d="m113 74-8 6 8 6" fill="none" stroke="#71d7ff" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="cubie-motion chaos-cosmetic" style="--chaos-x:1px;--chaos-y:2px;--chaos-tilt:-4deg;--chaos-speed:.8s;animation-delay:-.4s,-.75s" d="M30 98l13-6 8 9 12-8 8 7 16-6" fill="none" stroke="#a769d4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
      'All the patterns at once. All the snacks afterward.'],
    pumpkin_royal_slams: ['#d8bd88',
      '<path d="M23 31 19 10l22 12L60 3l19 19 22-12-4 21Z" fill="#f7d16a"/><path d="M18 47h15v38H18ZM87 47h15v38H87Z" fill="#856d60"/><path d="M21 53h9M21 62h9M90 53h9M90 62h9" stroke="#d9c1a1" stroke-width="3"/><path d="M29 95h62v10H29Z" fill="#856d60"/>',
      'The royal hands missed. The royal tailor did not.'],
    pumpkin_haunted_quadrants: ['#b9a9e1',
      '<g fill="#eee1ff"><path d="M22 32V17q0-10 9-10t9 10v15l-5-4-4 4-4-4Z"/><path d="M81 32V17q0-10 9-10t9 10v15l-5-4-4 4-4-4Z"/></g><path d="M27 17h3v4h-3M33 17h3v4h-3M86 17h3v4h-3M92 17h3v4h-3" fill="#584772"/><path d="M25 92h17v12H25M60 92h17v12H60" fill="#78639b"/><path d="M42 92h18v12H42M77 92h18v12H77" fill="#e4d3fa"/>',
      'Checks all four corners before saying boo.'],
    core_railgun_array: ['#a8cbdc',
      '<g fill="#526f83"><rect x="10" y="29" width="15" height="56" rx="4"/><rect x="95" y="29" width="15" height="56" rx="4"/></g><path class="cubie-motion motion-energy" d="M17 33v43M102 33v43" stroke="#81f3ff" stroke-width="4"/><path d="M32 30h56M32 100h56" stroke="#e6f7ff" stroke-width="4"/><path d="M42 15h36v9H42Z" fill="#f7c56d"/>',
      'Reads the warning lights. Never stands on the tracks.'],
    core_accretion_sweep: ['#b49de6',
      '<path d="M13 83Q58 121 110 76" fill="none" stroke="#f4ba8e" stroke-width="6"/><path d="M20 39Q60 4 100 39" fill="none" stroke="#dfe5ff" stroke-width="4"/><path d="m60 8 6 11-6 11-6-11Z" fill="#ffdfa5"/>',
      'A little swirl of cosmic dust, freshly swept.',
      { back: '<ellipse cx="60" cy="67" rx="55" ry="23" fill="none" stroke="#8164aa" stroke-width="7" transform="rotate(-15 60 67)"/>' }],
    core_collapsing_horizons: ['#c6b1ed',
      '<path d="M28 43V32h64v11M28 88v13h64V88" fill="none" stroke="#ede2ff" stroke-width="3"/><path class="cubie-motion motion-horizon" style="transform-origin:60px 67px" d="M12 45V19h96v26M12 86v29h96V86" fill="none" stroke="#9477cb" stroke-width="4"/><path d="M6 49h15M99 49h15" stroke="#f4c791" stroke-width="4"/>',
      'The horizon keeps shrinking. The smile stays the same.'],
    core_target_lock: ['#f3b2a0',
      '<g fill="none" stroke="#b75a63" stroke-width="4"><path d="M30 42V31h14M76 31h14v11M30 92v10h14M76 102h14V92"/><circle cx="60" cy="14" r="10"/><path d="M60 0v9M60 19v9M46 14h9M65 14h9"/></g><circle cx="60" cy="14" r="3" fill="#fff0af"/>',
      'Please aim somewhere else. Preferably very far away.'],
    core_event_lattice: ['#d3a3e5',
      '<g class="cubie-motion motion-energy" fill="none" stroke="#f7ddff" stroke-width="2"><path d="M24 34h72v12H24ZM24 91h72v12H24ZM36 34v12M48 34v12M60 34v12M72 34v12M84 34v12M36 91v12M48 91v12M60 91v12M72 91v12M84 91v12"/></g><path d="M7 54h11v11H7M102 76h11v11h-11" fill="#83ecdf"/>',
      'Found the safe square. Decided to become it.'],
    core_binary_stars: ['#a8bddf',
      '<path d="m34 4 4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1Z" fill="#ffdc89"/><path d="m85 7 4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1Z" fill="#a2f3ff"/><path d="M24 94Q60 112 96 94" fill="none" stroke="#e7efff" stroke-width="4"/>',
      'Two stars. One orbit. Absolutely no personal space.'],
    core_gravity_guillotine: ['#b9c9df',
      '<path d="M12 28h13v78H12M95 28h13v78H95" fill="#677a94"/><path d="M25 18h70v15L25 48Z" fill="#e6f3ff"/><path d="m25 48 70-15v5L25 53Z" fill="#83a9c7"/><circle cx="60" cy="27" r="4" fill="#819bb7"/><path d="M31 102h58" stroke="#6f829d" stroke-width="4"/>',
      'Keeps a cool head, especially when the ceiling moves.'],
    core_photon_rain: ['#a5dce8',
      '<path d="M14 29Q60-16 106 29q-12-10-23 0-12-10-23 0-12-10-23 0-12-10-23 0Z" fill="#6a8ebf"/><path d="M60 7v22M35 27q6-16 25-20 19 4 25 20" fill="none" stroke="#a3e8ff" stroke-width="2"/><path d="m8 48 5 10-5 5-5-5Zm102 21 5 10-5 5-5-5ZM33 97l4-7 4 7-4 5Z" fill="#e5faff"/>',
      'Forecast: one hundred percent chance of shiny.'],
    core_crossfire_engine: ['#f4b596',
      '<path d="M25 35h17M78 35h17M25 100h17M78 100h17" stroke="#fff0c3" stroke-width="4"/><path d="M45 17h30v12H45Z" fill="#ad5965"/><circle cx="60" cy="23" r="4" fill="#ffdd8b"/>',
      'Crossed every beam. Still refuses to cross the street alone.',
      { back: '<path d="m10 16 100 100M110 16 10 116" stroke="#bb6178" stroke-width="10"/><path d="m10 16 100 100M110 16 10 116" stroke="#ffdcad" stroke-width="3"/>' }],
    core_dark_matter_mines: ['#b2a0d9',
      '<g fill="#5f547e" stroke="#e0caff" stroke-width="2"><path d="m33 10 8 3 3 8-3 8-8 3-8-3-3-8 3-8ZM88 9l8 3 3 8-3 8-8 3-8-3-3-8 3-8Z"/></g><circle class="cubie-motion motion-energy" cx="33" cy="21" r="3" fill="#f3a1da"/><circle class="cubie-motion motion-energy" style="animation-delay:-1.5s" cx="88" cy="20" r="3" fill="#f3a1da"/><path d="m28 99 7-7 7 7 7-7 7 7 7-7 7 7 7-7 7 7 7-7" fill="none" stroke="#6e5b8d" stroke-width="3"/>',
      'The accessories are decorative. Probably.'],
    core_polarity_inversion: ['#95d7ed',
      '<path d="M60 28h26q14 0 14 14v52q0 14-14 14H60Z" fill="#f3a9cb"/><path class="cubie-motion motion-energy" d="M24 35h18M33 29v12M78 35h18" stroke="#fff4e6" stroke-width="3"/><path class="cubie-motion motion-energy" style="animation-delay:-1.5s" d="M12 45v38q0 8 8 8M108 45v38q0 8-8 8" fill="none" stroke="#8e6da3" stroke-width="7"/>',
      'Positive on the left. Positive attitude everywhere.'],
    core_orbital_saws: ['#c5d1d4',
      '<path d="M29 36h62M29 100h62" stroke="#7e919d" stroke-width="4"/><path d="M34 30h12M74 30h12" stroke="#fff2c4" stroke-width="4"/>',
      'A sharp dresser with remarkably soft manners.',
      { back: '<polygon points="' + Array.from({ length: 40 }, (_, i) => { const angle = i * Math.PI / 20; const radius = i % 2 ? 48 : 58; return `${60 + Math.cos(angle) * radius},${68 + Math.sin(angle) * radius}`; }).join(' ') + '" fill="#788d9e"/><circle cx="60" cy="68" r="46" fill="#e2b879"/>' }],
    core_echo_protocol: ['#a3dfde',
      '<path d="M27 37h17M76 37h17M27 98h17M76 98h17" stroke="#e9ffff" stroke-width="3"/><path d="m11 48-6 11 6 11M109 48l6 11-6 11" fill="none" stroke="#74a8c5" stroke-width="3"/>',
      'Hello. Hello. Hello. Yes, all three are Cubie.',
      { back: '<rect x="7" y="10" width="80" height="80" rx="14" fill="#406c82"/><rect x="13" y="19" width="80" height="80" rx="14" fill="#6aa0b6"/>' }],
    core_lens_fracture: ['#d4bdec',
      '<path d="m31 30 13-24 17 24 15-20 18 22Z" fill="#f1e9ff"/><path d="M44 6 48 30h13ZM76 10l7 22h11Z" fill="#a58bc9"/><path d="M25 47 36 38M86 41l9 9M25 90l18 13M76 103l19-13" stroke="#f7edff" stroke-width="4"/><path d="m48 94 12 9 13-10" fill="none" stroke="#9a7abb" stroke-width="3"/>',
      'A thousand reflections. The same little smile in every one.'],
    core_total_collapse: ['#b69ac9',
      '<path d="m29 28 9 13-9 4 8 8M91 28 82 40l10 7-7 7M28 103l12-12-7-4M92 103 80 92l8-6" fill="none" stroke="#654967" stroke-width="4"/><path class="cubie-motion motion-hover" d="m60 0 5 13 14 4-14 5-5 14-5-14-14-5 14-4Z" fill="#ffd5b5"/><path class="cubie-motion motion-energy" d="M10 55 3 68l7 13M110 55l7 13-7 13" fill="none" stroke="#f8a9cf" stroke-width="4"/>',
      'Everything fell apart. Cubie held it together.'],
  };
  for (const reward of achievementModel.attackRewards) {
    const [color, detail, flavor, layers = {}] = attackArt[`${reward.family}_${reward.key}`];
    add(`attack_${reward.family}_${reward.key}`, reward.customName, reward.id, color, detail, square, { flavor, ...layers });
  }
  // Shop Customs keep the same happy face, with their own silhouettes and trim.
  const shopCustoms = [
    ["blue_mint", "Blue Mint Cubie", 150, "bronze", "#2454a8", "Freshly minted. Already spending smiles.", '<circle cx="60" cy="44" r="11" fill="#10347a" stroke="#a7d8ff" stroke-width="2"/><text x="60" y="49" text-anchor="middle" fill="#a7d8ff" font-size="14">C</text>'],
    ["strawberry", "Strawberry Cubie", 200, "bronze", "#ef6683", "Sweet enough to skip the sugar.", '<path d="m35 32 13-15 12 12 12-12 13 15" fill="#68b36d"/>' + '<path d="m30 55 3 5m54-5 3 5m-59 30 3 5m51-5 3 5m-28 10 3 5" stroke="#ffe9a1" stroke-width="3"/>'],
    ["honey", "Honeycomb Cubie", 250, "bronze", "#f2b83f", "Bee yourself. The hive approves.", '<path d="m24 30 10 6v12l-10 6m58-24 12 6v12l-12 6-10-6V36Zm-35 66 10-6 10 6v12H47Z" fill="none" stroke="#b87925" stroke-width="3"/>'],
    ["sushi", "Sushi Cubie", 300, "silver", "#f8ead6", "Soy happy to see you.", '<path d="M20 35q40-32 80 0v9H20Z" fill="#f28f80"/><path d="M48 28h24v19H48ZM48 105h24v3H48Z" fill="#275244"/><path d="m28 30 15 9m0-16 16 13m8-13 17 13" stroke="#ffd1af" stroke-width="3"/>'],
    ["pirate", "Pirate Cubie", 400, "silver", "#c38b63", "The real treasure was this excellent hat.", '<path d="M12 35q12-15 24-9Q60-7 84 26q12-6 24 9Z" fill="#263449" stroke="#e7c47b" stroke-width="3"/><path d="m53 18 14 10m0-10L53 28" stroke="#fff1cf" stroke-width="3"/><path d="M22 98h76v8H22Z" fill="#a93842"/>'],
    ["cloud", "Cloud Cubie", 450, "silver", "#d9efff", "Forecast: a hundred percent chance of happy.", '<path d="M25 57Q23 45 36 47M40 38Q47 29 55 38M64 34Q77 27 82 42M29 91Q37 101 47 96M66 103Q78 106 83 96" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path class="cubie-motion motion-rain" d="m33 113-3 9m30-5-3 9m30-13-3 9" fill="none" stroke="#79b9ef" stroke-width="2.5" stroke-linecap="round"/>', { body: '<path d="M34 44C30 29 47 23 56 34C66 19 86 26 86 42C104 39 112 58 100 69C113 84 100 101 86 97C81 113 63 115 54 104C41 116 22 108 25 95C8 96 6 74 20 67C7 54 18 39 34 44Z"/>' }],
    ["disco", "Disco Cubie", 600, "gold", "#a7a2d7", "The dance floor requested an encore.", '<path d="M40 29v78m20-78v78m20-78v78M21 48h78M21 68h78M21 88h78" stroke="#e5e6ff" stroke-width="2"/><path d="m12 15 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff6b4"/>'],
    ["arcade_cabinet", "Cabinet Cubie", 700, "gold", "#bd719b", "One more game? That is literally the job.", '<path d="M22 43h76v62H22Z" fill="#172c42"/>', { body: '<path d="M23 18H97L104 33V101L110 111V132H10V111L16 101V33Z"/>' }],
    ["terrarium", "Terrarium Cubie", 850, "crystal", "#97cfba", "A tiny garden with very big growing plans.", '<path d="M23 93Q42 83 60 93T97 93V95Q97 105 86 105H34Q23 105 23 95Z" fill="#43846a"/><path class="cubie-motion motion-sway" style="transform-origin:35px 93px;animation-duration:5s" d="M35 93V79m0 7q-11 0-9-9 10 0 9 9m0-2q11 0 10-10-10 1-10 10" fill="#79bd62" stroke="#3f7a44" stroke-width="2"/><path d="m83 35 10 10" stroke="#e4fff3" stroke-width="5"/>'],
    ["origami", "Origami Cubie", 1000, "crystal", "#eed9ac", "Folded with care. Unfolds into a friend.", '<path d="m20 28 40 18 40-18-15 80-25-12-25 12Z" fill="#f8e8c9"/><path d="m20 28 40 18 40-18M60 46v50m-25 12 25-12 25 12" fill="none" stroke="#bfa77c" stroke-width="2"/>'],
    ["aurora", "Aurora Cubie", 1300, "diamond", "#3c5c90", "Brought the northern lights home before bedtime.", '<path d="M23 40q20-25 40-3t34-7M23 54q20-25 40-3t34-7" fill="none" stroke="#7ef2c6" stroke-width="7" opacity=".75"/><path d="M23 100q20-25 40-3t34-7" fill="none" stroke="#d8a2ef" stroke-width="7"/>'],
    ["prism_pop", "Prism Pop Cubie", 1800, "rainbow", "#f3a9c9", "Every color asked to be the favorite. Cubie said yes.", '<path d="m20 28 40 0-40 40Z" fill="#ffe38c"/><path d="m60 28 40 0v40Z" fill="#8adbd1"/><path d="m20 68 40 40H20Z" fill="#99b9ef"/><path d="m100 68-40 40h40Z" fill="#bba2ef"/><path d="m60 28 40 40-40 40-40-40Z" fill="none" stroke="#fff3d9" stroke-width="2"/>'],
    ["pancake", "Pancake Cubie", 200, "bronze", "#dca460", "Stacks of courage. A little extra syrup.", "<path d=\"M20 40h80M20 96h80\" stroke=\"#fff1b9\" stroke-width=\"5\"/><path d=\"M22 40C22 33 29 29 38 29H82C91 29 98 33 98 40V45C98 49 96 51 93 51S88 49 88 45C88 42 82 42 82 46V51C82 59 73 59 73 51V47C73 43 67 43 67 47C67 54 58 54 58 47C58 43 52 43 52 47V49C52 57 43 57 43 49V46C43 42 37 42 37 46C37 52 28 52 28 46C28 43 22 45 22 40Z\" fill=\"#aa6436\"/><rect x=\"49\" y=\"29\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#ffe87e\"/>"],
    ["ladybug", "Ladybug Cubie", 250, "bronze", "#ed595e", "Small spots. Enormous garden ambitions.", "<path d=\"M42 29 35 17m43 12 7-12\" stroke=\"#253140\" stroke-width=\"4\"/><circle cx=\"35\" cy=\"16\" r=\"5\" fill=\"#253140\"/><circle cx=\"85\" cy=\"16\" r=\"5\" fill=\"#253140\"/><g fill=\"#253140\"><circle cx=\"28\" cy=\"45\" r=\"5\"/><circle cx=\"92\" cy=\"45\" r=\"5\"/><circle cx=\"28\" cy=\"86\" r=\"5\"/><circle cx=\"92\" cy=\"86\" r=\"5\"/></g>"],
    ["mailbox", "Mailbox Cubie", 350, "silver", "#689aca", "Every letter gets a warm welcome. Even bills.", "<path d=\"M22 35h76v10H22Z\" fill=\"#294f7a\"/><path class=\"cubie-motion motion-mailflag\" style=\"transform-origin:101px 70px\" d=\"M101 70V27h15v13h-15\" fill=\"#e97367\" stroke=\"#d7e7ed\" stroke-width=\"3\"/><rect x=\"44\" y=\"96\" width=\"32\" height=\"11\" fill=\"#f8e6bb\"/><path d=\"m44 96 16 8 16-8\" fill=\"none\" stroke=\"#a88f6d\"/>"],
    ["crayon", "Crayon Cubie", 400, "silver", "#b784d8", "Colors outside the lines. Befriends everyone inside.", "<path d=\"m29 28 31-25 31 25Z\" fill=\"#8a54ac\"/><path d=\"M21 32h78v10H21ZM21 95h78v10H21Z\" fill=\"#50356d\"/><path d=\"m25 37 9-4 9 4 9-4 9 4 9-4 9 4 9-4\" fill=\"none\" stroke=\"#e6c5fa\" stroke-width=\"2\"/>"],
    ["sailor", "Sailor Cubie", 500, "silver", "#b8d9ef", "All aboard the good ship Friendship.", "<path d=\"M24 28h72l-7-17H31Z\" fill=\"#f2f4e7\"/><path d=\"M24 27h72\" stroke=\"#295883\" stroke-width=\"5\"/><path d=\"m23 91 37 17 37-17\" fill=\"none\" stroke=\"#295883\" stroke-width=\"8\"/><path d=\"m60 100-7 13 7-3 7 3Z\" fill=\"#e86a6d\"/>"],
    ["waffle", "Waffle Cubie", 650, "gold", "#e6bc70", "Every little square holds a big breakfast dream.", "<path d=\"M37 29v78m23-78v78m23-78v78M21 44h78M21 67h78M21 90h78\" stroke=\"#c38d44\" stroke-width=\"5\"/><path d=\"M39 36q4-7 13-5l20-1q12-2 14 5 1 6-12 7l-23 2q-13 0-12-8Z\" fill=\"#f4d56c\"/><path d=\"M44 27 68 23q5-1 7 3l3 9q1 4-4 5l-24 4q-5 0-6-4l-3-8q-1-4 3-5Z\" fill=\"#dfad43\"/><path d=\"m44 24 24-4q5-1 7 3l2 7q1 4-4 5l-24 4q-5 0-6-4l-2-6q-1-4 3-5Z\" fill=\"#ffec94\"/><path d=\"m46 26 21-3q4 0 5 3\" fill=\"none\" stroke=\"#fff8ce\" stroke-width=\"2\" stroke-linecap=\"round\"/>"],
    ["jellyfish", "Jellyfish Cubie", 750, "gold", "#c68edc", "Goes with the flow. Brings its own night-light.", "<path d=\"M20 43q40-45 80 0\" fill=\"#ecd0fa\"/><path d=\"M28 104q-9 16 2 23m17-23q-8 14 3 25m22-25q9 13-2 23m20-23q10 14-1 25\" fill=\"none\" stroke=\"#ba97e8\" stroke-width=\"5\"/><circle cx=\"40\" cy=\"33\" r=\"3\" fill=\"#fff4ff\"/>"],
    ["clockwork", "Clockwork Cubie", 900, "crystal", "#b99573", "Always makes time for one more friend.", "<g fill=\"none\" stroke=\"#ead2a0\" stroke-width=\"4\"><circle cx=\"29\" cy=\"40\" r=\"12\"/><circle cx=\"91\" cy=\"96\" r=\"12\"/><path d=\"M29 24v32m-16-16h32M91 80v32m-16-16h32\"/></g><circle cx=\"60\" cy=\"24\" r=\"13\" fill=\"#eee4c8\" stroke=\"#765e4c\" stroke-width=\"3\"/><path d=\"M60 16v8l7 4\" fill=\"none\" stroke=\"#5d493d\" stroke-width=\"2\"/>"],
    ["snowglobe", "Snowglobe Cubie", 1100, "crystal", "#a7d5e7", "A tiny winter that never forgets your birthday.", "<path d=\"M17 99h86v13H17Z\" fill=\"#705e99\"/><path d=\"m31 37 9-5m44 10 9 5\" stroke=\"#edfcff\" stroke-width=\"4\"/><path d=\"M22 96q15-12 30 0t46 0\" fill=\"#f3fbff\"/><g fill=\"#fff\"><circle cx=\"30\" cy=\"66\" r=\"2\"/><circle cx=\"87\" cy=\"78\" r=\"2\"/><circle cx=\"67\" cy=\"36\" r=\"2\"/></g>"],
    ["peacock", "Peacock Cubie", 1400, "diamond", "#58b5ba", "Dressed for the occasion. Every occasion.", "<path d=\"M20 65Q-9 5 25 14q18-30 35 2 17-32 35-2 34-9 5 51\" fill=\"#386d9b\"/><g fill=\"#75d6af\" stroke=\"#d5d77c\" stroke-width=\"3\"><ellipse cx=\"22\" cy=\"29\" rx=\"6\" ry=\"10\"/><ellipse cx=\"43\" cy=\"17\" rx=\"6\" ry=\"10\"/><ellipse cx=\"77\" cy=\"17\" rx=\"6\" ry=\"10\"/><ellipse cx=\"98\" cy=\"29\" rx=\"6\" ry=\"10\"/></g>"],
    ["neon_noodle", "Neon Noodle Cubie", 1700, "rainbow", "#4e416e", "Open all night. Serving smiles by the bowl.", "<path d=\"M24 94h72l-10 19H34Z\" fill=\"#ed81b5\"/><path d=\"m35 100 8-7 8 7 8-7 8 7 8-7 8 7\" fill=\"none\" stroke=\"#ffe38f\" stroke-width=\"3\"/><path d=\"m80 100 25-31m-17 31 24-25\" stroke=\"#9be9df\" stroke-width=\"3\"/><path class=\"cubie-motion motion-steam\" d=\"M33 37q-9-8 0-15m23 11q-9-8 0-15m23 19q-9-8 0-15\" fill=\"none\" stroke=\"#b1eff0\" stroke-width=\"3\"/>"],
    ["cosmic_whale", "Cosmic Whale Cubie", 2200, "empyrorite", "#626dba", "Swims through starlight. Stops for every wish.", "<path d=\"M20 82Q-1 55 4 85l16 13m80-16q21-27 16 3l-16 13\" fill=\"#8d9ade\"/><path d=\"M60 28q-18-18-27-10m27 10q18-18 27-10M60 28V9\" fill=\"none\" stroke=\"#b1eaf6\" stroke-width=\"4\"/><path d=\"m30 36 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z\" fill=\"#fff0ad\"/><circle cx=\"88\" cy=\"93\" r=\"3\" fill=\"#fff0ad\"/>"],
    ["toast", "Toast Cubie", 175, "bronze", "#d59c63", "Warm wishes, lightly toasted.", "<path d=\"M25 43q-7-20 12-20 12-11 23-3 11-8 23 3 19 0 12 20v56H25Z\" fill=\"#f8d998\" /><path d=\"M30 45v47m60-47v47\" fill=\"none\" stroke=\"#e7b87e\" stroke-width=\"2\" stroke-linecap=\"round\" /><path d=\"M50 30h20v10H50Z\" fill=\"#fff1a8\" /><circle cx=\"30\" cy=\"80\" r=\"3\" fill=\"#c89456\"/><circle cx=\"90\" cy=\"77\" r=\"2\" fill=\"#c89456\"/>"],
    ["kiwi", "Kiwi Cubie", 225, "bronze", "#a4cd6c", "A little fuzzy. A lot of vitamin C.", "<path d=\"M26 39q34-21 68 0M26 97q34 14 68 0\" fill=\"none\" stroke=\"#dded9b\" stroke-width=\"8\"/><path d=\"m31 36 3 5m12-10 1 6m28-6-1 6m14-2-3 5m-54 51 4-4m13 13 1-6m24 6-1-6m15-3-4-4\" fill=\"none\" stroke=\"#506b36\" stroke-width=\"2\" stroke-linecap=\"round\" />"],
    ["citrus", "Citrus Cubie", 250, "bronze", "#ffbc62", "Always brings a slice of sunshine.", "<path d=\"M25 43q35-27 70 0\" fill=\"#ffeab0\" /><path d=\"M60 30v11m-18-7 7 9m30-9-8 9\" fill=\"none\" stroke=\"#ef9d46\" stroke-width=\"2\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-sway\" style=\"transform-origin:60px 28px;\"><path d=\"M60 28q-4-23 20-23-1 22-20 23\" fill=\"#68a66a\" /><path d=\"m63 24 10-11\" fill=\"none\" stroke=\"#a9d88b\" stroke-width=\"2\" stroke-linecap=\"round\" /></g><path d=\"M29 98q31 11 62 0\" fill=\"none\" stroke=\"#ffe3a3\" stroke-width=\"3\" stroke-linecap=\"round\" />"],
    ["sprout", "Sprout Cubie", 275, "bronze", "#b6d19b", "Started small. Still reaching for the sun.", "<path d=\"M20 92h80v16H20Z\" fill=\"#b87e61\" /><path d=\"M25 97h70\" fill=\"none\" stroke=\"#e5b38b\" stroke-width=\"3\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-sway\" style=\"transform-origin:60px 29px;\"><path d=\"M60 29V10\" fill=\"none\" stroke=\"#4a8855\" stroke-width=\"3\" stroke-linecap=\"round\" /><path d=\"M60 22Q30 22 36 7q20-3 24 15M60 17Q84-1 88 14q-9 14-28 3\" fill=\"#78b872\" /></g>"],
    ["chef", "Chef Cubie", 325, "silver", "#f5dfbf", "The secret ingredient is one more try.", "<path d=\"M29 29V15q-7-20 13-16 13-14 23-1 22-7 25 11v20Z\" fill=\"#fff4df\" /><path d=\"M26 26h68v12H26Z\" fill=\"#ded5bf\" /><path d=\"M41 12v12m18-15v15m18-12v12\" fill=\"none\" stroke=\"#d9cdb4\" stroke-width=\"2\" stroke-linecap=\"round\" /><path d=\"m30 97 17-9 13 12 13-12 17 9v11H30Z\" fill=\"#faf2df\" /><circle cx=\"59\" cy=\"103\" r=\"2\" fill=\"#677780\"/>"],
    ["teacup", "Teacup Cubie", 375, "silver", "#c6e0db", "Steeped in patience. Served with a smile.", "<path d=\"M100 50h10q19 18-10 33\" fill=\"none\" stroke=\"#81aead\" stroke-width=\"7\" stroke-linecap=\"round\" /><path d=\"M24 36h72M21 104q39 12 78 0\" fill=\"none\" stroke=\"#f7ebcc\" stroke-width=\"5\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-steam\" style=\"transform-origin:60px 68px;\"><path d=\"M39 22q-7-7 0-15m21 15q-7-7 0-15m21 15q-7-7 0-15\" fill=\"none\" stroke=\"#d4efe7\" stroke-width=\"2\" stroke-linecap=\"round\" /></g><path d=\"M84 37v18h10V37Z\" fill=\"#f5d08a\" /><path d=\"M88 34v10\" fill=\"none\" stroke=\"#688c8c\" stroke-width=\"1\" stroke-linecap=\"round\" />"],
    ["camper", "Camper Cubie", 425, "silver", "#b9c88b", "Home is wherever the next trail begins.", "<path d=\"M24 32 38 10h44l14 22Z\" fill=\"#8b9c63\" /><path d=\"M11 34h98v7H11Z\" fill=\"#637849\" /><path d=\"M47 27h26v6H47Z\" fill=\"#c6a46a\" /><path d=\"m26 96 23-8 11 12 11-12 23 8-34 12Z\" fill=\"#e5ac67\" /><circle cx=\"60\" cy=\"101\" r=\"4\" fill=\"#789267\"/><path d=\"M12 54v35m96-35v35\" fill=\"none\" stroke=\"#7a8e62\" stroke-width=\"7\" stroke-linecap=\"round\" />"],
    ["penguin", "Penguin Cubie", 550, "silver", "#5e758c", "Waddles into every challenge with confidence.", "<path d=\"M32 42q28-8 56 0v58H32Z\" fill=\"#eaf1df\" /><path d=\"M31 108 22 118h26l-3-10m30 0-3 10h26l-9-10Z\" fill=\"#efbe68\" />", {"back": "<g class=\"cubie-motion motion-paddle\" style=\"transform-origin:60px 62px;\"><path d=\"M22 61Q-2 60 9 92l15-13M98 61q24-1 13 31L96 79Z\" fill=\"#455e78\" /></g>"}],
    ["firefly", "Firefly Cubie", 625, "gold", "#8ead79", "A tiny lantern with places to be.", "<path d=\"M40 30 32 13m48 17 8-17\" fill=\"none\" stroke=\"#4d6753\" stroke-width=\"3\" stroke-linecap=\"round\" /><circle cx=\"32\" cy=\"12\" r=\"4\" fill=\"#f6df8e\"/><circle cx=\"88\" cy=\"12\" r=\"4\" fill=\"#f6df8e\"/><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><path d=\"M27 92q33-10 66 0v11H27Z\" fill=\"#f1e590\" /><path d=\"M35 98h50\" fill=\"none\" stroke=\"#fff7c5\" stroke-width=\"3\" stroke-linecap=\"round\" /></g>", {"back": "<g class=\"cubie-motion motion-wing\" style=\"transform-origin:60px 48px;animation-duration:1.4s\"><path d=\"M26 69Q-6 18 17 21q20 0 23 36M94 69q32-51 9-48-20 0-23 36\" fill=\"#c5e0b6\" stroke=\"#91bba0\" stroke-width=\"2\"/></g>"}],
    ["robot", "Robot Cubie", 725, "gold", "#a5bdc7", "Beep boop. Friendship protocol complete.", "<path d=\"M60 28V10\" fill=\"none\" stroke=\"#617b91\" stroke-width=\"4\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><circle cx=\"60\" cy=\"8\" r=\"6\" fill=\"#a7eff2\"/></g><path d=\"M10 47h12v35H10Zm88 0h12v35H98Z\" fill=\"#617b91\" /><path d=\"M30 94h60v11H30Z\" fill=\"#547083\" /><path d=\"M38 98v4m11-4v4m11-4v4m11-4v4m11-4v4\" fill=\"none\" stroke=\"#bcebea\" stroke-width=\"2\" stroke-linecap=\"round\" /><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#ecdfa9\"/><circle cx=\"91\" cy=\"35\" r=\"3\" fill=\"#ecdfa9\"/>"],
    ["sunflower", "Sunflower Cubie", 800, "gold", "#bdcf8d", "Turns toward sunshine and good company.", "<g class=\"cubie-motion motion-sway\" style=\"transform-origin:60px 35px;\"><g transform=\"translate(21 -8) scale(.65)\"><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(0 60 30)\" fill=\"#f4c75c\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(45 60 30)\" fill=\"#ffe297\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(90 60 30)\" fill=\"#f4c75c\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(135 60 30)\" fill=\"#ffe297\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(180 60 30)\" fill=\"#f4c75c\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(225 60 30)\" fill=\"#ffe297\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(270 60 30)\" fill=\"#f4c75c\"/><ellipse cx=\"60\" cy=\"5\" rx=\"9\" ry=\"18\" transform=\"rotate(315 60 30)\" fill=\"#ffe297\"/><circle cx=\"60\" cy=\"30\" r=\"13\" fill=\"#a47b4e\"/><circle cx=\"56\" cy=\"27\" r=\"3\" fill=\"#c8a168\"/></g></g><path d=\"M25 95q10-13 21 3m48-3q-10-13-21 3\" fill=\"#749b62\" /><path d=\"M33 102h54\" fill=\"none\" stroke=\"#e2e7ad\" stroke-width=\"3\" stroke-linecap=\"round\" />"],
    ["lantern", "Lantern Cubie", 825, "gold", "#e3a878", "Keeps a warm light on for you.", "<path d=\"M40 29V16q20-22 40 0v13\" fill=\"none\" stroke=\"#7c665d\" stroke-width=\"5\" stroke-linecap=\"round\" /><path d=\"M17 29h86v10H17Zm0 69h86v10H17Z\" fill=\"#795c55\" /><path d=\"M25 40v56m70-56v56\" fill=\"none\" stroke=\"#a17259\" stroke-width=\"4\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><path d=\"M33 43v48m54-48v48\" fill=\"none\" stroke=\"#fff1b2\" stroke-width=\"4\" stroke-linecap=\"round\" /></g><path d=\"M55 108h10v15H55Z\" fill=\"#c4695a\" />"],
    ["aquarium", "Aquarium Cubie", 950, "crystal", "#88cbd7", "A pocket ocean with excellent neighbors.", "<path d=\"M23 94q15-8 30 0t44 0v12H23Z\" fill=\"#e7d2a6\" /><g class=\"cubie-motion motion-sway\" style=\"transform-origin:27px 99px;\"><path d=\"M27 99V82q-12-8-5-14m5 24q12-8 9-16\" fill=\"#599d84\" stroke=\"#599d84\" stroke-width=\"3\"/></g><g class=\"cubie-motion motion-steam\" style=\"transform-origin:60px 68px;\"><circle cx=\"89\" cy=\"83\" r=\"3\" fill=\"#d9fbf1\"/><circle cx=\"85\" cy=\"96\" r=\"2\" fill=\"#d9fbf1\"/><circle cx=\"90\" cy=\"39\" r=\"2\" fill=\"#d9fbf1\"/></g><path d=\"M27 46V36h17m40 1h9v8\" fill=\"none\" stroke=\"#e3fff5\" stroke-width=\"3\" stroke-linecap=\"round\" />"],
    ["geode", "Geode Cubie", 1050, "crystal", "#aa8cbb", "A quiet outside. A sparkling inner life.", "<path d=\"M25 42 36 29 58 36 83 28 96 45 89 94 69 107 36 99Z\" fill=\"#d9bce7\" /><path d=\"m25 42 21 3-10-16m60 16-24 2 11-19M36 99l15-12 18 20 20-13-17-8Z\" fill=\"#866aa6\" /><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><path d=\"M30 49v35m61-32-4 35\" fill=\"none\" stroke=\"#f5dcff\" stroke-width=\"3\" stroke-linecap=\"round\" /></g><path d=\"m47 29 9-16 13 19Z\" fill=\"#f0dcfa\" />"],
    ["frost", "Frost Cubie", 1150, "crystal", "#b0dfed", "Cool under pressure. Warm at heart.", "<path d=\"M22 33h76l-8 13-7-10-10 12-9-13-12 11-8-11-11 9Z\" fill=\"#e8fbff\" /><path d=\"M24 99 36 86l5 20m39 0 5-20 12 13Z\" fill=\"#7fb8d3\" /><g class=\"cubie-motion motion-spin\" style=\"transform-origin:60px 16px;animation-duration:12s\"><path d=\"M60 4v24M50 10l20 12M70 10 50 22m10-18-4 5m4-5 4 5\" fill=\"none\" stroke=\"#e9fcff\" stroke-width=\"2\" stroke-linecap=\"round\" /></g><path d=\"M27 55v29m66-29v29\" fill=\"none\" stroke=\"#efffff\" stroke-width=\"2\" stroke-linecap=\"round\" />"],
    ["music_box", "Music Box Cubie", 1200, "crystal", "#b69cce", "Tiny songs for very big feelings.", "<path d=\"M23 31h74v10H23ZM23 96h74v11H23Z\" fill=\"#705c99\" /><path d=\"M29 35h62m-62 65h62\" fill=\"none\" stroke=\"#e5c790\" stroke-width=\"2\" stroke-linecap=\"round\" /><path d=\"M100 72h11v-8\" fill=\"none\" stroke=\"#d7b987\" stroke-width=\"4\" stroke-linecap=\"round\" /><circle cx=\"111\" cy=\"62\" r=\"4\" fill=\"#e6cfa4\"/><g class=\"cubie-motion motion-sway\" style=\"transform-origin:60px 27px;\"><path d=\"M50 27V9l25-5v17h-4V11l-17 4v12Z\" fill=\"#f3dba0\" /><circle cx=\"47\" cy=\"27\" r=\"5\" fill=\"#f3dba0\"/><circle cx=\"68\" cy=\"22\" r=\"5\" fill=\"#f3dba0\"/></g>"],
    ["phoenix", "Phoenix Cubie", 1450, "diamond", "#efa278", "Every setback comes with a new sunrise.", "<g class=\"cubie-motion motion-thrust\" style=\"transform-origin:60px 32px;animation-duration:2s\"><path d=\"M38 32 44 8l17 12L77 4l9 28Z\" fill=\"#ffd48a\" /><path d=\"m46 31 9-14 9 12 13-16-3 20Z\" fill=\"#ffe9ad\" /></g><path d=\"M30 99q30 13 60 0\" fill=\"none\" stroke=\"#ffe3a2\" stroke-width=\"4\" stroke-linecap=\"round\" />", {"back": "<g class=\"cubie-motion motion-wing\" style=\"transform-origin:60px 55px;animation-duration:2.5s\"><path d=\"M23 62Q-5 38 4 21l18 14-4-24 29 39M97 62q28-24 19-41l-18 14 4-24-29 39\" fill=\"#d97362\" /><path d=\"M12 35 29 53m79-18-17 18\" fill=\"none\" stroke=\"#ffd395\" stroke-width=\"4\" stroke-linecap=\"round\" /></g>"}],
    ["storm", "Storm Cubie", 1550, "diamond", "#8b9bbb", "Every cloud deserves a dramatic entrance.", '<path d="M25 57Q23 45 36 47M40 38Q47 29 55 38M64 34Q77 27 82 42M29 91Q37 101 47 96M66 103Q78 106 83 96" fill="none" stroke="#dce5ff" stroke-width="1.8" stroke-linecap="round"/><g class="cubie-motion motion-energy" style="transform-origin:60px 68px"><path d="m20 73-13 20h12l-5 18 20-26H22Zm82-28-12 20h12l-5 18 20-26h-12Z" fill="#ffe09a" stroke="#fff0c4" stroke-width=".6"/></g>', { body: '<path d="M34 44C30 29 47 23 56 34C66 19 86 26 86 42C104 39 112 58 100 69C113 84 100 101 86 97C81 113 63 115 54 104C41 116 22 108 25 95C8 96 6 74 20 67C7 54 18 39 34 44Z"/>' }],
    ["koi", "Koi Cubie", 1600, "diamond", "#efead6", "Swims upstream. Waves to everyone downstream.", '<path d="M39 30q21-8 40 5l-9 15-25-5Z" fill="#e96c43"/>', { body: '<path d="M60 28C35 28 19 43 24 65C28 86 45 98 53 108H67C75 98 92 86 96 65C101 43 85 28 60 28Z"/>' }],
    ["moon_rabbit", "Moon Rabbit Cubie", 1650, "diamond", "#dfd4ec", "Delivers wishes by moonlight.", "<g class=\"cubie-motion motion-sway\" style=\"transform-origin:36px 33px;\"><path d=\"M28 33Q12-7 29-3q16 4 16 36Z\" fill=\"#e9def2\" /><path d=\"M31 25Q23 3 29 5q7 5 8 20Z\" fill=\"#cca5ca\" /></g><g class=\"cubie-motion motion-sway\" style=\"transform-origin:84px 33px;animation-delay:-1.7s\"><path d=\"M76 33q0-40 17-36 17 7-1 36Z\" fill=\"#e9def2\" /><path d=\"M83 25q1-22 8-20 5 6-1 20Z\" fill=\"#cca5ca\" /></g><path d=\"M26 96q9-14 22 0m24 0q13-14 22 0\" fill=\"#c3acd8\" /><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><circle cx=\"60\" cy=\"25\" r=\"6\" fill=\"#fff0bd\"/></g>"],
    ["kaleidoscope", "Kaleidoscope Cubie", 1900, "rainbow", "#c7b9dd", "Every turn reveals another little wonder.", "<g class=\"cubie-motion motion-spin\" style=\"transform-origin:60px 28px;animation-duration:14s\"><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#ed9baf\" transform=\"rotate(0 60 28)\"/><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#f3d887\" transform=\"rotate(60 60 28)\"/><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#9fdab5\" transform=\"rotate(120 60 28)\"/><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#91cfe4\" transform=\"rotate(180 60 28)\"/><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#a5adeb\" transform=\"rotate(240 60 28)\"/><path d=\"M60 28 51 13 60 1 69 13Z\" fill=\"#c8a4df\" transform=\"rotate(300 60 28)\"/><circle cx=\"60\" cy=\"28\" r=\"5\" fill=\"#fff2d5\"/></g><g class=\"cubie-motion motion-color\" style=\"transform-origin:60px 68px;\"><path d=\"M24 93 42 88l18 12 18-12 18 5-18 13-18-6-18 6Z\" fill=\"#a2decb\" /><path d=\"M25 37h70\" fill=\"none\" stroke=\"#ffe7a6\" stroke-width=\"4\" stroke-linecap=\"round\" /></g>"],
    ["carnival", "Carnival Cubie", 2000, "rainbow", "#ecb0c1", "The parade starts whenever you smile.", "<path d=\"M16 38 60 1l44 37Z\" fill=\"#ef7f97\" /><path d=\"M60 1 36 38h17Zm0 0 7 37h17Z\" fill=\"#fbe5a4\" /><path d=\"M16 38h88v8H16Z\" fill=\"#a2cfd1\" /><path d=\"M29 97h62\" fill=\"none\" stroke=\"#f5e4b5\" stroke-width=\"5\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-sway\" style=\"transform-origin:60px 3px;\"><path d=\"M60 3V-8l20 6-20 5Z\" fill=\"#96d7c6\" /></g><circle cx=\"31\" cy=\"100\" r=\"3\" fill=\"#ca83b4\"/><circle cx=\"60\" cy=\"100\" r=\"3\" fill=\"#ca83b4\"/><circle cx=\"89\" cy=\"100\" r=\"3\" fill=\"#ca83b4\"/>"],
    ["prism_moth", "Prism Moth Cubie", 2100, "rainbow", "#b8a0df", "Follows every color of light. Always finds a friend.",
      '<path d="M42 31 35 12m43 19 7-19" fill="none" stroke="#eadbff" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="12" r="4" fill="#ffb5cf"/><circle cx="85" cy="12" r="4" fill="#a5f2de"/><path d="m30 96 15-7 15 11 15-11 15 7-15 10-15-6-15 6Z" fill="#ffe6a0"/>',
      { back: '<g class="cubie-motion motion-wing" style="transform-origin:60px 64px;animation-duration:3s"><path d="M35 65Q-7 54 2 13q33 1 45 35M85 65q42-11 33-52-33 1-45 35" fill="#f69dbe" stroke="#ffe9ce" stroke-width="2"/><path d="M31 65Q-8 75 9 113q26-3 38-27M89 65q39 10 22 48-26-3-38-27" fill="#91dce4" stroke="#e4faff" stroke-width="2"/><path d="M7 23q21 7 29 28L13 43Zm106 0q-21 7-29 28l23-8Z" fill="#ffe49a"/><path d="m10 80 24-6-15 23Zm100 0-24-6 15 23Z" fill="#b6a0f4"/><circle cx="16" cy="35" r="5" fill="#a9e7ba"/><circle cx="104" cy="35" r="5" fill="#a9e7ba"/></g>' }],
    ["rainbow_sundae", "Rainbow Sundae Cubie", 2150, "rainbow", "#ffe2bd", "Seven scoops of happiness. The cherry is a bonus.",
      '<path d="M17 41q-7-20 14-24 6-19 24-9 18-15 30 3 23-2 20 30Z" fill="#ffaacb"/><path d="M22 39q-5-15 11-19 13-3 19 19Z" fill="#ffe294"/><path d="M45 39q-3-23 14-23 19-2 20 23Z" fill="#a5e6c0"/><path d="M73 39q-1-18 14-17 17 0 15 17Z" fill="#a7c7ff"/><path d="M20 38h80v7q-8 12-15 0-8 17-16 0-8 11-17 0-8 15-16 0-9 8-16 0Z" fill="#fff3e4"/><g class="cubie-motion motion-hover" style="transform-origin:60px 9px;animation-duration:3s"><circle cx="60" cy="9" r="8" fill="#e96b94"/><path d="M60 2q0-10 10-10" fill="none" stroke="#73b893" stroke-width="3"/><circle cx="57" cy="6" r="2" fill="#ffe8ed"/></g><path d="M18 96h84l-13 17H31Z" fill="#b6a0e4"/><path d="M31 101h58" stroke="#e9d8ff" stroke-width="3" stroke-linecap="round"/><path d="m29 31 5 2m21-9 3 4m25 3 4-2" stroke="#dd86b5" stroke-width="3" stroke-linecap="round"/>'],
    ["matrix", "Matrix Cubie", 2225, "rainbow", "#030806", "The code says hello. Cubie waves back.", '<path d="M25 34v68m70-68v68" stroke="#146b3b" stroke-width="1"/>', { faceColor: "#ffffff" }],
    ["cyber", "Cybercubie", 900, "crystal", "#413d69", "Behind the neon mask: one very friendly smile.", '<path d="M24 43q36-15 72 0v48q-36 23-72 0Z" fill="#1b2947" stroke="#9debe9" stroke-width="2"/>', { faceColor: "#b7fff0" }],
    ["solar_seraph", "Solar Seraph Cubie", 2400, "empyrorite", "#e8c98e", "Carries dawn beneath both wings.", "<g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;\"><ellipse cx=\"60\" cy=\"12\" rx=\"24\" ry=\"7\" fill=\"none\" stroke=\"#ffecac\" stroke-width=\"3\"/><path d=\"M26 45v43m68-43v43\" fill=\"none\" stroke=\"#fff5ce\" stroke-width=\"2\" stroke-linecap=\"round\" /></g><path d=\"M23 94 41 88l19 12 19-12 18 6-18 13-19-7-19 7Z\" fill=\"#f6e4bb\" />", {"back": "<g class=\"cubie-motion motion-wing\" style=\"transform-origin:60px 54px;animation-duration:3s\"><path d=\"M23 71Q-5 61 1 20l12 13 1-23 14 22 6-17 13 34M97 71q28-10 22-51l-12 13-1-23-14 22-6-17-13 34\" fill=\"#fff0ce\" stroke=\"#d8b576\" stroke-width=\"2\"/><path d=\"M12 40 27 61m81-21L93 61\" fill=\"none\" stroke=\"#e6c383\" stroke-width=\"2\" stroke-linecap=\"round\" /></g>"}],
    ["star_cartographer", "Star Cartographer Cubie", 2800, "empyrorite", "#637d9b", "Maps every star. Leaves room for new wishes.", "<path d=\"M23 34h74v68H23Z\" fill=\"#405b7a\" /><path d=\"M29 40 45 35l17 8 23-6 7 9M28 92l18 7 22-9 23 10\" fill=\"none\" stroke=\"#86bbcd\" stroke-width=\"1.5\" stroke-linecap=\"round\" /><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-0.0s\"><circle cx=\"29\" cy=\"40\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-0.7s\"><circle cx=\"45\" cy=\"35\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-1.4s\"><circle cx=\"62\" cy=\"43\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-2.0999999999999996s\"><circle cx=\"85\" cy=\"37\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-2.8s\"><circle cx=\"28\" cy=\"92\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-3.5s\"><circle cx=\"46\" cy=\"99\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-4.199999999999999s\"><circle cx=\"68\" cy=\"90\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-energy\" style=\"transform-origin:60px 68px;animation-delay:-4.8999999999999995s\"><circle cx=\"91\" cy=\"100\" r=\"2.7\" fill=\"#fff1bd\"/></g><g class=\"cubie-motion motion-spin\" style=\"transform-origin:60px 15px;animation-duration:18s\"><path d=\"m60-1 4 12 13 4-13 4-4 12-4-12-13-4 13-4Z\" fill=\"#ffe5a3\" /></g><path d=\"M21 33v70m78-70v70\" fill=\"none\" stroke=\"#c7daea\" stroke-width=\"2\" stroke-linecap=\"round\" />", {"faceColor": "#e7f4f1"}],
  ];
  shopCustoms.push(
    ["camera", "Camera Cubie", 350, "silver", "#779ca8", "Collects happy moments. Never asks you to stop smiling.",
      '<path d="M22 32h76v14H22Z" fill="#334855"/><path d="M35 28V17h34l8 11" fill="#334855" stroke="#b6d3d8" stroke-width="2"/><rect x="42" y="20" width="20" height="8" rx="2" fill="#c3f4ed"/><rect x="78" y="21" width="13" height="7" rx="2" fill="#efb57c"/><circle cx="60" cy="85" r="21" fill="#334855" stroke="#d0e6e4" stroke-width="3"/><circle cx="60" cy="85" r="15" fill="#567b97" stroke="#95c7d5" stroke-width="2"/><path d="M49 81q3-9 12-8" fill="none" stroke="#d0fff3" stroke-width="3"/><path d="M25 51v45m70-45v45" stroke="#496575" stroke-width="4"/>'],
    ["axolotl", "Axolotl Cubie", 700, "gold", "#f2b1c7", "All smiles. All gills. Always glad you are here.",
      '<path d="M28 37q32-10 64 0M30 100q30 7 60 0" fill="none" stroke="#ffdce5" stroke-width="3"/><g fill="#d875a2"><circle cx="27" cy="79" r="2"/><circle cx="33" cy="85" r="1.5"/><circle cx="93" cy="79" r="2"/><circle cx="87" cy="85" r="1.5"/></g>',
      { back: '<g class="cubie-motion motion-sway" style="transform-origin:60px 68px"><path d="M23 52Q-5 43 0 22q20 2 23 30M21 65Q-13 69-10 49q20-7 31 16M23 78Q-2 98-8 77q12-14 31 1M97 52q28-9 23-30-20 2-23 30M99 65q34 4 31-16-20-7-31 16M97 78q25 20 31-1-12-14-31 1" fill="#e97fa9" stroke="#ffc7d9" stroke-width="2"/><path d="M22 51 6 30m15 34-24-9m25 23L0 82M98 51l16-21M99 64l24-9m-25 23 22 4" stroke="#b95486" stroke-width="2" fill="none"/></g>' }],
    ["hourglass", "Hourglass Cubie", 1200, "diamond", "#badbe0", "There is always time for one more little adventure.",
      '<path d="M28 35h64L67 66v7l25 28H28l25-28v-7Z" fill="#e6f5ed" stroke="#79a4ae" stroke-width="2"/><path d="M34 40h52L60 64Z" fill="#edc477"/><path d="M32 99 60 80 88 99Z" fill="#edc477"/><path class="cubie-motion motion-energy" d="M60 65v17" stroke="#d5a452" stroke-width="2"/><path d="M24 30v74m72-74v74" stroke="#6d567d" stroke-width="5"/><path d="M16 23h88v12H16ZM16 102h88v12H16Z" fill="#80658d" stroke="#d8b7d4" stroke-width="2"/><path d="M22 27h76M22 110h76" stroke="#f3d8ae" stroke-width="2"/>'],
  );
  shopCustoms.push(["retro","Retro Cubie",1000,"silver","#9bbc0f","Four shades of green. A pocket-sized classic.",'<g data-art="retro"/>'], ["invisible","Invisible Cubie",600,"silver","none","Only the eyes give them away.",'<g data-art="invisible"/>']);
  shopCustoms.push(["dbtv","DBTV Cubie",3000,"rainbow","#ffffff","A little broadcast from a very friendly frequency.",
    '<path d="M60 28V18M60 18 37 4M60 18 83 4" fill="none" stroke="#13131d" stroke-width="4" stroke-linecap="round"/><rect x="27" y="35" width="34" height="18" rx="2" fill="#f7f7fb" stroke="#14141d" stroke-width="2"/><path d="M44 35v18M33 39h5m-2.5 0v10M33 49h5" stroke="#11111c" stroke-width="2"/><circle class="dbtv-record" cx="53" cy="44" r="4" fill="#f42d48"/>',
    {back:'<g class="dbtv-wires" fill="none" stroke="#090912" stroke-width="5" stroke-linecap="round">'+Array.from({length:6},(_,i)=>`<path class="dbtv-wire" style="--wire-delay:${-i*.3}s" d="M${30+i*12} 99c-16 10 18 24 -4 34"><animate attributeName="d" dur="${2.1+i*.17}s" begin="${-i*.38}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" values="M${30+i*12} 99c-16 10 18 24 -4 34;M${30+i*12} 99c-7 16 -21 22 -12 36;M${30+i*12} 99c16 10 -18 24 4 34;M${30+i*12} 99c7 16 21 22 12 36;M${30+i*12} 99c-16 10 18 24 -4 34"/></path>`).join('')+'</g>'}]);
  shopCustoms.push(["dbth","DBTH Cubie",3000,"rainbow","#ffffff","Death By Triple Hacker · gmaster32’s OC from Nate’s Death By universe.",
    '<path d="M60 29V17M60 17 30 0M60 17V7M60 17 90 0" fill="none" stroke="#191923" stroke-width="3.5" stroke-linecap="round"/><g class="cubie-motion motion-hover dbth-symbol" style="transform-origin:60px 58px;animation-duration:3s"><path d="M45 43h13v13H45Z" fill="#f25022"/><path d="M61 43h13v13H61Z" fill="#7fba00"/><path d="M45 59h13v13H45Z" fill="#00a4ef"/><path d="M61 59h13v13H61Z" fill="#ffb900"/></g>',
    {back:'<g fill="none" stroke="#222231" stroke-width="3" stroke-linecap="round">'+[[20,28,-2,47],[100,28,122,47],[20,108,-2,118],[100,108,122,118]].map(([x,y,hx,hy],i)=>`<g class="dbth-arm cubie-motion motion-sway" style="transform-origin:${x}px ${y}px;animation-delay:${-i*.5}s;animation-duration:${2.4+i*.2}s"><path d="M${x} ${y}C${hx} ${y-12} ${hx+(i%2?18:-18)} ${hy-8} ${hx} ${hy}"/><rect x="${hx-6}" y="${hy-3}" width="12" height="12" rx="1" fill="#ef3549" stroke="#9e233d" stroke-width="1.5"/><path d="M${hx-3} ${hy}h5" stroke="#ffadb3" stroke-width="1.5"/></g>`).join('')+'</g>'}]);
  for (const [id, name, price, tier, color, flavor, detail, layers = {}] of shopCustoms)
    add(`shop_${id}`, name, null, color, detail, square, { price, tier, flavor, ...layers });
  add("shop_toasted_marshmallow", "Toasted Marshmallow Cubie", null, "#fff0d7",
    '<path d="M25 39Q37 23 60 30Q81 22 95 39V48Q87 57 80 45Q73 60 64 46Q52 59 45 45Q34 54 25 46Z" fill="#704435"/><ellipse cx="35" cy="81" rx="8" ry="4" fill="#eea5a0"/><ellipse cx="85" cy="81" rx="8" ry="4" fill="#eea5a0"/>',
    '<rect x="20" y="28" width="80" height="80" rx="23"/>',
    { price: 310, tier: "silver", faceColor: "#603b32", flavor: "Toasty on the outside. A complete softie inside." });
  add("shop_boba", "Boba Cubie", null, "#d7aa87",
    '<path d="M72 34L79 9H88L80 34Z" fill="#a687d2" stroke="#f4dafa" stroke-width="1.2"/><path d="M78 16h8m-10 7h8" stroke="#fff0e8" stroke-width="2"/><rect x="18" y="28" width="84" height="9" rx="4" fill="#fff0dc"/><g fill="#573e4b" stroke="#986e78" stroke-width="1"><circle cx="33" cy="96" r="5"/><circle cx="46" cy="99" r="5"/><circle cx="60" cy="96" r="5"/><circle cx="74" cy="99" r="5"/><circle cx="87" cy="96" r="5"/></g>',
    '<path d="M20 28H100L94 96Q93 108 81 108H39Q27 108 26 96Z"/>',
    { price: 435, tier: "silver", faceColor: "#573e4b", flavor: "A little sip of happiness. Extra pearls, always." });
  add("shop_starlight_terrarium", "Starlight Terrarium Cubie", null, "#87c9c4",
    '<rect x="27" y="25" width="66" height="12" rx="5" fill="#b98b63" stroke="#f6d9a3"/><path d="M27 92Q60 84 93 92L89 104H31Z" fill="#497d75"/><path d="M60 102V88M60 96Q44 94 48 86Q59 85 60 96M60 93Q76 91 73 83Q62 82 60 93" fill="#a6e4b4" stroke="#d9f5b9" stroke-width="1"/><path d="m34 43 2-5 2 5 5 2-5 2-2 5-2-5-5-2Zm48 5 1-4 2 4 4 2-4 1-2 4-1-4-4-1Z" fill="#fff1ba"/>',
    '<path d="M32 28H88V37Q100 44 100 60V91Q100 108 83 108H37Q20 108 20 91V60Q20 44 32 37Z"/>',
    { price: 925, tier: "crystal", faceColor: "#244c63", flavor: "Grows tiny constellations. Water with moonlight." });
  add("shop_puzzle_cube", "Puzzle Cube Cubie", null, "#548eea",
    '<path d="M20 54h80M20 81h80M47 28v80M73 28v80" stroke="#172027" stroke-width="3"/>', square,
    { price: 2000, tier: "rainbow", flavor: "One more turn. Almost there. Forever." });
  const everydayShopCubies = [
    ['moon', 'Moon Cubie', 900, 'crystal', '#bec9e4', 'A pocket-sized moon. Every crater holds a wish.', '<circle cx="60" cy="68" r="40"/>'],
    ['sun', 'Sun Cubie', 1100, 'diamond', '#ffbe45', 'Brings the sunshine, even on your rainy days.', '<circle cx="60" cy="68" r="40"/>'],
    ['ice_cream', 'Ice Cream Cubie', 750, 'gold', '#ffbbd4', 'One scoop of smiles. Extra sprinkles, please.', '<path d="M20 76V66a40 38 0 0 1 80 0v22q-7 15-14 1-6 20-15 4-9 20-18 0-10 17-17 0-16 7-16-17Z"/>'],
    ['ice', 'Ice Cubie', 850, 'crystal', '#99e5f5', 'Cool little corners. Warm little heart.', '<path d="M30 28h59l11 11v58l-11 11H30L20 97V39Z"/>'],
    ['sugar', 'Sugar Cubie', 550, 'silver', '#f5edf8', 'A tiny cube of sweetness with a crunchy sparkle.', '<rect x="20" y="28" width="80" height="80" rx="5"/>'],
    ['lightbulb', 'Lightbulb Cubie', 1000, 'diamond', '#ffe5a0', 'Had a bright idea. It was becoming your friend.', '<path d="M60 28c-24 0-40 15-40 35 0 20 15 25 20 36v9h40v-9c5-11 20-16 20-36 0-20-16-35-40-35Z"/>'],
  ];
  for (const [key,name,price,tier,color,flavor,body] of everydayShopCubies)
    add(`shop_${key}`, name, null, color, `<path d="M30 43q8-9 19-9" fill="none" stroke="${color}" stroke-width="2"/>`, body, { price, tier, flavor });
  add("shop_rainbow_crayon", "Rainbow Crayon Cubie", null, "#b984ed",
    '<path d="M22 28 60-9 98 28Z" fill="#ffbd65"/>',
    '<rect x="20" y="28" width="80" height="80" rx="8"/>', {
      price: 2026, tier: "rainbow", faceColor: "#292347",
      flavor: "Every color in one little friend. Draw something wonderful.",
    });
  add("shop_balloon", "Balloon Cubie", null, "#ef769f",
    '<path d="M55 105 52 114q8 4 16 0l-5-9" fill="#cb477d" stroke="#ffb8d2" stroke-width="1"/><path class="balloon-string" d="M60 116c-15 13 15 18 0 32" fill="none" stroke="#e8dbea" stroke-width="1.5" stroke-linecap="round"/>',
    '<path d="M60 28C36 28 20 43 20 64c0 23 19 39 40 44 21-5 40-21 40-44 0-21-16-36-40-36Z"/>', {
      price: 500, tier: "gold", faceColor: "#65233f",
      flavor: "Full of happy thoughts. Please hold the string.",
    });
  add("shop_loco", "Loco Cubie", null, "#ef3448",
    '<path d="M27 49v-8q0-6 7-6h43" fill="none" stroke="#ff9c98" stroke-width="2" stroke-linecap="round"/>', square, {
      price: 685, tier: "gold", faceColor: "#fff071",
      flavor: "A little dizzy. A lot of wiggle.",
    });
  add("shop_hacker", "Hacker Cubie", null, "#858b98",
    '<path d="M60 28 56 42 64 49 57 58 63 66 55 77 62 84 58 96 63 108" fill="none" stroke="#b28fff" stroke-width="3"/>',
    '<rect x="20" y="28" width="80" height="80" rx="5"/>', {
      price: 4000, tier: "empyrorite", flavor: "Half hello, half system error. Do not shake the hand.",
    });
  add("shop_crabby", "Crabby Cubie", null, "#123c79",
    '<path d="M28 43q0-8 8-8h48M27 85v10q0 6 7 6h49" fill="none" stroke="#3677b5" stroke-width="2"/><path d="M33 36h47" stroke="#78b9df" stroke-width="1.2"/><g fill="#2c64a0"><circle cx="29" cy="77" r="2"/><circle cx="91" cy="77" r="2"/></g>' +
    [0, 1].map(side => `<g transform="${side ? 'translate(120 0) scale(-1 1)' : 'translate(0 0)'}"><g transform="translate(-6 52)"><path d="M29 17C17 13 15 0 1 4C-7 6-8 17-1 22" fill="none" stroke="#143c73" stroke-width="14" stroke-linecap="round"/><path d="M27 16Q14 2 2 7" fill="none" stroke="#3474aa" stroke-width="5" stroke-linecap="round"/><g class="cubie-motion crabby-claw" style="animation-delay:${side ? '-1.1' : '0'}s"><g class="cubie-motion crabby-pincer crabby-pincer-left" style="animation-delay:${side ? '-1.1' : '0'}s"><path d="M-4 7C-22 8-27 25-21 39C-17 48-9 54-2 55C-8 45-11 36-7 31C-2 25 2 16-4 7Z" fill="#245e9a" stroke="#397bb3" stroke-width="1"/><path d="M-21 39C-17 48-9 54-2 55C-6 48-9 41-9 36Q-16 33-21 39Z" fill="#e74a53"/><path d="M-19 25Q-21 35-15 41" fill="none" stroke="#74a6c5" stroke-width="1.5" stroke-linecap="round"/></g><g class="cubie-motion crabby-pincer crabby-pincer-right" style="animation-delay:${side ? '-1.1' : '0'}s"><path d="M3 8C19 8 24 22 21 34C19 44 11 51 4 54C9 43 12 34 8 30C2 24-2 16 3 8Z" fill="#2869a2" stroke="#397bb3" stroke-width="1"/><path d="M21 34C19 44 11 51 4 54C8 45 10 39 10 34Q16 30 21 34Z" fill="#f05c61"/><path d="M18 35Q17 42 12 46" fill="none" stroke="#ffa2a2" stroke-width="1.3" stroke-linecap="round"/></g><path d="M-12 15C-19 1-9-9 3-7C17-5 20 7 12 19Q1 29-12 15Z" fill="#22598f"/><path d="M-10 4Q-4-3 5 0" fill="none" stroke="#5994bd" stroke-width="2" stroke-linecap="round"/><g fill="#3975a6"><circle cx="-6" cy="12" r="1.4"/><circle cx="3" cy="15" r="1"/><circle cx="8" cy="7" r="1.3"/></g></g></g></g>`).join(''), square, {
      price: 1020, tier: "diamond", faceColor: "#e2f5ff",
      flavor: "Six little steps. Two big hugs. Mind the pincers.",
      back: [0, 1].map(side => `<g transform="${side ? 'translate(120 0) scale(-1 1)' : 'translate(0 0)'}">` +
        ['M25 65Q8 51-5 62Q-14 68-17 79', 'M23 79Q2 72-8 83Q-17 91-18 101', 'M26 93Q6 96 0 110Q-4 118-2 124'].map((d,i) => `<g class="crabby-leg"><path d="${d}" fill="none" stroke="#0c2855" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${i%2 ? '#3d76ae' : '#285b96'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('') + '</g>').join(''),
    });
  const spaceJunkShards = [
    'M21 31 43 28 39 42 24 48 19 40Z',
    'M47 29 67 30 72 42 56 48 43 42Z',
    'M72 29 96 33 100 45 80 49 76 41Z',
    'M22 52 38 47 49 55 44 68 23 70 19 62Z',
    'M53 51 72 47 78 61 68 72 49 67Z',
    'M82 53 99 49 98 69 80 74 75 66Z',
    'M22 75 43 73 49 85 37 94 20 88Z',
    'M49 73 67 77 76 73 80 88 67 95 51 89Z',
    'M85 79 99 74 100 94 86 101 80 91Z',
    'M23 94 38 99 45 94 51 107 29 108 20 103Z',
    'M55 96 67 100 77 96 81 107 57 108Z',
    'M87 105 98 99 100 108 86 110Z',
  ];
  add("shop_space_junk", "Space Junk Cubie", null, "none",
    spaceJunkShards.map(d => `<path d="${d}"/>`).join(''),
    spaceJunkShards.map(d => `<path d="${d}"/>`).join(''),
    { price: 1230, tier: "diamond", faceColor: "#baf5ff", flavor: "Some assembly required. The smile arrived intact." });
  add("singularity", "Singularity Cubie", "core_clutch", "#03040c",
    '<circle cx="60" cy="67" r="39" fill="none" stroke="#c3a5ff" stroke-width="2"/>',
    '<circle cx="60" cy="67" r="39"/>',
    { faceColor: "#d4faff", flavor: "One tiny heartbeat. One enormous smile." });
  add("news_anchor", "News Cubie", "news_ideas_10", "#b7ee7c",
    '<path d="M20 82h80v12q0 14-14 14H34q-14 0-14-14Z" fill="#152233"/><path d="m44 82 16 26 16-26" fill="#fff8e6"/><path d="m40 82-8 9 11 4-5 4 20 9-10-26m32 0 8 9-11 4 5 4-20 9 10-26" fill="#43556f" stroke="#bed7ee" stroke-width=".7"/><path d="m60 87-8-4v9l8-4 8 4v-9Z" fill="#101923"/><circle cx="60" cy="97" r="1.4" fill="#172131"/><path d="m80 96 4-5 4 5" fill="#d9b6ff"/><path d="M24 39v25" stroke="#efffd1" stroke-width="2" stroke-linecap="round"/>', square,
    {tier:"empyrorite",serverReward:true,flavor:"Ten bright ideas, approved by the creators. Live from Cubie’s desk!"});
  catalog.push(...expansion.catalog);
  add("shop_moonveil", "Moonveil Moth Cubie", null, "#79d9cd",
    '<path d="M67 58l5-9 5 8-5 8Z" fill="#d7f7d6" stroke="#d8bb86"/><path d="m72 49 5 8-5 8Z" fill="#7ab6c9"/>', square,
    { price: 7500, tier: "empyrorite", portrait: moonveilPortrait, flavor: "Carries the moon home between two panes of sea glass." });
  add("shop_solstice", "Solstice Sovereign Cubie", null, "#f2bc72",
    '<path d="M71 48l6-8 5 6-6 9Z" fill="#ed6965" stroke="#fff1ad"/><path d="m77 40 5 6-6 9Z" fill="#9b3356"/>', square,
    { price: 10000, tier: "empyrorite", portrait: solsticePortrait, flavor: "Turns the sun dial by one tooth, and a new morning begins." });
  // Code grants are permanent; the achievement remains an independent unlock.
  const testerCodeActive = false;
  const redeemTesterCode = name => testerCodeActive && typeof name === "string"
    && name.trim().toLowerCase() === "gravitron618";
  const unlocked = (item, medals, owned = [], testerTon618 = false) => item.id === "classic"
    || (testerTon618 === true && item.id === "ton_618") || (item.serverReward ? owned.includes(item.id) : item.price
    ? owned.includes(item.id) : item.achievements.some(id => !!medals[id]));
  function selected(id, medals, owned = [], testerTon618 = false) {
    const item = catalog.find(item => item.id === id);
    return item && unlocked(item, medals, owned, testerTon618) ? item : catalog[0];
  }
  // Bounds of the front silhouettes, excluding hats, wheels, and other trim.
  // Every front is fitted to Classic Cubie's 145px square; accessories can
  // extend past it without shrinking the character or changing its face.
  const bodyBounds = {
    golden_hand: [9, -1, 101, 113],
    pumpkin: [18.8723, 26.3594, 82.2554, 81.5819],
    phantom_emperor: [18.8723, 26.3594, 82.2554, 81.5819],
    phantom_king: [18.8723, 26.3594, 82.2554, 81.5819],
    shop_cloud: [12, 24, 96, 88], shop_storm: [12, 24, 96, 88], shop_arcade_cabinet: [10, 18, 100, 114],
    bookworm: [15, 24.6522, 90, 81.3478], rocket: [20, 11, 80, 88],
    turtle: [17, 24, 86, 86], comet: [19, 27, 82, 82], moon: [18, 26, 84, 84],
    diamond: [15, 23, 90, 82], ghost: [18, 21, 84, 88], star: [9, 8, 102, 101],
    pixel: [18, 22, 84, 84], mushroom: [28, 34, 64, 73], vortex: [21, 28, 78, 78], ton_618: [21, 28, 78, 78], singularity: [21, 28, 78, 78],
  };
  function sideColor(color) {
    const rgb = color.match(/[a-f\d]{2}/gi).map(channel => parseInt(channel, 16));
    return '#' + rgb.map((channel, index) => Math.round(channel * .54 + [2, 6, 0][index])
      .toString(16).padStart(2, '0')).join('');
  }
  let artId = 0;
  // Vector symbols stay crisp at mascot size and never depend on emoji fonts.
  const wildCardSymbols = [
    ['heart', 'M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5Z'],
    ['diamond', 'M12 2 21 12 12 22 3 12Z'],
    ['club', 'M10 16C1 21 0 10 7 10 1 0 23 0 17 10c7 0 6 11-3 6l3 6H7Z'],
    ['spade', 'M12 2C9 7 2 9 2 14c0 6 7 7 10 2 3 5 10 4 10-2 0-5-7-7-10-12Zm0 14-4 6h8Z'],
    ['star', 'm12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z'],
    ['moon', 'M18 3A10 10 0 1 0 21 19 10 10 0 0 1 18 3Z'],
    ['sun', 'M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'],
    ['lightning', 'M13 1 4 14h7l-1 9L21 9h-8Z'],
    ['snowflake', 'M12 1v22M2 6l20 12M2 18 22 6M8 3l4 3 4-3M8 21l4-3 4 3M2 10l4-2-1-4M19 20l-1-4 4-2M2 14l4 2-1 4M19 4l-1 4 4 2'],
    ['flame', 'M12 1C14 8 4 7 5 16c1 8 15 8 15-1 0-4-3-6-3-6l-3 4C16 7 14 4 12 1Z'],
    ['drop', 'M12 2C9 8 4 12 4 16a8 7 0 0 0 16 0c0-4-5-8-8-14ZM8 16q0 3 3 3'],
    ['leaf', 'M3 21C-1 5 8 1 22 2 22 16 18 24 3 21ZM3 21 18 6M8 16v-5m5 0h5'],
    ['flower', 'M12 9C4-4-4 12 9 12-4 20 12 28 12 15c8 13 16-3 3-3C28 4 12-4 12 9ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z'],
    ['clover', 'M12 12C-5 14 2-3 12 7 9-7 29 1 17 12c14-3 6 17-5 5C1 29-7 9 12 12Zm0 5 5 6'],
    ['crown', 'M3 19 1 5l7 6 4-9 4 9 7-6-2 14ZM4 22h16'],
    ['key', 'M11 7a5 5 0 1 0-10 0 5 5 0 0 0 10 0Zm-1 4 11 11m-6-6 3-3m0 6 3-3'],
    ['lock', 'M6 10V7a6 6 0 0 1 12 0v3M3 10h18v12H3Zm9 4v4'],
    ['eye', 'M1 12q11-16 22 0-11 16-22 0Zm15 0a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z'],
    ['spiral', 'M12 12q5-5 7 1c2 9-14 12-16 0C0 0 20-5 23 10'],
    ['infinity', 'M12 12C-3-5-3 29 12 12S27 29 12 12Z'],
    ['music', 'M9 18V5l12-3v13M9 9l12-3M9 18c-1-5-9-2-7 2 1 3 7 1 7-2Zm12-3c-1-5-9-2-7 2 1 3 7 1 7-2Z'],
    ['bell', 'M3 18h18l-3-4V8A6 6 0 0 0 6 8v6ZM9 21q3 3 6 0M12 2V0'],
    ['hourglass', 'M5 2h14M5 22h14M6 2v5l6 5-6 5v5m12-20v5l-6 5 6 5v5M8 20l4-4 4 4Z'],
    ['clock', 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM12 5v7l5 3'],
    ['compass', 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM16 6l-2 8-6 4 2-8Z'],
    ['anchor', 'M15 4a3 3 0 1 0-6 0 3 3 0 0 0 6 0ZM12 7v15M7 10h10M2 14q0 8 10 8t10-8M1 17l1-3 3 1m14 0 3-1 1 3'],
    ['rocket', 'M8 17C6 9 10 3 20 2c1 10-5 14-13 14Zm-1-8L2 10v7l5-1m9 1-1 5H8l1-5M5 19l-3 3M16 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z'],
    ['planet', 'M19 12a7 7 0 1 0-14 0 7 7 0 0 0 14 0ZM5 7C-8 17 0 25 19 13 32 3 20-1 5 7Z'],
    ['comet', 'M11 16a5 5 0 1 0-10 0 5 5 0 0 0 10 0ZM7 8 17 1M13 11l10-9M14 16l9-6'],
    ['mountain', 'M1 22 9 3l5 11 3-6 6 14ZM6 10l3 3 3-3'],
    ['wave', 'M1 19h22M1 15c8 4 5-13 15-12 6 0 8 8 2 10 1-6-5-4-4 0 1 5 5 4 9 2'],
    ['cloud', 'M5 19a5 5 0 0 1 0-10 7 7 0 0 1 14-1 6 6 0 0 1 0 11Z'],
    ['rainbow', 'M1 21V13a11 11 0 0 1 22 0v8h-4v-8a7 7 0 0 0-14 0v8Zm8 0v-8a3 3 0 0 1 6 0v8'],
    ['umbrella', 'M1 11a11 10 0 0 1 22 0q-3-3-6 0-5-3-10 0-3-3-6 0ZM12 2v17q0 5-5 2'],
    ['butterfly', 'M12 12C0-9-5 20 8 13-5 26 15 27 12 12Zm0 0C24-9 29 20 16 13c13 13-7 14-4-1Zm0-2-3-6m3 6 3-6'],
    ['fish', 'M1 12q9-15 16-4l6-5v18l-6-5Q10 27 1 12ZM7 10h1M12 7l-3-5m3 15-3 5'],
    ['paw', 'M5 22c-9-3 4-20 7-10 3-10 16 7 7 10ZM5 7a2 3 0 1 0-4 0 2 3 0 0 0 4 0Zm7-3a2 3 0 1 0-4 0 2 3 0 0 0 4 0Zm7 0a2 3 0 1 0-4 0 2 3 0 0 0 4 0Zm4 3a2 3 0 1 0-4 0 2 3 0 0 0 4 0Z'],
    ['feather', 'M3 23 17 5M5 18C-2 4 15-6 21 3c7 11-10 20-16 15Zm4-6h7m-4-5v7'],
    ['mushroom', 'M2 13a10 11 0 0 1 20 0ZM9 13v9h6v-9M7 8h1m8-2h1m-5 4h1'],
    ['tree', 'M12 1 5 9h4l-7 9h8v5h4v-5h8l-7-9h4Z'],
    ['apple', 'M12 7C-7-2 1 29 12 21c11 8 19-23 0-14Zm0 0V2m0 3q2-6 8-3-2 5-8 3Z'],
    ['cherry', 'M10 17a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm12 1a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM6 13l6-11 6 12M12 2q8-2 10 4-7 2-10-4Z'],
    ['cupcake', 'M4 13h16l-3 10H7ZM3 13c-4-5 1-8 4-7 0-7 10-7 10 0 4-1 8 3 4 7ZM9 16l1 5m5-5-1 5'],
    ['candy', 'M7 7h10v10H7ZM7 9 1 5v14l6-4m10-6 6-4v14l-6-4M9 7l6 10'],
    ['gift', 'M3 10h18v12H3ZM1 6h22v4H1Zm11 0v16M12 6C-4 7 6-6 12 6c6-12 16 1 0 0Z'],
    ['bow', 'M10 10C-6-5-3 26 10 14Zm4 0c16-15 13 16 0 4ZM10 10h4v4h-4Zm0 4-4 9m8-9 4 9'],
    ['sword', 'M3 21 17 7l4-5 1 6-5 4L3 21ZM5 13l6 6M1 19l4 4'],
    ['shield', 'M12 1 22 5v7q0 7-10 11C2 19 2 16 2 12V5ZM12 5v14M6 9h12'],
    ['dice', 'M3 2h18v20H3ZM7 7h1m8 0h1m-5 5h1m-6 5h1m8 0h1'],
    ['puzzle', 'M2 2h7c-4 9 10 9 6 0h7v7c-9-4-9 10 0 6v7h-7c4-9-10-9-6 0H2v-7c9 4 9-10 0-6Z'],
  ];
  function nextWildCardSymbol(previous, random = Math.random) {
    // Choose uniformly from the other 49 cards: every visible flip is new.
    const pick = Math.floor(random() * (wildCardSymbols.length - 1));
    return pick >= previous ? pick + 1 : pick;
  }
  function wildCardFace(index) {
    const [name, path] = wildCardSymbols[index];
    const colors = ['#b14d7d', '#527b9b', '#8a5fa8', '#45857c', '#ab7438'];
    return `<g class="chaos-wild-symbol" data-symbol-index="${index}" data-symbol="${name}" transform="translate(95 14) scale(.5)"><path d="${path}" fill="none" stroke="${colors[index%colors.length]}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('animationiteration', event => {
      if (event.animationName !== 'chaos-wild-card-turn' || !event.target.matches?.('.chaos-wild-card')) return;
      const card = event.target;
      // If a busy browser delivers an event late, skip this turn rather than
      // ever replacing a symbol on a visible face. No independent timer drift.
      if (Number(getComputedStyle(card).opacity) > .001) return;
      const face = card.querySelector('.chaos-wild-symbol');
      if (face) face.outerHTML = wildCardFace(nextWildCardSymbol(Number(face.dataset.symbolIndex)));
    });
  }

  function jackpotReels(ref) {
    const icons = [
      '<path d="M-4-5h8v2L-1 6h-3L1-2h-5Z" fill="#a6426b"/>',
      '<path d="m0-6 2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z" fill="#de9d25"/>',
      '<path d="M-3 1Q-2-6 4-5Q0-2 3 2" fill="none" stroke="#53896b" stroke-width="1.2"/><circle cx="-3" cy="3" r="2.8" fill="#d95875"/><circle cx="3" cy="4" r="2.8" fill="#b9456a"/>',
      '<path d="M0-6 5 0 0 6-5 0Z" fill="#719fd2"/><path d="M0-6V6L5 0Z" fill="#b1e5ed"/>',
      '<path d="M-5 4h10L3 1v-3q-3-6-6 0v3Z" fill="#d9a146"/><circle cy="5" r="1.5" fill="#926638"/><path d="M-1-3v5" stroke="#ffe6a0" stroke-width="1"/>',
    ];
    return [0,1,2].map(i => `<g transform="translate(${36+i*17} 8)"><defs><clipPath id="${ref('reel-'+i)}"><rect width="14" height="16" rx="1"/></clipPath></defs><g clip-path="url(#${ref('reel-'+i)})"><g data-jackpot-reel="${i}" transform="translate(0 ${-(i+1)*16})">` +
      Array.from({length:10},(_,n)=>`<g data-slot-symbol="${['seven','star','cherry','diamond','bell'][n%5]}" transform="translate(7 ${8+n*16})">${icons[n%5]}</g>`).join('') + '</g></g></g>').join('');
  }
  function chaosCubieArt(item, uid) {
    const ref = name => `chaos-${name}-${uid}`;
    const paint = name => `url(#${ref(name)})`;
    const monarch = item.id === 'chaos_monarch';
    const colors = ['#8ef2e3', '#ffd675', '#f49ed8', '#a3b5ff'];
    const gem = (x, y, color, size = 5) => `<g transform="translate(${x} ${y})"><path d="M0-${size} ${size*.65} 0 0 ${size}-${size*.65} 0Z" fill="${color}" stroke="#fff5d9" stroke-width=".7"/><path d="M0-${size}V${size}L${size*.65} 0Z" fill="#fff" opacity=".42"/></g>`;
    const star = (x, y, delay = 0) => `<g transform="translate(${x} ${y})"><path class="chaos-jewel-glint" style="animation-delay:${delay}s" d="M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z" fill="#fff9df"/></g>`;
    const particles = (kind = 'confetti') => Array.from({length: 8}, (_, i) => {
      const x = i%2 ? 105+(i%3)*4 : 5+(i%3)*4, y = 24+Math.floor(i/2)*24;
      return `<g transform="translate(${x} ${y})"><g class="chaos-${kind}" style="animation-delay:${-i*.48}s">${kind === 'rain' ? '<path d="M0 0l-2 8" stroke="#c3f3ff" stroke-width="1.6" stroke-linecap="round"/>' : `<rect x="-2" y="-3" width="4" height="6" rx="1" fill="${colors[i%4]}"/>`}</g></g>`;
    }).join('');
    const defs = `<defs><clipPath id="${ref('body')}">${item.body}</clipPath>
      <linearGradient id="${ref('shell')}" x2=".85" y2="1"><stop stop-color="${monarch ? '#f0c9ff' : '#f3fff9'}"/><stop offset=".32" stop-color="${monarch ? '#8154b2' : item.color}"/><stop offset="1" stop-color="${monarch ? '#302252' : sideColor(item.color)}"/></linearGradient>
      <linearGradient id="${ref('gold')}" x2=".75" y2="1"><stop stop-color="#fff8d1"/><stop offset=".22" stop-color="#ffe28b"/><stop offset=".48" stop-color="#bb7a38"/><stop offset=".68" stop-color="#fff0aa"/><stop offset="1" stop-color="#b77a3c"/></linearGradient>
      <linearGradient id="${ref('glass')}" x2="1" y2="1"><stop stop-color="#f7ffff" stop-opacity=".85"/><stop offset=".45" stop-color="#83dcf1" stop-opacity=".2"/><stop offset="1" stop-color="#e8b8ff" stop-opacity=".7"/></linearGradient>
      <linearGradient id="${ref('rainbow')}" x2="1" y2=".7"><stop stop-color="#82e8e1"/><stop offset=".3" stop-color="#a7a6ff"/><stop offset=".6" stop-color="#f3a2ce"/><stop offset="1" stop-color="#ffe79e"/></linearGradient>
      <linearGradient id="${ref('velvet')}" x2="1" y2=".6"><stop stop-color="#261f48"/><stop offset=".3" stop-color="#9862b9"/><stop offset=".55" stop-color="#452451"/><stop offset=".8" stop-color="#ae679d"/><stop offset="1" stop-color="#281c42"/></linearGradient>
      <radialGradient id="${ref('aura')}"><stop stop-color="#b89afa" stop-opacity=".05"/><stop offset=".72" stop-color="#9e70df" stop-opacity=".12"/><stop offset=".9" stop-color="#83e8da" stop-opacity=".25"/><stop offset="1" stop-color="#83e8da" stop-opacity="0"/></radialGradient></defs>`;
    const shell = `<g clip-path="${paint('body')}"><rect x="20" y="28" width="80" height="80" fill="${paint('shell')}"/>
      <path d="M20 28 35 40 28 70 20 108 42 96 60 108 80 96 100 108 92 70 100 28 85 40 60 28 35 40Z" fill="${monarch ? '#dcb8ff' : '#fff'}" opacity="${monarch ? '.26' : '.16'}"/>
      <path d="M25 49V40q0-7 8-7h47M95 86v11q0 6-7 6H47" fill="none" stroke="#f8f2ff" stroke-width="1.1" opacity=".7"/>
      <g class="chaos-material-sheen"><path d="M-45 15h13l70 100H20Z" fill="#fff" opacity=".18"/></g></g>`;
    let back = '', detail = item.detail;
    if (monarch) {
      back = `<circle class="chaos-monarch-aura" cx="60" cy="65" r="62" fill="${paint('aura')}"/>
        <g class="chaos-monarch-halo" fill="none" stroke="${paint('gold')}"><circle cx="60" cy="65" r="56" stroke-width="1.2"/><circle cx="60" cy="65" r="51" stroke-width=".65" stroke-dasharray="18 5 2 5"/>${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 60 65)" d="M60 7v7m-2-4h4" stroke-width="1.1"/>`).join('')}</g>
        <g class="chaos-monarch-cape"><path d="M30 37Q9 39 10 72L0 117q17-6 28 3l32-8 32 8q11-9 28-3L110 72q1-33-20-35Z" fill="${paint('velvet')}" stroke="${paint('gold')}" stroke-width="1.6"/>
        <path d="M28 47q-6 30-15 61m21-58-6 61m64-64q6 30 15 61M86 50l6 61" fill="none" stroke="#e3a5db" stroke-opacity=".36" stroke-width="2"/><path d="M2 116q17-7 27 2l31-8 31 8q10-9 27-2" fill="none" stroke="#ffe9af" stroke-width="2"/></g>
        <g class="chaos-monarch-scepter"><path d="M111 51v58" stroke="#523055" stroke-width="5"/><path d="M110 51v58" stroke="${paint('gold')}" stroke-width="3"/><path d="m103 41 8 15 8-15" fill="none" stroke="${paint('gold')}" stroke-width="2"/><circle class="chaos-monarch-aura" cx="111" cy="38" r="10" fill="#ba9bf3" opacity=".3"/>${gem(111,38,'#9df7e8',9)}</g>
        ${[[7,46],[112,76],[10,96],[105,14]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="chaos-orbit-jewel" style="animation-delay:${-i*.8}s">${gem(0,0,colors[i],5)}</g></g>`).join('')}`;
      detail = `<path d="M22 35 35 31 29 55 22 58m76-23-13-4 6 24 7 3M22 93l17-7 21 13 21-13 17 7v15H22Z" fill="${paint('gold')}" stroke="#fff0b4" stroke-width=".8"/>
        <path d="m28 98 11-5 21 13 21-13 11 5M25 39l6-2-4 12m68-10-6-2 4 12" fill="none" stroke="#825337" stroke-width="1"/>
        ${gem(60,98,'#8ff2d7',6)}${gem(29,36,'#b890f2',4)}${gem(91,36,'#b890f2',4)}
        <g class="chaos-monarch-crown"><path d="m23 28-5-29 20 17L46 4l14-17L74 4l8 12L102-1l-5 29Z" fill="${paint('gold')}" stroke="#fff2bf" stroke-width="1.4"/>
        <path d="m26 21-3-15 14 15 9-10 14-17 14 17 9 10L97 6l-3 15Z" fill="#5e336e"/><path d="M24 22h72v10H24Z" fill="${paint('gold')}" stroke="#f9de91"/>
        <path d="M29 26h62M32 29h56" stroke="#8f5e39" stroke-width=".8"/>
        ${gem(60,9,'#8ff5dc',11)}${gem(37,23,'#eb9eda',4)}${gem(83,23,'#9bb9ff',4)}
        <path d="M60-2V20M53 9h14" stroke="#eaffef" stroke-width=".6" opacity=".6"/>
        ${[18,46,60,74,102].map((x,i)=>`<circle cx="${x}" cy="${[-1,4,-13,4,-1][i]}" r="2.3" fill="#fff2b0"/>`).join('')}
        ${star(60,0,-.6)}${star(25,24,-2.1)}${star(94,24,-1.2)}</g>
        ${star(29,93,-1)}${star(94,43,-2.5)}`;
      return {back: defs+back, detail: shell+detail, faceColor:'#fff1d0', sideColor:'#4a285e', shadowColor:'#201a37', sideOffset:9, shadowOffset:18,
        eyeHighlights:'<rect x="38" y="51" width="4" height="7" rx="1" fill="#fff"/><rect x="96" y="51" width="4" height="7" rx="1" fill="#fff"/>'};
    }
    switch (item.id) {
      case 'chaos_rookie':
        detail = `<path d="M21 35h78v12H21Z" fill="#285d79"/><path d="M24 38h72" stroke="#a3ffff" stroke-width="1.4"/><path d="m52 31 8-17 8 17Z" fill="${paint('gold')}"/>${gem(60,25,'#fff5bd',4)}<path class="chaos-signal" d="m14 48-4-4m96 4 4-4M12 56H7m101 0h5" stroke="#bcfff0" stroke-width="2"/>`;
        break;
      case 'chaos_confetti':
        back = particles();
        detail = `<g class="chaos-hat-tilt"><path d="M36 30 60-1 84 30Z" fill="${paint('rainbow')}" stroke="#fff2ce"/><path d="m44 20 26 1m-19-11 12 1" stroke="#7759a7" stroke-width="4"/><circle cx="60" cy="0" r="4" fill="#fff1a2"/><path d="M35 30q25 8 50 0" fill="none" stroke="#ffeab0" stroke-width="4"/></g><path d="m27 98 8-3 8 6 8-6 8 6 8-6 8 6 8-6 9 3" fill="none" stroke="${paint('rainbow')}" stroke-width="5"/>`;
        break;
      case 'chaos_wild':
        detail = `<g clip-path="${paint('body')}">${colors.map((c,i)=>`<path d="M${20+i*20} 28h20v16l-10 7-10-7ZM${20+i*20} 95l10-7 10 7v13h-20Z" fill="${c}"/>`).join('')}<path d="M20 43h80M20 96h80" stroke="#f9ffe2" stroke-width="1"/></g><g class="chaos-wild-card"><rect x="93" y="9" width="16" height="23" rx="3" fill="#fff7d9" stroke="#ad6fa6"/>${wildCardFace(Math.floor(Math.random()*wildCardSymbols.length))}</g>`;
        break;
      case 'chaos_conductor':
        detail = `<g class="chaos-hat-tilt"><path d="M29 29 26 0q34-9 68 0l-3 29Z" fill="${paint('velvet')}" stroke="${paint('gold')}" stroke-width="1.5"/><path d="M28 18h64v9H28Z" fill="${paint('rainbow')}"/><ellipse cx="60" cy="30" rx="46" ry="5" fill="${paint('gold')}"/>${gem(60,22,'#f3aadf',5)}</g><path d="m38 90 22 8 22-8v17l-22-8-22 8Z" fill="${paint('rainbow')}" stroke="#fff0bf"/>${gem(60,98,'#ffe8a5',4)}`;
        back = `<g class="chaos-baton"><path d="m105 65 9-33" stroke="#e9e7ff" stroke-width="2.5"/><circle cx="114" cy="32" r="3" fill="#ffec9b"/>${star(114,29,-.4)}</g>`;
        break;
      case 'chaos_stormcoat':
        back = particles('rain');
        detail = `<path d="M20 46Q16 1 60 1t40 45L84 34H36Z" fill="${paint('gold')}" stroke="#ffeebc" stroke-width="2"/><path d="M29 31Q30 9 60 9t31 22M39 28q21-6 42 0" fill="none" stroke="#fff4c4" stroke-width="2"/><path d="M22 91 43 85l17 13 17-13 21 6v17H22Z" fill="#bd7d3d" stroke="#ffe3a2"/><path d="M60 97v11" stroke="#ffe6b0" stroke-width="2"/><circle cx="60" cy="101" r="2.5" fill="#fff2be"/>`;
        break;
      case 'chaos_orbit':
        back = `<g class="chaos-orbit-halo" fill="none" stroke="${paint('rainbow')}" stroke-width="1.5"><circle cx="60" cy="68" r="54" stroke-dasharray="45 6 4 6"/><circle cx="60" cy="68" r="49" opacity=".4"/></g>`;
        detail = `<g class="chaos-orbit-crown"><ellipse cx="60" cy="17" rx="43" ry="12" fill="none" stroke="${paint('gold')}" stroke-width="2"/>${gem(20,15,'#a2eee7',5)}${gem(99,20,'#ef9bd1',6)}${gem(60,5,'#ffe2a1',4)}</g><path d="m23 97 18-7 19 12 19-12 18 7" fill="none" stroke="${paint('rainbow')}" stroke-width="5"/>`;
        break;
      case 'chaos_glass':
        back = [-1,1].map(side=>`<g transform="translate(${side<0?120:0} 0) scale(${side} 1)"><g class="chaos-glass-wing"><path d="M24 83Q-8 68 3 22L22 42 30 62Z" fill="${paint('glass')}" stroke="#e8ffff"/><path d="M4 27 22 70 5 55m1-19 18 17" fill="none" stroke="#e5fdff" stroke-opacity=".65"/></g></g>`).join('');
        detail = `<g clip-path="${paint('body')}"><path d="M20 28 49 28 20 73M100 64 69 108h31Z" fill="#f4ffff" opacity=".28"/></g><rect x="23" y="31" width="74" height="74" rx="12" fill="none" stroke="#eeffff" stroke-width="1.5"/>${gem(88,21,'#c5f5ff',8)}${star(26,37,-.8)}${star(91,96,-2)}`;
        break;
      case 'chaos_pristine':
        back = `<g class="chaos-prism-rays" fill="none" stroke="${paint('rainbow')}" stroke-width="2"><path d="M12 36 3 28m105 8 9-8M9 71H1m110 0h8M12 103l-8 9m104-9 8 9"/></g>`;
        detail = `<g clip-path="${paint('body')}"><path d="M20 28 40 42 20 78 42 96 60 108 82 96 100 78 80 42 100 28 60 38Z" fill="${paint('rainbow')}" opacity=".5"/><path d="m20 28 20 14 20-4 20 4 20-14M20 108l22-12 18 12 22-12 18 12" fill="none" stroke="#fff" stroke-width="1.2"/></g><g class="chaos-orbit-jewel">${gem(60,12,'#a6f9ee',15)}</g><path d="M24 99h72" stroke="${paint('rainbow')}" stroke-width="4"/>${star(30,39,-.5)}${star(91,94,-1.6)}`;
        break;
      case 'chaos_weaver':
        detail = `<path d="M21 34h78v10H21Z" fill="#455a80"/><path d="M25 37h70" stroke="#b5dafa" stroke-width="1" stroke-dasharray="3 3"/><path class="chaos-thread" d="M26 100q8-12 16 0t16 0 16 0 16 0" fill="none" stroke="#fff0ba" stroke-width="2.5" stroke-dasharray="5 2"/><g class="chaos-needle"><path d="m91 29 15-23" stroke="#647b98" stroke-width="3.5"/><path d="m90 29 15-23" stroke="#eaffff" stroke-width="1.7"/><path d="M104 8q14-6 9 11t-9 6" fill="none" stroke="#ffe7a7" stroke-width="1"/></g>`;
        break;
      case 'chaos_stardancer':
        back = `<g class="chaos-orbit-halo" fill="none" stroke="${paint('rainbow')}" stroke-dasharray="1 8" stroke-width="2"><ellipse cx="60" cy="80" rx="55" ry="34"/></g>${star(8,60,-1)}${star(108,40,-2)}`;
        detail = `<g class="chaos-dancer-star" style="transform-origin:60px 16px"><path d="m60-3 6 12 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z" fill="${paint('gold')}" stroke="#fff3b9"/>${gem(60,16,'#c8b5ff',5)}</g><path d="M23 96h29v12H23Zm45 0h29v12H68Z" fill="${paint('velvet')}"/><path d="M25 99h24m22 0h24" stroke="${paint('gold')}" stroke-width="2"/>`;
        break;
      case 'chaos_medic':
        detail = `<path d="M27 29V10q33-9 66 0v19Z" fill="#f2fff6" stroke="#7fcab6"/><path d="M29 26h62" stroke="#b5e9d5" stroke-width="3"/><g class="chaos-healing-pulse"><path d="M56 11h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill="#428de0"/></g><path d="M23 94h74v14H23Z" fill="#439f97"/><path d="M28 99h19m26 0h19" stroke="#c6fff0" stroke-width="1.5"/><circle cx="60" cy="100" r="4" fill="#e8fff3"/>`;
        back = `<g class="chaos-healing-mote" fill="none" stroke="#b5ffdc" stroke-width="2"><path d="M8 48h10m-5-5v10M105 88h10m-5-5v10"/></g>`;
        break;
      case 'chaos_patchwork':
        detail = `<g clip-path="${paint('body')}"><path d="M20 28h29v17H20Z" fill="#a7e6d2"/><path d="M73 91h27v17H73Z" fill="#c7b5ef"/><path d="M20 28h29v17H20M73 108V91h27" fill="none" stroke="#5d6d81" stroke-width="1.7" stroke-dasharray="2 2"/><path class="chaos-thread" d="M25 101q17-10 33 0" fill="none" stroke="#fff0c0" stroke-width="2" stroke-dasharray="4 2"/></g><g class="chaos-healing-pulse"><path d="M60 28C44 16 52 7 60 15c8-8 16 1 0 13Z" fill="#ec9aab" stroke="#ffe2c4"/></g>${star(35,36,-1)}${star(85,97,-2)}`;
        break;
      case 'chaos_jackpot':
        back = [12,108].map((x,i)=>`<g transform="translate(${x} ${40+i*42})"><g class="chaos-card-flip"><circle r="8" fill="${paint('gold')}" stroke="#fff2af"/><circle r="5" fill="none" stroke="#aa713d"/><path d="M0-3v6m-2-4h4" stroke="#fff2af"/></g></g>`).join('');
        detail = `<path d="M24 28V7q36-10 72 0v21Z" fill="${paint('velvet')}" stroke="${paint('gold')}" stroke-width="2"/><rect x="36" y="7" width="48" height="18" rx="4" fill="#fff5d6" stroke="#d59f54"/><path d="M51 8v16m17-16v16" stroke="#d5aa6e"/>${jackpotReels(ref)}<path d="M24 95h72v13H24Z" fill="${paint('gold')}"/><path d="M28 101h64" stroke="#fff6cd" stroke-width="1"/>${star(27,12,-1)}${star(91,98,-2)}`;
        break;
    }
    return {back:defs+back, detail:shell+detail, sideColor:sideColor(item.color), shadowColor:'#27313e', sideOffset:10, shadowOffset:20};
  }

  function geomayhemCubieArt(item, uid) {
    const rank = ['bronze','silver','gold','crystal','diamond','rainbow','empyrorite'].indexOf(item.tier);
    const id = name => `geo-${name}-${uid}`, paint = name => `url(#${id(name)})`;
    const star = (x,y,r) => `<path d="M${x} ${y-r} ${x+r*.3} ${y-r*.3} ${x+r} ${y} ${x+r*.3} ${y+r*.3} ${x} ${y+r} ${x-r*.3} ${y+r*.3} ${x-r} ${y} ${x-r*.3} ${y-r*.3}Z" fill="${paint('gem')}" stroke="#f5ffff" stroke-width=".7"/>`;
    const gem = (x,y,r=6) => `<path d="m${x} ${y-r} ${r*.7} ${r} ${-r*.7} ${r} ${-r*.7} ${-r}Z" fill="${paint('gem')}" stroke="#ecfcff" stroke-width=".8"/><path d="M${x} ${y-r}v${r*2}l${r*.7} ${-r}Z" fill="#fff" opacity=".3"/>`;
    const metal = rank >= 2 ? paint('metal') : '#e7e2c6';
    const defs = `<defs><clipPath id="${id('body')}">${item.body}</clipPath><linearGradient id="${id('shell')}" x2=".8" y2="1"><stop stop-color="#edf7fa"/><stop offset=".3" stop-color="${item.color}"/><stop offset=".7" stop-color="${item.color}"/><stop offset="1" stop-color="${sideColor(item.color)}"/></linearGradient><linearGradient id="${id('metal')}" x2=".7" y2="1"><stop stop-color="#fff5cc"/><stop offset=".25" stop-color="#e7cc8e"/><stop offset=".5" stop-color="#827052"/><stop offset=".7" stop-color="#fff0b6"/><stop offset="1" stop-color="#b49460"/></linearGradient><linearGradient id="${id('gem')}" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".3" stop-color="#a7f7e4"/><stop offset=".6" stop-color="#99bcf6"/><stop offset="1" stop-color="#ae77cf"/></linearGradient><radialGradient id="${id('aura')}"><stop stop-color="${item.color}" stop-opacity=".4"/><stop offset="1" stop-color="${item.color}" stop-opacity="0"/></radialGradient><linearGradient id="${id('rainbow')}" x2="1" y2="1">${['#ff8dbc','#ffe68d','#92f0be','#85d9ff','#c0a1ff'].map((c,i)=>`<stop offset="${i/4}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="${id('shine')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
    let back = '', detail = '';
    switch(item.id) {
      case 'geo_scout':
        back = '<rect x="11" y="48" width="20" height="49" rx="6" fill="#697e60"/><path d="M14 61h11v18H14Z" fill="#c8bb89"/>';
        detail = '<path d="M22 92h76v16H22Z" fill="#6a805d"/><path d="M29 91V39m62 52V39" stroke="#d7c6a1" stroke-width="5"/><path d="M25 35q35-19 70 0v8H25Z" fill="#6b825d"/><path d="M27 43h66" stroke="#e1d4ad" stroke-width="3"/><rect x="42" y="98" width="12" height="7" rx="1" fill="#e6d4a1"/>';
        break;
      case 'geo_polygon':
        detail = '<path d="M22 32h76v10H22Z" fill="#795d69"/><path d="M23 95h74v13H23Z" fill="#887488"/><path d="M28 97h18v8H28Z" fill="#d9cfb6"/><path d="m81 95 8 5-8 5-8-5Z" fill="#e3c78e"/><path d="M28 35h17" stroke="#eadbc0" stroke-width="2"/>';
        break;
      case 'geo_waveguard':
        back = '<path d="M10 62 27 57l17 5v19q-3 15-17 23Q13 96 10 81Z" fill="#786954" stroke="#d9c19a" stroke-width="2"/><path d="M17 73q5-7 10 0t10 0M17 82q5-7 10 0t10 0" fill="none" stroke="#add9dd" stroke-width="2"/>';
        detail = '<path d="M25 35q0-22 35-22t35 22v8H25Z" fill="#698b91"/><path d="M31 33h58M60 16v17" stroke="#d6c6a7" stroke-width="3"/><path d="M24 94h72v14H24Z" fill="#587a81"/><path d="M30 98h60" stroke="#d6c6a7" stroke-width="3"/><rect x="54" y="95" width="12" height="10" rx="2" fill="#b18b59"/>';
        break;
      case 'geo_collector':
        back = '<path d="M89 70h22v32H89Z" fill="#826246" stroke="#c59e70" stroke-width="2"/><path d="m94 72-3-14 13 4-2 10" fill="#abc8ba"/><path d="m102 73 4-18 9 10-5 10" fill="#c3b1d8"/>';
        detail = '<path d="M23 33q37-15 74 0v9H23Z" fill="#8e6b48"/><path d="M18 41h84" stroke="#d2ac76" stroke-width="5" stroke-linecap="round"/><path d="M26 90h68v18H26Z" fill="#9b7851"/><path d="M32 92h19v12H32Zm37 0h19v12H69Z" fill="#d4b27e" stroke="#775d43"/><path d="m36 98 5-4 5 4-5 4Z" fill="#a8c4ad"/><path d="m74 101 4-7 5 7Z" fill="#b4a0c8"/>';
        break;
      case 'geo_circuit':
        detail = '<path d="M24 42V34h18m54 8v-8H78M26 89v10h15m53-10v10H79" fill="none" stroke="#d8faff" stroke-width="2"/><path d="M23 96h74v12H23Z" fill="#3c627a"/><g class="geo-signal" fill="#b0ffe5"><circle cx="29" cy="36" r="2"/><circle cx="91" cy="36" r="2"/><path d="M43 101h34v2H43Z"/></g>';
        back = '<path d="M17 49h6v34h-6m86-34h-6v34h6" fill="#4d7692"/>';
        break;
      case 'geo_spark':
        back = '<path d="M24 35 14 25V11M96 35l10-10V11" fill="none" stroke="#615d8e" stroke-width="3"/><g class="geo-signal" fill="#e6edff"><circle cx="14" cy="10" r="4"/><circle cx="106" cy="10" r="4"/></g>';
        detail = '<path d="M23 92 40 97 60 91 80 97 97 92v16H23Z" fill="#66688c"/><path d="m55 95 8-3-4 6h5l-10 8 3-6h-4Z" fill="#f5e9a7"/><path d="M30 34h60" stroke="#e8e1ff" stroke-width="2"/>';
        break;
      case 'geo_arsenal':
        back = [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':''}"><g class="geo-hover"><path d="M14 35h13v57H14Z" fill="#3a526d" stroke="${metal}" stroke-width="1.3"/><path d="M16 21h9v28h-9Z" fill="#7d9cb2"/><path d="M-2 68h14v31H-2Z" fill="#4c6580" stroke="${metal}"/><path d="M1 57h8v19H1Z" fill="#bdd6e5"/><path d="M17 26h7M1 61h8" stroke="#c6fff0" stroke-width="2"/></g></g>`).join('');
        detail = `<path d="M21 92h78v16H21Z" fill="#344b62"/><path d="M28 96h64v8H28Z" fill="${metal}"/><path d="M33 97v6m12-6v6m30-6v6m12-6v6" stroke="#657386"/>${gem(60,100,5)}`;
        break;
      case 'geo_victor':
        back = [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':''}"><path d="M22 99Q-7 62 23 30" fill="none" stroke="${metal}" stroke-width="2"/>${[40,55,70,85].map((y,i)=>`<ellipse cx="${12+i%2*3}" cy="${y}" rx="4" ry="8" transform="rotate(-30 12 ${y})" fill="${metal}"/>`).join('')}</g>`).join('');
        detail = `<path d="m30 30-3-14 17 8 16-17 16 17 17-8-3 14-14 7H44Z" fill="${metal}" stroke="#fff2c3"/><path d="M24 95h72v13H24Z" fill="#886487"/><path d="m60 94 6 7-6 7-6-7Z" fill="${metal}"/>`;
        break;
      case 'geo_relic':
        back = [[11,48],[109,48],[60,10]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="geo-hover" style="animation-delay:${-i}s"><path d="M-8-8H8V8H-8Z" fill="#574269" stroke="${metal}"/>${gem(0,0,6)}</g></g>`).join('');
        detail = `<path d="M22 91 40 99 60 94 80 99 98 91v17H22Z" fill="#57426c"/><path d="m26 97 14 7 20-6 20 6 14-7" fill="none" stroke="${metal}" stroke-width="2"/><path d="M25 34h70" stroke="${metal}" stroke-width="2"/>${star(60,101,5)}`;
        break;
      case 'geo_nova':
        back = [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':''}"><path d="M10 44h17v49H10Z" fill="#3f6178" stroke="${metal}"/><path class="geo-plume" d="M12 94h13l-3 21-4-7-4 9Z" fill="#abf9ec"/><path d="M14 52h9v28h-9Z" fill="${paint('gem')}"/></g>`).join('');
        detail = `<path d="M23 32h74v14H23Z" fill="#355e77" stroke="#c6f9ff"/><path d="M29 35h62v7H29Z" fill="${paint('gem')}"/><path d="M23 94h74v14H23Z" fill="#3d6175"/>${[36,48,60,72,84].map(x=>star(x,101,3)).join('')}`;
        break;
      case 'geo_rift':
        back = `<g class="geo-orbit"><path d="M60 0 116 34v68l-56 34-56-34V34Z" fill="none" stroke="${paint('gem')}" stroke-width="5"/><path d="M60 7 110 38v60l-50 31-50-31V38Z" fill="none" stroke="#dfd8ff" stroke-width="1" stroke-dasharray="3 9"/></g><path d="M22 42 6 116l24-7 30 15 30-15 24 7-16-74Z" fill="#353551" stroke="${metal}"/>`;
        detail = `<path d="M22 32 42 22l18 10 18-10 20 10-7 10H29Z" fill="#464363" stroke="${metal}"/>${gem(60,29,7)}<path d="M23 93 60 102 97 93v15H23Z" fill="#454360" stroke="${metal}"/>`;
        break;
      case 'geo_hunter':
        back = [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':''}"><g class="geo-wing"><path d="M26 48 1 16l5 33-16-8 11 34-10 4 32 24Z" fill="${paint('gem')}" stroke="#e5ffff"/><path d="m3 29 17 48M0 57l17 25" stroke="#698baa" stroke-width="1.3"/></g></g>`).join('');
        detail = `<path d="M23 36 39 29l21 10 21-10 16 7-6 8H29Z" fill="#345467" stroke="${metal}"/><path d="M22 93 40 103 60 95 80 103 98 93v15H22Z" fill="#365467" stroke="${metal}"/>${gem(60,101,6)}`;
        break;
      case 'geo_voyager':
        back = `<g class="geo-orbit"><ellipse cx="60" cy="68" rx="68" ry="49" fill="none" stroke="${paint('rainbow')}" stroke-width="2.3"/>${star(-8,68,6)}${star(128,68,6)}</g><g transform="rotate(60 60 68)"><g class="geo-orbit-reverse"><ellipse cx="60" cy="68" rx="67" ry="48" fill="none" stroke="#bfe9ff" stroke-width="1"/>${gem(60,20,5)}</g></g>`;
        detail = `<path d="M23 34 36 23h48l13 11-10 9H33Z" fill="#4d4b81" stroke="${paint('rainbow')}" stroke-width="2"/>${star(60,31,7)}<path d="M22 92 60 103 98 92v16H22Z" fill="#414576"/><path d="m25 97 35 10 35-10" fill="none" stroke="${paint('rainbow')}" stroke-width="3"/>`;
        break;
      case 'geo_conductor':
        back = `<g class="geo-orbit">${[0,1,2].map(i=>`<g transform="rotate(${i*120} 60 68)"><path d="M60 8v18" stroke="${paint('rainbow')}" stroke-width="2"/><path d="m60-3 9 11-9 11-9-11Z" fill="#4e4879" stroke="${metal}"/>${star(60,8,6)}</g>`).join('')}<circle cx="60" cy="68" r="61" fill="none" stroke="${paint('rainbow')}" stroke-width="1.5" stroke-dasharray="10 5"/></g><path d="M23 35 8 111l21-6 31 13 31-13 21 6-15-76Z" fill="#493e71" stroke="${paint('rainbow')}"/>`;
        detail = `<path d="M29 30 35 10l25 10 25-10 6 20Z" fill="#514373" stroke="${metal}"/><path d="M24 95h72v13H24Z" fill="#493c6a"/>${[45,60,75].map(x=>star(x,101,5)).join('')}`;
        break;
      case 'geo_sovereign':
        back = `<g class="geo-orbit">${Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 60 68)"><path d="m60-10 5 19-5 8-5-8Z" fill="${metal}" stroke="#fff0b9"/>${gem(60,10,4)}</g>`).join('')}<circle cx="60" cy="68" r="59" fill="none" stroke="${metal}" stroke-width="2"/></g><g class="geo-wing"><path d="M23 37Q1 62-3 121l26-10 15 10 22-9 22 9 15-10 26 10q-4-59-26-84Z" fill="#34314d" stroke="${metal}" stroke-width="2"/><path d="M17 56 7 108l15-6m81-46 10 52-15-6" fill="none" stroke="#a9c8dc" stroke-width="1"/></g>`;
        detail = `<g class="geo-hover"><path d="m26 31-4-25 20 15 8-28 10 21L70-7l8 28L98 6l-4 25-18 8H44Z" fill="${metal}" stroke="#fff6d5" stroke-width="1.3"/><path d="m32 28-2-10 14 10 8-19 8 17 8-17 8 19 14-10-2 10-14 6H46Z" fill="#635074"/>${star(60,24,10)}</g><path d="M21 91 40 101 60 94 80 101 99 91v17H21Z" fill="#48415c" stroke="${metal}" stroke-width="2"/><path d="m26 98 14 8 20-7 20 7 14-8" fill="none" stroke="#f6e5bc"/>${gem(60,101,6)}`;
        break;
      case 'geo_seraph':
        back = `<g class="geo-orbit-reverse"><circle cx="60" cy="68" r="64" fill="none" stroke="${paint('gem')}" stroke-width="2"/><circle cx="60" cy="68" r="69" fill="none" stroke="#d7f6ff" stroke-dasharray="2 8"/>${[0,1,2,3].map(i=>`<g transform="rotate(${i*90} 60 68)">${star(60,-1,7)}</g>`).join('')}</g>` + [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':''}"><g class="geo-wing"><path d="M28 45Q6 26-10-4l5 47-13-11 10 43-14-7 15 35 18-7 16 15 6-27Z" fill="${paint('gem')}" stroke="#f0ffff" stroke-width="1.3"/>${[0,1,2,3].map(i=>`<path d="M${-5-i*2} ${20+i*20}Q${3+i*3} ${55+i*7} 24 ${70+i*8}" fill="none" stroke="#fff" stroke-width="1.1" opacity=".8"/>`).join('')}</g></g>`).join('');
        detail = `<g class="geo-hover"><ellipse cx="60" cy="12" rx="29" ry="8" fill="none" stroke="${metal}" stroke-width="3"/><ellipse cx="60" cy="12" rx="25" ry="5" fill="none" stroke="#e9ffff" stroke-width=".8"/>${star(60,26,11)}</g><path d="M21 93 40 103 60 95 80 103 99 93v15H21Z" fill="#58778b" stroke="#e5ffff" stroke-width="1.5"/>${gem(60,102,6)}<path d="M25 42v44m70-44v44" stroke="${metal}" stroke-width="2"/>`;
        break;
    }
    if (rank >= 3) back = `<ellipse class="geo-aura" cx="60" cy="68" rx="${62+rank*2}" ry="${66+rank*2}" fill="${paint('aura')}"/>` + back;
    const sparkles = rank >= 3 ? Array.from({length:rank},(_,i)=>`<g transform="translate(${i%2?108:12} ${27+i*15})"><g class="geo-sparkle" style="animation-delay:${-i*.6}s">${star(0,0,rank>=5?3:2)}</g></g>`).join('') : '';
    const polish = rank >= 4 ? `<g clip-path="${paint('body')}"><g transform="rotate(-25 60 68)"><rect class="geo-shine" x="-35" y="10" width="22" height="120" fill="${paint('shine')}"/></g></g>` : '';
    const shell = rank ? `<g fill="${paint('shell')}">${item.body}</g>` : '';
    return {back:defs+back, detail:`<g data-geomayhem-tier="${item.tier}">${shell}<path d="M26 47v-8q0-5 6-5h43" fill="none" stroke="#fff" stroke-width="${rank>=3?1.5:1}" opacity=".6"/>${polish}${detail}${sparkles}</g>`, sideOffset:rank>=3?9:11, shadowOffset:rank>=3?15:20, sideColor:sideColor(item.color),shadowColor:'#27323e'};
  }
  // Each reward has its own construction; shared materials keep the tier language consistent.
  function sideRewardDesign(mode,rank) {
    const path=(d,fill='none',stroke='@gold@',width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const circle=(x,y,r,fill='@gold@',stroke='#fff0cc')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
    const motion=(kind,art,origin='60px 68px')=>`<g class="reward-${kind}" style="transform-origin:${origin}">${art}</g>`;
    const gem=(x,y,r=9,color='@gem@')=>path(`m${x} ${y-r} ${r*.8} ${r} ${-r*.8} ${r} ${-r*.8} ${-r}Z`,color,'#edffff',1)+path(`M${x} ${y-r}v${r*2}m${-r*.8} ${-r}h${r*1.6}`,'none','#ffffff88',.8);
    const coin=(x,y,r=9)=>circle(x,y,r)+circle(x,y,r*.72,'none','#936134')+path(`M${x} ${y-r*.42}v${r*.84}m${-r*.3} ${-r*.55}h${r*.6}m${-r*.6} ${r*.3}h${r*.6}`,'none','#fff4c6',1.4);
    const star=(x,y,r=7)=>path(`m${x} ${y-r} ${r*.25} ${r*.75} ${r*.75} ${r*.25} ${-r*.75} ${r*.25} ${-r*.25} ${r*.75} ${-r*.25} ${-r*.75} ${-r*.75} ${-r*.25} ${r*.75} ${-r*.25}Z`,'@rainbow@','#fff',.7);
    const orbit=(rx,ry,tilt=0)=>`<g transform="rotate(${tilt} 60 68)">${motion('orbit',`<ellipse cx="60" cy="68" rx="${rx}" ry="${ry}" fill="none" stroke="@rainbow@" stroke-width="1.3" stroke-dasharray="42 4 3 4"/>${gem(60-rx,68,4)}`)}</g>`;
    const wings=(color='@gem@')=>[false,true].map(right=>`<g transform="${right?'translate(120 0) scale(-1 1)':''}">${motion('wing',path('M26 78Q-2 66-8 22L7 35 3 8 24 29 27 11 44 45 34 91Z',color,'#edffff',1.3)+path('M3 33 28 69M10 24l22 32M9 49l21 28','none','#ffffffaa',1),'30px 65px')}</g>`).join('');
    const palettes={coindrop:['#d1aa76','#cb8762','#e0bf73','#9d5377','#77aaa5','#555295','#66d4ad'],nanolab:['#a8cbbc','#7bafcf','#a58ac7','#89ced4','#8d9dc9','#9b77bf','#6894b4'],treasure:['#a9be7c','#ad805c','#d4b66c','#7dc5bf','#547ca4','#796ba8','#9de6d4'],tearesseract:['#9acbd3','#8ba8bf','#c2a673','#639caa','#9b91c9','#625ca6','#c1e8e7']};
    let body='<rect x="20" y="28" width="80" height="80" rx="14"/>',back='',detail='',faceColor=rank>=4?'#f2fcff':'#192b34';
    if(rank===6&&mode!=='nanolab')faceColor='#173942';
    if(mode==='coindrop')switch(rank){
      case 0: // Canvas pocket with a stitched flap and a single brass token.
        body=path('M25 34q35-10 70 0l5 58q0 16-16 16H36q-16 0-16-16Z','inherit','none',0);
        back=path('M16 48H6v43l18 9','@leather@','#b08c61');
        detail=path('M27 33q33-25 66 0v10H27Z','#846e46','#dfc8a1')+path('M26 93h68v15H26Z','#8f744e')+path('M31 97h58','none','#f1dcc0',1)+coin(60,29,8)+path('M30 44v42m60-42v42','none','#dfc8a1',2);break;
      case 1: // Copper collection pail, handle, and tumbling coins.
        body=path('M20 30h80L94 102q-34 13-68 0Z','inherit','none',0);
        back=path('M25 44Q-1 5 33 9M95 44q26-39-8-35','none','#c9976c',5)+motion('bob',coin(101,24,8),'101px 24px');
        detail=path('M18 30h84v10H18ZM25 96h70v8H25Z','@copper@','#f6d6b9')+path('M28 44l5 45m59-45-5 45','none','#f0c8a6',2)+motion('tilt',coin(52,18,12)+coin(76,25,8),'60px 25px');break;
      case 2: // Banker in a tailored coat with a working pocket watch.
        body=path('M28 28h64l8 16-5 64H25l-5-64Z','inherit','none',0);
        back=path('M21 43 8 55v43l17 7M99 43l13 12v43l-17 7','#584454');
        detail=path('M29 28V-1h62v29M19 29h82','@velvet@','@gold@',3)+path('M31 12h58','none','@gold@',7)+path('M23 37 38 48l-9 44m68-55L82 48l9 44M32 96l28 12 28-12','none','@gold@',2)+motion('pendulum',path('M98 71q15 15 3 26')+coin(103,99,8),'98px 71px');break;
      case 3: // Hinged ruby treasure chest with faceted latches.
        body=path('M20 40q0-16 20-16h40q20 0 20 16v61l-10 9H30l-10-9Z','inherit','none',0);
        back=motion('lid',path('M22 30V5q38-20 76 0v25Z','@velvet@','@gold@',2)+path('M35 4v23m50-23v23','none','@gold@',4),'60px 30px')+motion('bob',gem(14,56,10,'#f292bc')+gem(107,48,7,'#ffbdcf'));
        detail=path('M28 30v73m64-73v73','none','@gold@',7)+path('M22 94h76v14H22Z','@leather@')+gem(60,33,8,'#ff9bc3')+gem(60,101,6,'#e673ac');break;
      case 4: // An art-deco vault with an exposed spinning dial above the face.
        body=path('M31 22h58l16 17v57l-16 18H31L15 96V39Z','inherit','none',0);
        back=path('M14 39H4v55h10m92-55h10v55h-10','@steel@','#cbfff2',3);
        detail=path('M27 44V34h66v62l-9 10H36l-9-10','none','@gold@',3)+motion('spin',circle(60,25,17,'@steel@')+path('M60 10v30M45 25h30m-26-11 22 22m0-22L49 36','none','@gold@',2)+circle(60,25,5),'60px 25px')+path('M30 96h60','none','#d5fff4',2)+gem(17,68,6)+gem(103,68,6);break;
      case 5: // Coin constellation: crescent faceplate and elliptical coin belts.
        body=path('M29 29 60 20 91 29 103 61 93 100 60 113 27 100 17 61Z','inherit','none',0);
        back=orbit(59,41,-22)+motion('reverse',coin(10,68,9)+coin(104,28,7)+star(98,112,8));
        detail=path('M24 40q10-20 36-17-22 8-25 27M95 91q-13 21-40 17 24-8 27-22','@gold@','none',0)+motion('twinkle',star(37,96,4)+star(87,37,5))+path('M43 101 60 110 79 101','none','@rainbow@',3);break;
      case 6: // A miniature mint temple, coin waterfall, and clockwork wings.
        body=path('M35 26h50l15 19-7 55-33 16-33-16-7-55Z','inherit','none',0);
        back=wings('@gold@')+orbit(64,55)+path('M11 23v87M109 23v87','none','@gold@',7)+path('M3 113h114v8H3ZM3 21 60-10 117 21Z','@steel@','@gold@',2);
        detail=motion('mint',coin(60,3,9)+coin(60,22,6),'60px 14px')+path('M25 39 39 33m42 0 14 6M27 96l33 16 33-16','none','@gold@',4)+gem(60,104,9)+motion('twinkle',star(8,42)+star(112,88)+star(60,-6,5));break;
    }
    if(mode==='nanolab')switch(rank){
      case 0: // Laboratory apron, flask, and one raised safety lens.
        back=path('M91 59h16v41H91Z','#5c9289','#cbeee2')+path('M101 36h10m-8 0v10l-7 12h20l-7-12V36','#9be8dd','#eafff6',1.5);
        detail=path('M29 31v17m62-17v17M24 91l13 4v13h46V95l13-4','#eef6e6','#d3ded3',2)+circle(60,29,13,'#9cddd9','#f6fff8')+path('M55 22l9 10','none','#ffffff',2)+path('M49 99h22v9H49Z','#709e95','none',0);break;
      case 1: // Quick-thinker helmet with a blinking antenna and lightning fins.
        body=path('M34 23h52q16 0 16 18v48l-13 18H31L18 89V41q0-18 16-18Z','inherit','none',0);
        back=path('M20 49 5 35l4 24-12 6 23 23M100 49l15-14-4 24 12 6-23 23','@steel@','#bdeaff');
        detail=path('M20 43q0-30 40-30t40 30L80 34H40Z','@steel@','#d8f5ff',2)+path('M60 14V-1','none','#a9dfff',3)+motion('pulse',circle(60,-4,5,'#c4ffff'))+path('M32 98h56v9H32Z','#386380','#afe9f7')+path('m56 96 9-5-4 8h5l-10 9 3-8h-5Z','#fff4b0','none',0);break;
      case 2: // Pocket professor: mortarboard, ribbon, and moving scroll.
        back=motion('bob',path('M101 49h16v47h-16Z','#fff0c8')+circle(109,49,8,'#fff0c8')+path('M105 63h8m-8 7h8m-8 7h6','none','#a58e6c',1.2),'109px 70px');
        detail=path('M23 32 60 14 97 32v11H23Z','@velvet@')+path('M11 20 60-1 109 20 60 40Z','@velvet@','@gold@')+motion('pendulum',path('M101 22v23m-3 0h6v10h-6Z','@gold@'),'101px 22px')+path('M27 92l19 16H27Zm66 0-19 16h19Z','@gold@')+gem(60,101,5);break;
      case 3: // Crystal book: translucent folded pages and a hovering bookmark.
        body=path('M20 32q20-9 40 0 20-9 40 0v72q-20-8-40 4-20-12-40-4Z','inherit','none',0);
        back=path('M17 33 6 23v76l14 14M103 33l11-10v76l-14 14','@gem@','#d8ffff',1.3);
        detail=path('M23 94q20-8 37 6 17-14 37-6M24 101q18-6 36 5 18-11 36-5','none','#ebffff',1.3)+path('M57 33h6v14h-6Z','@gold@','none',0)+motion('bob',gem(60,13,15)) +path('M29 34l11 4m40 0 11-4','none','#fff',2);break;
      case 4: // Brainstorm: glass cranial dome, neural cloud, and electric arcs.
        body=path('M34 29h52l14 20-5 46-15 15H40L25 95l-5-46Z','inherit','none',0);
        back=motion('pulse',path('M24 44 3 30l11 26L0 76l23 15M96 44l21-14-11 26 14 20-23 15','none','#bcecff',2));
        detail=path('M25 34a35 35 0 0 1 70 0Z','@gem@','#e9ffff',1.5)+motion('neural',path('M34 25q-7-14 5-17 2-12 16-7 10-9 20 0 16-2 16 14 9 12-4 17H39q-9 0-5-7Z','#c9b2f5','#f6e7ff',1.4)+path('M49 8v16m11-20v23m11-17v14m-30-7h37','none','#7c6baf',1.2),'60px 15px')+path('M30 96h60v9H30Z','@steel@','#d3e5ff')+circle(60,101,4,'#d5faff');break;
      case 5: // Microverse master: three tilted atom rings and a starlit robe.
        body=path('M31 28h58l8 40 7 39-22 5-22-7-22 7-22-5 7-39Z','inherit','none',0);
        back=orbit(58,24,38)+orbit(58,24,-38)+orbit(24,57)+motion('reverse',star(13,27,8)+gem(110,92,6));
        detail=path('M23 92 41 100 60 92 79 100 97 92v16l-19-6-18 6-18-6-19 6Z','@rainbow@','#eee4ff',1)+motion('pulse',circle(60,24,12,'@rainbow@')+circle(60,24,5,'#fff'))+path('M29 38h14m34 0h14','none','#d6d5ff',2);break;
      case 6: // Infinite curiosity: observatory, aurora wings, and a living prism.
        body=path('M60 21 92 31 104 68 90 104 60 116 30 104 16 68 28 31Z','inherit','none',0);
        back=wings('@rainbow@')+orbit(61,59)+motion('reverse',path('M60-8 118 26v79l-58 28-58-28V26Z','none','@gold@',1));
        detail=path('M28 35 42 29m36 0 14 6M28 99l32 14 32-14','none','@gold@',3)+motion('prism',gem(60,5,19,'@rainbow@'),'60px 5px')+motion('twinkle',star(9,42,6)+star(112,43,6)+star(28,115,5)+star(92,115,5))+gem(60,101,7,'@rainbow@');break;
    }
    if(mode==='treasure')switch(rank){
      case 0: // An explorer with a knotted scarf and magnifying glass.
        back=path('M90 32l19-6-6 17 11 8-19 5','#71954c','#bed28c')+path('M100 85l12 22','none','#8a6b43',5)+circle(100,78,14,'#b6e9db88','#e7d49c');
        detail=path('M23 31q37-14 74 0v13H23Z','#627c3f','#c0d494')+gem(60,34,5,'#c8eeb5')+path('M26 98h68v10H26Z','#7f6544','#e6c99a');break;
      case 1: // A brass-bound cedar chest, not the explorer's outfit.
        body=path('M20 44q0-22 22-22h36q22 0 22 22v56l-9 10H29l-9-10Z','inherit','none',0);
        back=path('M19 54H8v24h11m82-24h11v24h-11','none','@copper@',5);
        detail=path('M23 36h74M23 93h74M23 102h74','none','#603e30',2)+path('M31 29v78m58-78v78','none','@gold@',6)+path('M49 24h22v18H49Z','@gold@','#fff0c8')+circle(60,32,3,'#604533','#604533')+motion('twinkle',star(95,31,3));break;
      case 2: // Golden compass with cardinal spikes and a swinging needle.
        body=path('M37 25h46l20 22v42l-20 22H37L17 89V47Z','inherit','none',0);
        back=path('M60-2 69 20H51ZM9 57l-17 11 17 11Zm102 0 17 11-17 11ZM51 116l9 17 9-17Z','@gold@','#fff0bc',1.3);
        detail=path('M33 35 60 24 87 35 97 59v22l-12 19-25 10-25-10-12-19V59Z','none','@gold@',3)+motion('needle',path('m60 4 6 18-6 9-6-9Z','#a5554c','#fff2cc'),'60px 22px')+path('M28 46l5 3m54 0 5-3M32 95l4-4m48 0 4 4','none','#fff7d8',2);break;
      case 3: // Fortune finder floats on a lamp's translucent ribbons.
        body=path('M32 26q28-12 56 0l12 21-5 44-19 19H44L25 91l-5-44Z','inherit','none',0);
        back=motion('ribbon',path('M26 101Q-12 75 9 37q-1 36 24 42M94 101q38-26 17-64 1 36-24 42','@gem@','#e5fff4',1),'60px 90px')+path('M32 117h56l-11 9H43Z','@gold@');
        detail=path('M23 40Q17 7 60 7t37 33L78 26H42Z','@gem@','#e7ffff',1.3)+path('M31 27q29-17 58 0','none','@gold@',3)+motion('bob',gem(60,19,9))+path('M29 96q31 16 62 0','none','@gold@',5);break;
      case 4: // Captain's tricorn and coat, with anchor and wind-blown pennants.
        body=path('M30 28h60l10 20-8 60H28l-8-60Z','inherit','none',0);
        back=motion('flag',path('M13 34V8l-16 7 16 7M107 34V8l16 7-16 7','@gem@','#d6f6ff',1.5),'60px 30px')+path('M9 84v26m-8-9q8 20 16 0M3 88h12','none','@gold@',2.5);
        detail=path('M15 30 29 4 60 15 91 4 105 30Q60 45 15 30Z','@velvet@','@gold@',2.5)+gem(60,24,8)+path('M26 41l14 12-8 37m62-49L80 53l8 37M31 97l29 13 29-13','none','@gold@',3)+circle(33,84,2)+circle(87,84,2);break;
      case 5: // Admiral under a miniature ship's sails, riding prismatic surf.
        body=path('M30 25h60l12 29-7 50-19 8-16-7-16 7-19-8-7-50Z','inherit','none',0);
        back=motion('sail',path('M8 102V-3m104 105V-3M8 1Q-13 30 8 50Zm104 0q21 29 0 49Z','@rainbow@','#fff1d4',2),'60px 80px')+motion('surf',path('M-3 111q16-18 32-4t31 0 31 0 32-4v12H-3Z','@rainbow@','#cafff6',1));
        detail=path('M16 27Q32-1 60 8 88-1 104 27L87 38H33Z','@velvet@','@gold@',3)+path('M27 94l15 5-2 11m53-16-15 5 2 11','none','@gold@',4)+motion('twinkle',star(60,21,9))+gem(25,49,6)+gem(95,49,6);break;
      case 6: // All-seeing gem: faceted diamond body with a hovering third eye.
        body=path('M38 21h44l25 32-13 42-34 23-34-23-13-42Z','inherit','none',0);
        back=orbit(62,49,24)+orbit(62,49,-24)+motion('reverse',gem(5,66,11)+gem(115,66,11)+gem(60,129,8))+motion('pulse',path('M33 3Q60-19 87 3 60 25 33 3Z','@gem@','@gold@',2)+circle(60,3,8,'@gold@')+circle(60,3,3,'#17383c'),'60px 3px');
        detail=path('M38 21 33 47 13 53M82 21l5 26 20 6M26 95l19-7 15 30 15-30 19 7M33 47l12-12h30l12 12','none','#ecfff4',1.4)+path('M32 100l28 18 28-18','none','@gold@',3)+motion('twinkle',star(17,23)+star(103,23)+star(19,112)+star(101,112));break;
    }
    if(mode==='tearesseract')switch(rank){
      case 0: // A signal wisp trails soft ribbons of static.
        body=path('M30 37Q24 12 46 25L60 11l14 14q22-13 16 12 22 19 9 48l-7 24-16-9-16 12-16-12-16 9-7-24Q8 56 30 37Z','inherit','none',0);
        back=motion('wisp',path('M22 89Q-7 85 4 57m94 32q29-4 18-32','none','#b4eaf0',3),'60px 68px');
        detail=path('M33 39q27-14 54 0','none','#e1fcff',2)+motion('pulse',circle(60,26,3,'#edffff'))+path('M30 96l14-6m32 0 14 6','none','#d9fcff',1);break;
      case 1: // A layered shield with an electric crest and shoulder guards.
        body=path('M20 34 60 19 100 34v48q-10 24-40 34-30-10-40-34Z','inherit','none',0);
        back=path('M23 40 6 38 1 62l23 12M97 40l17-2 5 24-23 12','@steel@','#d5ebf6',2);
        detail=path('M28 42 60 29 92 42v41q-10 20-32 26-22-6-32-26','none','#d3f5ff',2)+motion('pulse',path('m62 2-11 16h9l-3 14 15-20H62Z','#ceffff','#fff',1))+path('M40 98l20 10 20-10','none','@gold@',2);break;
      case 2: // Containment suit: brass helmet, filters, warning stripes.
        body=path('M34 24h52l17 24-6 51-16 12H39L23 99l-6-51Z','inherit','none',0);
        back=path('M8 44h12v52H8Zm92 0h12v52h-12Z','@steel@','@gold@',2)+motion('pulse',path('M11 51h6v26h-6Zm92 0h6v26h-6Z','#99ffee','none',0));
        detail=path('M24 41q0-27 36-27t36 27l-13-9H37Z','@steel@','@gold@',2)+path('M34 33h52','none','#a5ffed',3)+path('M25 94h70v14H25Z','@steel@')+path('m29 105 8-8m4 8 8-8m22 8 8-8m4 8 8-8','none','@gold@',3);break;
      case 3: // Core defender: a compact mech with cooling fins and power cells.
        body=path('M33 24h54l18 19-7 51-20 17H42L22 94l-7-51Z','inherit','none',0);
        back=[0,1].map(i=>`<g transform="${i?'translate(120 0) scale(-1 1)':''}">${path('M2 37h17v66H2Z','@steel@','#b4eeff',2)}${motion('core',path('M6 48h9v38H6Z','@gem@','#fff',1),'10px 66px')}${path('M-3 42h22m-22 12h7m-7 34h7m-7 10h22','none','#a6ddeb',2)}</g>`).join('');
        detail=path('M26 40 39 29h42l13 11M25 93l17 13h36l17-13','none','@gold@',3)+motion('spin',gem(60,24,12),'60px 24px')+path('M28 48h8m48 0h8','none','#d7ffff',3);break;
      case 4: // Fracture walker: disconnected armor plates around a stable core.
        body=path('M24 33 49 24l11 9 13-10 24 10-6 22 10 20-10 31-26-9-17 14-26-11 7-23-13-20Z','inherit','none',0);
        back=motion('shards',gem(7,31,10)+gem(111,53,12)+gem(13,111,9)+gem(102,113,7))+motion('pulse',path('M4 18 21 36 12 60m98-48-11 21 17 49M0 93l17 9-2 17','none','#e0d0ff',1.2));
        detail=path('M24 33 38 43 29 77l13 17-20 6M97 33 82 43l9 33-14 18 14 12M48 24l12 9 13-10M48 111l17-14','none','#e8ddff',1.6)+motion('pulse',path('M35 35l9 5m34 0 8-4M43 100l9-4m22 0 10 5','none','#b6fff7',3));break;
      case 5: // Dimension keeper: two counter-rotating tesseract cages.
        body=path('M34 25 60 18l26 7 16 27-6 46-36 18-36-18-6-46Z','inherit','none',0);
        back=motion('orbit',path('M60-8 121 27v77l-61 35-61-35V27Z M-1 27l61 36 61-36M60 63v76','none','@rainbow@',1.2))+motion('reverse',path('M60 1 113 32v67l-53 31-53-31V32Z','none','#c9e5ff',.8));
        detail=path('M29 37 60 25 91 37M26 95l34 16 34-16','none','@rainbow@',3)+motion('prism',path('m60-3 15 9v18l-15 8-15-8V6Z M45 6l15 9 15-9M60 15v17','@gem@','#e7e3ff',1.2),'60px 14px')+star(28,98,5)+star(93,98,5);break;
      case 6: // Impossible overcome: liberated wisp in a broken six-wing machine.
        body=path('M33 31 48 24 60 12 72 24 87 31 102 57 92 99 75 108 60 119 45 108 28 99 18 57Z','inherit','none',0);
        back=wings('@gem@')+motion('reverse',path('M60-9 117 24v25m0 40v25l-57 26-57-26V89m0-40V24L60-9','none','@rainbow@',2))+motion('shards',gem(-2,81,9)+gem(122,81,9)+gem(16,13,7)+gem(104,13,7));
        detail=path('M29 40 43 31 60 20 77 31 91 40M29 99l31 19 31-19','none','@gold@',3)+motion('core',gem(60,22,11,'@rainbow@'),'60px 22px')+motion('twinkle',star(60,-10,8)+star(22,109,6)+star(98,109,6))+path('M31 88l8 8m42 0 8-8','none','#fff',2);break;
    }
    body=body.replace(/ stroke(?:-width|-linecap|-linejoin)?="[^"]*"/g,'');
    return {color:palettes[mode][rank],body,back,detail,faceColor,rewardMode:mode,rewardRank:rank};
  }
  function sideRewardArt(item,uid) {
    const rank=item.rewardRank,id=name=>`reward-${uid}-${name}`,paint=name=>`url(#${id(name)})`;
    const replace=svg=>svg.replace(/@(\w+)@/g,(_,name)=>paint(name));
    const stops=(colors)=>colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('');
    const gradients={shell:['#f4ffff',item.color,item.color,sideColor(item.color)],gold:['#fff8d0','#deb269','#fff1b3','#9b723b'],copper:['#f6d0ad','#c78058','#f2ba8a','#83523e'],steel:['#dbeef1','#7596a7','#293b51','#748da0'],gem:['#f7ffff',item.color,'#d7d0ff','#6caec6'],rainbow:['#ff9bc8','#ffe3a1','#95f4d2','#9ddcff','#cbb2ff'],leather:['#c2a17a','#775a47'],velvet:[item.color,'#253248','#182037']};
    const defs=`<defs><clipPath id="${id('clip')}">${item.body}</clipPath>${Object.entries(gradients).map(([name,colors])=>`<linearGradient id="${id(name)}" x2=".8" y2="1">${stops(colors)}</linearGradient>`).join('')}<radialGradient id="${id('aura')}"><stop stop-color="${item.color}" stop-opacity=".38"/><stop offset="1" stop-color="${item.color}" stop-opacity="0"/></radialGradient></defs>`;
    const facets=rank>=3?`<path d="M17 25 40 41 29 77 40 110H17ZM103 25 80 41 91 77 80 110h23Z" fill="#f2ffff" opacity="${rank>=4?.17:.1}"/>`:'';
    const sheen=rank>=2?'<g class="reward-sheen"><path d="M-48 0h14l80 130H32Z" fill="#fff" opacity=".25"/></g>':'';
    const shell=`<g clip-path="${paint('clip')}"><rect x="10" y="10" width="100" height="115" fill="${paint('shell')}"/>${facets}${sheen}</g><g fill="none" stroke="${rank>=5?paint('rainbow'):rank>=2?paint('gold'):'#f2e7d1'}" stroke-width="${rank>=4?1.6:1}">${item.body}</g>`;
    return {back:defs+(rank>=3?`<ellipse class="reward-aura" cx="60" cy="68" rx="70" ry="75" fill="${paint('aura')}"/>`:'')+replace(item.back),detail:shell+replace(item.detail),faceColor:item.faceColor,sideColor:sideColor(item.color),shadowColor:'#131b2c',sideOffset:rank>=3?6:9,shadowOffset:rank>=3?12:18};
  }

  function animatedArt(item, uid) {
    if(item.rewardMode)return sideRewardArt(item,uid);
    if(item.id==='shop_dbth')return {detail:item.detail,back:item.back,eyes:'<g class="dbth-no-eyes"/>',mouth:'<path class="dbth-smile" d="M38 84q0 13 8 13t8-13q0 13 8 13t8-13q0 13 8 13t8-13" fill="none" stroke="#191923" stroke-width="3.5" stroke-linecap="round"/>',shadowOffset:12,sideOffset:6,sideColor:'#d8d9e4'};
    if(item.id==='shop_dbtv')return {detail:item.detail,back:item.back,eyes:'<g class="dbtv-no-eyes"/>',mouth:'<path class="dbtv-smile" d="M54 84q0 14 10 14 8 0 9-10 1 10 9 10 10 0 10-14" fill="none" stroke="#14141d" stroke-width="4" stroke-linecap="round"/><g class="dbtv-happy"><path d="M54 84q9 8 19 1 10 7 19-1-2 23-19 23T54 84Z" fill="#402033" stroke="#14141d" stroke-width="3"/><path d="M62 101q11-9 22 0-10 9-22 0" fill="#fa91ae"/></g>',shadowOffset:12,sideOffset:6,sideColor:'#d8d9e4'};
    if (item.id === 'news_anchor') {
      const id=name=>`news-${uid}-${name}`, paint=name=>`url(#${id(name)})`;
      const defs=`<defs>
        <linearGradient id="${id('shell')}" x2=".8" y2="1"><stop stop-color="#f0ffd4"/><stop offset=".24" stop-color="#bced81"/><stop offset=".6" stop-color="#7db85d"/><stop offset="1" stop-color="#3e7144"/></linearGradient>
        <linearGradient id="${id('suit')}" x2=".9" y2="1"><stop stop-color="#43546f"/><stop offset=".4" stop-color="#172436"/><stop offset=".7" stop-color="#0c1627"/><stop offset="1" stop-color="#35465b"/></linearGradient>
        <linearGradient id="${id('satin')}" x2="1" y2=".7"><stop stop-color="#b2c4db"/><stop offset=".25" stop-color="#53657f"/><stop offset=".5" stop-color="#25354d"/><stop offset=".78" stop-color="#7c91af"/><stop offset="1" stop-color="#273850"/></linearGradient>
        <linearGradient id="${id('pearl')}" x2=".7" y2="1"><stop stop-color="#fffef3"/><stop offset=".5" stop-color="#e6e6d8"/><stop offset="1" stop-color="#a3b5b8"/></linearGradient>
        <linearGradient id="${id('gold')}" x2=".7" y2="1"><stop stop-color="#fff3bf"/><stop offset=".4" stop-color="#c69a51"/><stop offset=".65" stop-color="#ffdf91"/><stop offset="1" stop-color="#966b32"/></linearGradient>
        <clipPath id="${id('clip')}">${item.body}</clipPath>
      </defs>`;
      return {back:defs,sideColor:'#34513c',shadowColor:'#15281f',sideOffset:9,shadowOffset:18,
        eyes:'<g class="cubie-eyes" fill="#14271d"><rect x="35" y="38" width="14" height="22" rx="4"/><rect x="95" y="38" width="14" height="22" rx="4"/><path d="M38 41v5m60-5v5" stroke="#f5ffdf" stroke-width="2.2" stroke-linecap="round"/></g>',
        mouth:'<path class="cubie-smile" d="M58 74q14 15 28 0" fill="none" stroke="#163221" stroke-width="4.5" stroke-linecap="round"/>',
        detail:`<g clip-path="${paint('clip')}"><g fill="${paint('shell')}">${item.body}</g><path d="M23 60V39q0-8 9-8h54" fill="none" stroke="#f8ffe0" stroke-width="1.8" opacity=".7"/><path d="M26 58V40q0-5 5-5h17" fill="none" stroke="#fff" stroke-width=".6"/>
        <path d="M20 82q10-4 24-2l16 8 16-8q14-2 24 2v26H20Z" fill="${paint('suit')}"/>
        <path d="m44 80 16 28 16-28-16 5Z" fill="${paint('pearl')}"/><path d="M60 90v17m-4-13v10m8-10v10" stroke="#9baeb0" stroke-width=".5"/>
        <path d="m43 80-10 9 10 5-6 5 21 9-10-27m29-1 10 9-10 5 6 5-21 9 10-27" fill="${paint('satin')}" stroke="#a9bfd0" stroke-width=".55"/><path d="m36 89 9 4-5 6 14 7m30-17-9 4 5 6-14 7" fill="none" stroke="#dae6e9" stroke-opacity=".35" stroke-width=".5"/>
        <path d="m60 87-9-5q-2 5 0 10l9-4 9 4q2-5 0-10Z" fill="${paint('satin')}" stroke="#b8cad9" stroke-width=".5"/><path d="m54 85 4 2m8-2-4 2" stroke="#e1e9f1" stroke-width=".7"/><rect x="58.5" y="85" width="3" height="5" rx="1" fill="${paint('gold')}"/>
        <circle cx="60" cy="97" r="1.6" fill="${paint('gold')}"/><circle cx="60" cy="103" r="1.4" fill="${paint('gold')}"/>
        <path d="m79 96 3-6 3 5 3-4 2 5Z" fill="#d8c1f6" stroke="#fff0ff" stroke-width=".5"/><path d="M77 97h14" stroke="#8499b2" stroke-width="1"/><path d="M26 94v11m68-11v11" stroke="#74849c" stroke-opacity=".4" stroke-width=".7"/>
        <circle cx="38" cy="87" r="2" fill="${paint('gold')}"/><path d="M37 87h2m-1-1v2" stroke="#fff7ce" stroke-width=".5"/>
        <g class="news-anchor-sheen"><path d="M-15 25h8l62 90h-8Z" fill="#fff" opacity=".15"/></g></g><g fill="none" stroke="#e2f5c4" stroke-opacity=".5" stroke-width=".8">${item.body}</g>`};
    }
    if (item.id === 'galactic_smith') {
      const id = name => `smith-${uid}-${name}`;
      const paint = name => `url(#${id(name)})`;
      const rainbow = ['#ff8dce','#ffa970','#fff39d','#8bffd3','#81dcff','#bca0ff','#ff8dce'];
      const defs = `<defs>
        <linearGradient id="${id('spectrum')}" x1="0" y1="0" x2="1" y2="1">${rainbow.map((c,i)=>`<stop offset="${i/6}" stop-color="${c}"/>`).join('')}</linearGradient>
        <linearGradient id="${id('steel')}" x2=".8" y2="1"><stop stop-color="#e2eaff"/><stop offset=".24" stop-color="#9a90d1"/><stop offset=".49" stop-color="#363052"/><stop offset=".7" stop-color="#747ca9"/><stop offset="1" stop-color="#201e3d"/></linearGradient>
        <linearGradient id="${id('shell')}" x2=".7" y2="1"><stop stop-color="#dfdbff"/><stop offset=".46" stop-color="#a4a1dc"/><stop offset="1" stop-color="#5c609a"/></linearGradient>
        <radialGradient id="${id('nebula')}"><stop stop-color="#ba8eff" stop-opacity=".45"/><stop offset=".6" stop-color="#7245be" stop-opacity=".16"/><stop offset="1" stop-color="#7245be" stop-opacity="0"/></radialGradient>
      </defs>`;
      return {sideColor:'#4a416e',shadowColor:'#19152e',faceColor:'#25223e',
        back: defs + `<ellipse cx="60" cy="63" rx="74" ry="73" fill="${paint('nebula')}"/>
          <g class="smith-orbit"><ellipse cx="60" cy="63" rx="64" ry="51" fill="none" stroke="${paint('spectrum')}" stroke-width=".65" stroke-dasharray="24 5 2 5" opacity=".65"/>
          <path d="M-4 63l3-5 3 5-3 5ZM121 63l3-5 3 5-3 5Z" fill="#d9fdff"/></g>
          <ellipse cx="60" cy="64" rx="60" ry="47" transform="rotate(-32 60 64)" fill="none" stroke="#aca8ff" stroke-width=".6" opacity=".45"/>
          ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x=60+Math.cos(a)*65,y=63+Math.sin(a)*59;return `<g transform="translate(${x} ${y})"><path class="smith-star" style="animation-delay:${-i*.37}s" d="M0-2.8 .7-.7 2.8 0 .7 .7 0 2.8-.7 .7-2.8 0-.7-.7Z" fill="${rainbow[i%6]}"/></g>`;}).join('')}`,
        detail: `<g fill="${paint('shell')}">${item.body}</g>
          <path d="M23 47V40q0-9 10-9h53M25 79v15q0 10 10 10h45" fill="none" stroke="#f3ecff" stroke-width="1" opacity=".7"/>
          <path d="M23 39 29 24 42 28 60 14 78 28 91 24 97 39 85 46 72 36H48L35 46Z" fill="${paint('steel')}" stroke="#c4ccff" stroke-width="1.2"/>
          <path d="M29 34 42 36 60 22 78 36 91 34" fill="none" stroke="${paint('spectrum')}" stroke-width="2.6"/>
          <path class="smith-core" d="M60 15 67 24 60 33 53 24Z" fill="${paint('spectrum')}" stroke="#f5f4ff" stroke-width=".9"/>
          <path d="M20 45 28 42 32 55 25 62 18 56ZM100 45 92 42 88 55 95 62 102 56Z" fill="${paint('steel')}" stroke="#c3c2ed" stroke-width="1"/>
          <path d="M25 83 38 79 49 85H71L82 79 95 83 92 104 79 110H41L28 104Z" fill="${paint('steel')}" stroke="#b0b8e9" stroke-width="1.2"/>
          <path d="M30 88 42 85 50 91H70L78 85 90 88M31 101l12 4h34l12-4" fill="none" stroke="${paint('spectrum')}" stroke-width="1.7"/>
          <circle class="smith-core" cx="60" cy="97" r="7" fill="#211e3c" stroke="${paint('spectrum')}" stroke-width="1.8"/>
          <path d="M56 94h8l-2 3v3h-4v-3Z" fill="#cbfbff"/>
          <path d="M35 89v8m5-7v9m40-9v9m5-10v8" stroke="#d4dcff" stroke-width=".7" opacity=".7"/>
          <g transform="translate(110 54)"><g class="smith-hammer">
            <path d="M0-14V14" stroke="#201c33" stroke-width="6"/><path d="M0-14V14" stroke="${paint('steel')}" stroke-width="4"/>
            <path d="M-2 0h4m-4 4h4m-4 4h4" stroke="#ffdb98" stroke-width="1"/>
            <path d="M-15-30 10-30 16-24 16-13-10-13-15-19Z" fill="${paint('steel')}" stroke="#d3edff" stroke-width="1.2"/>
            <path d="M-15-30-10-24H16M-10-24v11" fill="none" stroke="#f4eaff" stroke-width=".8"/>
            <path d="M-6-21h15" stroke="${paint('spectrum')}" stroke-width="3"/><path d="M1-25 4-21 1-17-2-21Z" fill="#edffff"/>
          </g></g>
          <path d="M96 82h31l-6 7h-8v8l7 4H99l7-4v-8h-5Z" fill="${paint('steel')}" stroke="#bddeff" stroke-width="1"/>
          <path d="M97 82h29" stroke="${paint('spectrum')}" stroke-width="2"/>
          <g transform="translate(111 81)"><ellipse class="smith-shock" rx="15" ry="5" fill="none" stroke="#b5ffef" stroke-width="1.4"/>
          ${Array.from({length:7},(_,i)=>`<g transform="rotate(${i*27-81})"><path class="smith-spark" style="--spark-distance:${14+i%3*5}px" d="M0-2V-5" stroke="${rainbow[i]}" stroke-width="1.3" stroke-linecap="round"/></g>`).join('')}</g>`};
    }

    if (item.expansion) return expansion.art(item, uid);
    if (item.id === 'shop_boba') return {
      sideColor:'#997159',faceColor:'#573e4b',
      detail:`<defs><linearGradient id="boba-${uid}" x2=".4" y2="1"><stop stop-color="#ffecd3"/><stop offset=".5" stop-color="#dfb597"/><stop offset="1" stop-color="#b88267"/></linearGradient></defs><g fill="url(#boba-${uid})">${item.body}</g>`+item.detail+
        '<path d="M29 43L33 85" stroke="#fff4e2" stroke-width="3" stroke-linecap="round" opacity=".75"/><path d="M90 44L86 84" stroke="#b58169" stroke-width="1.2"/><g fill="#e0b9bb"><ellipse cx="31" cy="94" rx="1.5" ry="1"/><ellipse cx="58" cy="94" rx="1.5" ry="1"/><ellipse cx="85" cy="94" rx="1.5" ry="1"/></g>',
    };
    if (item.id === 'shop_starlight_terrarium') return {
      sideColor:'#426d81',faceColor:'#244c63',
      detail:`<defs><linearGradient id="terrarium-${uid}" x2=".8" y2="1"><stop stop-color="#d4fff1"/><stop offset=".45" stop-color="#8acbc9"/><stop offset="1" stop-color="#6889b8"/></linearGradient></defs><g fill="url(#terrarium-${uid})">${item.body}</g>`+item.detail+
        '<path d="M29 59Q29 47 37 43M27 67v14" fill="none" stroke="#effff8" stroke-width="3" stroke-linecap="round"/><path d="M91 57V88Q91 99 83 100" fill="none" stroke="#c1f5f0" stroke-width="1.2"/><path d="M35 29h47" stroke="#e8bf88" stroke-width="1.4"/><g class="cubie-motion motion-energy"><circle cx="45" cy="42" r="1.5" fill="#fff8ca"/><circle cx="87" cy="75" r="1.4" fill="#fff8ca"/><circle cx="33" cy="85" r="1.2" fill="#fff8ca"/></g>',
    };
    if (item.id === 'shop_toasted_marshmallow') return {
      sideColor:'#b78059', faceColor:'#603b32',
      detail:`<defs><radialGradient id="${uid}-mallow" cx=".38" cy=".3" r=".85"><stop stop-color="#fffdf0"/><stop offset=".65" stop-color="#fff0d7"/><stop offset="1" stop-color="#c89061"/></radialGradient></defs><rect x="20" y="28" width="80" height="80" rx="23" fill="url(#${uid}-mallow)"/>` + item.detail +
        '<path d="M32 37Q43 30 56 34M66 34Q79 29 88 38" fill="none" stroke="#aa7760" stroke-width="2.5" stroke-linecap="round"/><path d="M27 53Q24 61 27 69" fill="none" stroke="#fffdf5" stroke-width="3" stroke-linecap="round"/><path d="M31 98Q60 110 89 98" fill="none" stroke="#d5a16f" stroke-width="1.4"/><g fill="#bd865d" opacity=".65"><circle cx="30" cy="91" r="1.2"/><circle cx="37" cy="98" r="1"/><circle cx="83" cy="98" r="1.2"/><circle cx="91" cy="89" r="1"/></g>',
    };

    if (item.id.startsWith("geo_")) return geomayhemCubieArt(item, uid);
    if (item.id.startsWith("chaos_")) return chaosCubieArt(item, uid);
    const id = name => `${name}-${uid}`;
    const url = name => `url(#${id(name)})`;
    const clip = `<clipPath id="${id('body')}">${item.body}</clipPath>`;
    if (everydayShopCubies.some(([key]) => item.id === `shop_${key}`)) {
      const key = item.id.slice(5);
      const palette = {
        moon: ['#f3f5ff','#b7c4e0','#7388b2'], sun: ['#fff6b2','#ffc94d','#ef8a2d'],
        ice_cream: ['#fff1f4','#ffbdd5','#df7eae'], ice: ['#f2ffff','#9ce8f7','#4fadd6'],
        sugar: ['#ffffff','#f3eaf5','#c9bbd5'], lightbulb: ['#fffef0','#ffe9a3','#e4ae4b'],
      }[key];
      let back = '', trim = '';
      if (key === 'moon') {
        trim = [[34,46,6],[82,39,4],[88,87,7],[35,90,5],[65,99,3],[26,70,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#94a7cd" opacity=".65"/><path d="M${x-r*.7} ${y}q0 ${-r*.8} ${r*.8} ${-r*.8}" fill="none" stroke="#eff5ff" stroke-width="1.5"/>`).join('');
        back = '<g class="shop-six-twinkle"><path d="m10 32 2-5 2 5 5 2-5 2-2 5-2-5-5-2Zm98 61 2-5 2 5 5 2-5 2-2 5-2-5-5-2Z" fill="#fff0b2"/></g>';
      } else if (key === 'sun') {
        back = '<g class="shop-sun-rays">' + Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 60 68)" d="M55 22 60 7 65 22Q60 27 55 22Z" fill="${i%2?'#ffd86c':'#f8a53b'}" stroke="#fff0a4" stroke-width="1"/>`).join('') + '</g>';
        trim = '<path d="M31 49q7-13 20-15" fill="none" stroke="#fff8c1" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="30" cy="77" rx="5" ry="3" fill="#ee8e53" opacity=".6"/><ellipse cx="90" cy="77" rx="5" ry="3" fill="#ee8e53" opacity=".6"/>';
      } else if (key === 'ice_cream') {
        back = '<path d="M28 82h64l-28 54q-4 6-8 0Z" fill="#db9d57" stroke="#ffda95" stroke-width="1.5"/><path d="m36 91 35 28m-28-32 33 25m-24-29 30 23m-2-16-34 28m26-31-31 24m22-28-27 21" stroke="#ad713d" stroke-width="1.1"/><path d="M31 89h58" stroke="#ffe3ac" stroke-width="3"/>';
        trim = '<path d="M31 50q8-15 23-14" fill="none" stroke="#fff6fa" stroke-width="3" stroke-linecap="round"/>' + [[38,44],[62,36],[81,46],[28,62],[91,64],[44,91],[77,92]].map(([x,y],i)=>`<path d="m${x} ${y} 3 2" stroke="${['#69ccbd','#ffdf6d','#ac88e4'][i%3]}" stroke-width="2.5" stroke-linecap="round"/>`).join('');
      } else if (key === 'ice') {
        trim = '<path d="M30 28 36 37h48l5-9M20 39l9 5v48l-9 5m80-58-9 5v48l9 5m-70 11 6-9h48l5 9" fill="#eaffff" opacity=".65"/><path d="M31 48 44 37h17L31 67Zm42 51 17-17v9l-7 8Z" fill="#fff" opacity=".35"/><path d="M81 35 73 44l6 7-7 5M27 87l8-7-4-6" fill="none" stroke="#eaffff" stroke-width="1.2"/>';
        back = '<g class="shop-six-twinkle" stroke="#c6faff" stroke-width="1.4"><path d="M9 49h12m-6-6v12m-4-10 8 8m0-8-8 8M104 91h12m-6-6v12m-4-10 8 8m0-8-8 8"/></g>';
      } else if (key === 'sugar') {
        trim = Array.from({length:90},(_,i)=>{const x=23+i*17%74,y=31+i*29%74;return `<path d="m${x} ${y} 1.7-1 1 1.7-1.7 1Z" fill="${i%3?'#fff':'#cfc1d9'}" opacity="${i%3?'.75':'.45'}"/>`;}).join('') + '<path d="M25 48V34h58M95 87v15H36" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>';
      } else {
        back = '<g class="shop-bulb-glow" fill="none" stroke="#ffdd79" stroke-width="2.5" stroke-linecap="round"><path d="M60 15V5M25 25l-7-8M95 25l7-8M8 60H0m112 0h8M13 94l-7 6m101-6 7 6"/></g>';
        trim = '<path d="M31 52q3-13 17-17" fill="none" stroke="#fffef3" stroke-width="3.5" stroke-linecap="round"/><path d="M48 99 43 87m29 12 5-12" stroke="#dda745" stroke-width="1.5"/><path d="M39 101h42v17q-21 9-42 0Z" fill="#8797b2" stroke="#d6e2f0" stroke-width="1.3"/><path d="m40 105 40-3m-40 9 40-3m-40 9 40-3" stroke="#dce8ef" stroke-width="2"/><path d="M49 122h22q-11 12-22 0Z" fill="#45546e"/>';
      }
      return { sideOffset: ['ice','sugar'].includes(key)?7:0, shadowOffset: ['ice','sugar'].includes(key)?11:0, sideColor: palette[2], shadowColor: palette[2],
        back, detail: `<defs><radialGradient id="${id('everyday-gloss')}" cx=".28" cy=".2" r=".95"><stop stop-color="${palette[0]}"/><stop offset=".55" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[2]}"/></radialGradient></defs><g fill="${url('everyday-gloss')}">${item.body}</g>${trim}`,
      };
    }
    if (item.id === 'white_dwarf') {
      const star = (x,y,r) => `M${x} ${y-r} ${x+r*.25} ${y-r*.25} ${x+r} ${y} ${x+r*.25} ${y+r*.25} ${x} ${y+r} ${x-r*.25} ${y+r*.25} ${x-r} ${y} ${x-r*.25} ${y-r*.25}Z`;
      const defs = `<defs>${clip}
        <radialGradient id="${id('dwarf-aura')}"><stop stop-color="#f3e8ff" stop-opacity=".5"/><stop offset=".48" stop-color="#c6eaff" stop-opacity=".24"/><stop offset="1" stop-color="#b6ceff" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id('dwarf-pearl')}" x2=".8" y2="1"><stop stop-color="#fffef4"/><stop offset=".23" stop-color="#f6f4ff"/><stop offset=".49" stop-color="#cce6f5"/><stop offset=".7" stop-color="#b8b5df"/><stop offset="1" stop-color="#76658f"/></linearGradient>
        <linearGradient id="${id('dwarf-gold')}" x2=".7" y2="1"><stop stop-color="#fffce2"/><stop offset=".22" stop-color="#ffe3a0"/><stop offset=".48" stop-color="#ad793d"/><stop offset=".68" stop-color="#fff0b5"/><stop offset="1" stop-color="#b8905e"/></linearGradient>
        <linearGradient id="${id('dwarf-gem')}" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#c6f7ff"/><stop offset=".6" stop-color="#a9a4fa"/><stop offset="1" stop-color="#57477d"/></linearGradient>
        <linearGradient id="${id('dwarf-shine')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fffef0" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>`;
      const rays = Array.from({length:16},(_,i)=>`<g transform="rotate(${i*22.5} 60 68)"><path d="M56 13 60 ${i%2?-2:-12} 64 13 60 21Z" fill="${url('dwarf-gold')}" opacity="${i%2?.5:.85}"/><path d="M60 10V${i%2?1:-7}" stroke="#fffde5" stroke-width=".8"/></g>`).join('');
      const satellites = Array.from({length:6},(_,i)=>{
        const angle=i*Math.PI/3, x=60+Math.cos(angle)*66, y=68+Math.sin(angle)*57;
        return `<g transform="translate(${x} ${y})"><g class="dwarf-satellite" style="animation-delay:${-i*.65}s"><path d="M0-6 4 0 0 6-4 0Z" fill="${url('dwarf-gem')}" stroke="#fff3cf" stroke-width=".8"/><path d="M0-6V6L4 0Z" fill="#fff" opacity=".35"/></g></g>`;
      }).join('');
      const mantle = [0,1].map(side=>`<g transform="${side?'translate(120 0) scale(-1 1)':'translate(0 0)'}"><path d="M24 39Q7 44 5 72L-1 104 16 96 25 114 33 92Z" fill="#4b476a" stroke="${url('dwarf-gold')}" stroke-width="1.6"/><path d="M21 49Q11 70 9 91l10-5 5 10" fill="none" stroke="#a7bcdb" stroke-width="1"/><path d="M18 63 15 73 20 79" fill="none" stroke="#f4e3b2" stroke-width=".8"/></g>`).join('');
      return { sideOffset:8, shadowOffset:13, sideColor:'#867aa9', shadowColor:'#302d49', faceColor:'#424465',
        back: defs + `<ellipse class="dwarf-aura" cx="60" cy="68" rx="84" ry="86" fill="${url('dwarf-aura')}"/><g class="dwarf-corona">${rays}</g>` +
          `<g class="dwarf-orbit"><circle cx="60" cy="68" r="58" fill="none" stroke="${url('dwarf-gold')}" stroke-width="1.3"/><circle cx="60" cy="68" r="62" fill="none" stroke="#e1f6ff" stroke-width=".7" stroke-dasharray="1 7"/>${satellites}</g>${mantle}`,
        detail: `<g fill="${url('dwarf-pearl')}">${item.body}</g><g clip-path="${url('body')}"><g class="dwarf-surface" fill="none" stroke="#fff" stroke-width=".65" opacity=".32"><path d="M10 41Q44 22 74 40T115 42M8 47Q43 28 75 46T115 48M8 53Q43 34 75 52T115 54M9 91Q42 75 74 91T115 91M9 97Q42 81 74 97T115 97"/></g><g transform="rotate(-25 60 68)"><rect class="dwarf-shine" x="-35" y="10" width="24" height="130" fill="${url('dwarf-shine')}"/></g></g>` +
          `<path d="M25 49V40q0-7 8-7h53M95 88v9q0 6-7 6H35" fill="none" stroke="#fffdf0" stroke-width="1.8"/><path d="M21 46 28 39v52l-7 7M99 46l-7-7v52l7 7" fill="${url('dwarf-gold')}"/>` +
          `<path d="M25 92 40 98 60 90 80 98 95 92l-6 16H31Z" fill="#51476d" stroke="${url('dwarf-gold')}" stroke-width="1.6"/><path d="m35 101 7 2 18-8 18 8 7-2" fill="none" stroke="#fce5a8" stroke-width=".8"/><path d="${star(60,101,6)}" fill="${url('dwarf-gem')}" stroke="#fff0c4" stroke-width=".7"/>` +
          `<g class="dwarf-crown"><path d="m28 31-3-17 17 9 7-21 11 15L71 2l7 21 17-9-3 17-15 8H43Z" fill="${url('dwarf-gold')}" stroke="#fff4d1" stroke-width="1.1"/><path d="m33 29-2-7 12 7 8-17 9 14 9-14 8 17 12-7-2 7-12 5H45Z" fill="#6b5b83"/><path d="M31 32q29 12 58 0" fill="none" stroke="#fff2c6" stroke-width="2"/><path class="dwarf-heart" d="${star(60,21,12)}" fill="${url('dwarf-gem')}" stroke="#fff" stroke-width="1.2"/><path d="M60 9v24l12-12Z" fill="#fff" opacity=".4"/></g>` +
          [[18,30,3],[104,93,3],[37,21,2],[83,39,2]].map(([x,y,r],i)=>`<path class="dwarf-twinkle" style="animation-delay:${-i*.7}s" d="${star(x,y,r)}" fill="#fff8da"/>`).join(''),
      };
    }
    if (impossibleCubies.some(([key]) => key === item.id)) {
      const key = item.id;
      const gold = key === 'white_dwarf';
      const edge = gold ? '#ffe3a5' : '#b8f5ff';
      const defs = `<defs><linearGradient id="${id('impossible-shell')}" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="${item.color}"/><stop offset="1" stop-color="${gold?'#b9a5ce':'#6b9bc3'}"/></linearGradient></defs>`;
      let back = '', trim = '';
      if (key === 'whiteout') {
        back = '<path d="M22 37Q3 22-6 36M98 37q19-15 28-1" fill="none" stroke="#ddefff" stroke-width="5" stroke-linecap="round"/>';
        trim = '<path d="M20 48q40-16 80 0v22q-40 14-80 0Z" fill="#334b6c" stroke="#f7ffff" stroke-width="2"/><path d="m28 51 20-4-15 19Zm50-3 12 3-8 15" fill="#81cae5" opacity=".65"/><path d="M20 94q40 10 80 0v12H20Z" fill="#6a97b7"/><path class="impossible-ribbon" d="M91 100q19 1 30 14l-6 10q-15-15-24-14Z" fill="#b6e6ec"/>';
      } else if (key === 'slipstream') {
        back = '<g class="impossible-ribbon" fill="#bfeaff" stroke="#efffff" stroke-width="1.2"><path d="M23 49-7 29 3 56-14 51 3 77 24 86ZM97 49l30-20-10 27 17-5-17 26-21 9Z"/></g>';
        trim = '<path d="m24 35 13 4 9-11m50 7-13 4-9-11M22 94l20 8 18-8 18 8 20-8" fill="none" stroke="#f6ffff" stroke-width="3"/><path d="M25 44v39m70-39v39" stroke="#5b9fc5" stroke-width="2"/>';
      } else if (key === 'absolute_zero') {
        back = '<g class="impossible-glow" fill="#a8e5fa" stroke="#f2ffff" stroke-width="1.2"><path d="m12 38 5-20 9 18-7 13Zm94 40 7-19 8 17-7 14ZM45 24l5-22 9 24Zm23 0L80 4l-1 25Z"/></g>';
        trim = '<path d="M20 42 32 30h55l13 12-11 54-14 12H36L20 93Z" fill="none" stroke="#efffff" stroke-width="3"/><path d="m30 42 14-9 18 1-33 34Zm40 63 19-24-1 15Z" fill="#fff" opacity=".4"/><path d="M85 33 73 45l8 9-9 8M24 86l13-8-4-12" fill="none" stroke="#f4ffff" stroke-width="1.4"/>';
      } else {
        back = '<g class="impossible-glow"><circle cx="60" cy="68" r="58" fill="none" stroke="#fff0bf" stroke-width="1.5"/><path d="m60 0 6 20-6 9-6-9Zm0 136 6-20-6-9-6 9ZM-8 68l20-6 9 6-9 6Zm136 0-20-6-9 6 9 6Z" fill="#fff6d2"/></g>';
        trim = '<path d="m30 30 30-13 30 13-7 9H37Z" fill="#fff3c7" stroke="#cab07e" stroke-width="1.5"/><path d="m60 21 4 7-4 7-4-7Z" fill="#bfa4f2"/><path d="M22 89 40 99 60 92 80 99 98 89v17H22Z" fill="#756792"/><path d="m26 93 14 10 20-7 20 7 14-10" fill="none" stroke="#fff0bd" stroke-width="2"/>';
      }
      return { sideColor:gold?'#8d80a1':'#527da2', shadowColor:'#293950', faceColor:key==='whiteout'?'#f0ffff':'#293e5b', back,
        detail: defs + `<g fill="${url('impossible-shell')}">${item.body}</g><path d="M26 48V39q0-5 6-5h49" fill="none" stroke="#fff" stroke-width="2"/>${trim}` };
    }
    if (item.id === 'shop_rainbow_crayon') {
      const colors = ['#ff527e','#ff9c35','#ffe653','#65e892','#47d6f5','#8b85ff','#da81ed'];
      const stops = colors.map((color,i)=>`<stop offset="${i/6}" stop-color="${color}"/>`).join('');
      return { sideOffset: 6, shadowOffset: 10, sideColor: '#70529c', shadowColor: '#32294b',
        detail: `<defs><linearGradient id="${id('crayon-rainbow')}" x1="0" y1="0" x2="1" y2=".15">${stops}</linearGradient><linearGradient id="${id('crayon-shade')}" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".4"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#30204f" stop-opacity="0"/><stop offset="1" stop-color="#30204f" stop-opacity=".3"/></linearGradient>${clip}</defs>` +
          `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('crayon-rainbow')}"/><rect x="20" y="28" width="80" height="80" fill="${url('crayon-shade')}"/><path d="M20 34h80v10H20Zm0 56h80v10H20Z" fill="#42325e"/>` +
          '<path d="m23 39 6-2 6 2 6-2 6 2 6-2 6 2 6-2 6 2 6-2 6 2 6-2 6 2M24 95h72" fill="none" stroke="#f9dcff" stroke-width="1.2" opacity=".8"/><path d="M26 49v35M94 49v35" stroke="#fff" stroke-width="1.2" opacity=".5"/></g>' +
          `<path d="M20 28 55-8q5-5 10 0l35 36Z" fill="${url('crayon-rainbow')}" stroke="#fce0ff" stroke-width="1.2" stroke-linejoin="round"/><path d="M60-11 100 28H73Z" fill="#59376a" opacity=".2"/><path d="M26 25 56-5" stroke="#fff5db" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M23 29h74" stroke="#fff4cf" stroke-width="1.6"/>` +
          [[13,39],[107,59],[10,93]].map(([x,y],i)=>`<g class="rainbow-crayon-sparkle" style="animation-delay:${-i*.7}s"><path d="m${x} ${y-4} 1.5 2.5 2.5 1.5-2.5 1.5-1.5 2.5-1.5-2.5-2.5-1.5 2.5-1.5Z" fill="${colors[i*2]}"/></g>`).join(''),
      };
    }
    if (item.id === 'party') {
      const colors = ['#ff81bc', '#ffe59b', '#8affd9', '#86ddff', '#c7a4ff'];
      const star = (x,y,r=3) => `M${x} ${y-r} ${x+r*.3} ${y-r*.3} ${x+r} ${y} ${x+r*.3} ${y+r*.3} ${x} ${y+r} ${x-r*.3} ${y+r*.3} ${x-r} ${y} ${x-r*.3} ${y-r*.3}Z`;
      const defs = `<defs>
        <linearGradient id="${id('party-shell')}" x2=".85" y2="1"><stop stop-color="#edc7ff"/><stop offset=".18" stop-color="#a977e4"/><stop offset=".48" stop-color="#624099"/><stop offset=".75" stop-color="#372958"/><stop offset="1" stop-color="#a768af"/></linearGradient>
        <linearGradient id="${id('party-gold')}" x2=".8" y2="1"><stop stop-color="#fff9d9"/><stop offset=".22" stop-color="#ffe49c"/><stop offset=".48" stop-color="#be792d"/><stop offset=".65" stop-color="#ffdf8a"/><stop offset="1" stop-color="#8a502d"/></linearGradient>
        <linearGradient id="${id('party-ribbon')}" x2="1" y2=".3"><stop stop-color="#62d4ee"/><stop offset=".3" stop-color="#b6a0ff"/><stop offset=".62" stop-color="#ff9bd1"/><stop offset="1" stop-color="#a465d1"/></linearGradient>
        <radialGradient id="${id('party-aura')}"><stop stop-color="#bd83ff" stop-opacity=".32"/><stop offset=".6" stop-color="#7844bb" stop-opacity=".18"/><stop offset="1" stop-color="#7844bb" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id('party-glass')}"><stop stop-color="#ffffff" stop-opacity="0"/><stop offset=".48" stop-color="#fff5de" stop-opacity=".6"/><stop offset=".53" stop-color="#d2f8ff" stop-opacity=".18"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
        <clipPath id="${id('party-body')}">${item.body}</clipPath>
        <clipPath id="${id('party-hat-clip')}"><path d="M34 31 58-18Q60-22 62-18L86 31Q60 42 34 31Z"/></clipPath>
      </defs>`;
      const fireworks = [[7,16,-1.2],[113,5,-5.2]].map(([x,y,delay],index) => {
        const rays = Array.from({length:10},(_,i) => {
          const angle = i*Math.PI/5;
          const x1=(Math.cos(angle)*8).toFixed(2), y1=(Math.sin(angle)*8).toFixed(2);
          const x2=(Math.cos(angle)*16).toFixed(2), y2=(Math.sin(angle)*16).toFixed(2);
          return `<path d="M${x1} ${y1} ${x2} ${y2}" stroke="${colors[(i+index)%5]}"/><circle cx="${x2}" cy="${y2}" r=".8" fill="#fff4cf" stroke="none"/>`;
        }).join('');
        return `<g transform="translate(${x} ${y})"><g class="party-firework" style="animation-delay:${delay}s" fill="none" stroke-width="1.2" stroke-linecap="round">${rays}<path d="${star(0,0,3)}" fill="#fff3bd" stroke="none"/></g></g>`;
      }).join('');
      const confetti = Array.from({length:28},(_,i) => {
        const side = i%2 ? 1 : -1, x=60+side*(49+i%4*3), y=62-(i%7)*9;
        const shape = i%4 === 0 ? `<path d="${star(0,0,2.5)}"/>`
          : i%4 === 1 ? '<path d="M-2-3Q3-2 1 0T2 4" fill="none" stroke="currentColor" stroke-width="1.5"/>'
          : '<path d="M-1.5-2.5h3v5h-3Z"/>';
        return `<g transform="translate(${x} ${y})"><g class="party-confetti" style="--party-drift:${side*(4+i%4)}px;--party-twist:${side*(100+i*13)}deg;animation-delay:${-i*.31}s;color:${colors[i%5]}" fill="currentColor">${shape}</g></g>`;
      }).join('');
      const ribbons = [-1,1].map(side => `<g transform="translate(${side<0?16:104} 65) scale(${side} 1)"><g class="party-ribbon"><path d="M0 0C20-10 29 9 12 16S-1 38 18 43" fill="none" stroke="${url('party-gold')}" stroke-width="4"/><path d="M0-1C20-11 29 8 12 15S-1 37 18 42" fill="none" stroke="#fff0bd" stroke-width=".7"/><path d="M7-12C25-22 31-3 18 1S15 20 28 21" fill="none" stroke="${url('party-ribbon')}" stroke-width="2.5"/></g></g>`).join('');
      const poppers = [-1,1].map(side => `<g transform="translate(${side<0?9:111} 81) rotate(${side*24})"><g class="party-popper" style="animation-delay:${side<0?0:-4}s"><path d="M-7-10 7-10 4 10H-4Z" fill="${url('party-gold')}" stroke="#ffe7ab" stroke-width=".8"/><path d="M-6-5H6L5 0H-5ZM-4 5H4L3 9H-3Z" fill="${url('party-ribbon')}"/><ellipse cy="-10" rx="7" ry="2.5" fill="#352547" stroke="#ffdc8b" stroke-width="1.2"/><path d="M0-15V-24m-5 12-5-8m15 8 5-8" fill="none" stroke="#ffe6ac" stroke-width="1.3" class="party-popper-flash"/></g></g>`).join('');
      const gems = Array.from({length:9},(_,i) => `<path d="M${27+i*8} 34l2-2 2 2-2 2Z" fill="${colors[i%5]}" stroke="#fff4ce" stroke-width=".45"/>`).join('');
      const sequins = Array.from({length:18},(_,i) => {
        const x=i%2?94:26, y=44+Math.floor(i/2)*6;
        return `<path class="party-sparkle" style="animation-delay:${-i*.37}s" d="${star(x,y,i%3===0?2:1)}" fill="${colors[i%5]}"/>`;
      }).join('');
      return {
        sideColor: '#654086', shadowColor: '#251b3d',
        eyeHighlights: '<path d="M38 51h4v7h-4m58-7h4v7h-4" fill="#fff" opacity=".9"/>',
        back: defs + `<ellipse class="party-aura" cx="60" cy="62" rx="71" ry="75" fill="${url('party-aura')}"/>`
          + `<g class="party-orbit"><ellipse cx="60" cy="68" rx="59" ry="49" fill="none" stroke="#c19aee" stroke-width=".6" stroke-dasharray="1 7"/><path d="${star(1,68,3)}${star(119,68,3)}" fill="#ffe6a1"/></g>`
          + fireworks + ribbons + confetti,
        detail: `<g fill="${url('party-shell')}">${item.body}</g>`
          + `<g clip-path="${url('party-body')}"><path d="M20 28 74 28 20 90ZM100 28V108H64Z" fill="#e2b7ff" opacity=".1"/><path d="M20 28 46 47 100 28M20 108 41 86 100 108" fill="none" stroke="#e9bfff" stroke-width=".7" opacity=".35"/><g class="party-sheen"><path d="M-25 20H-4L64 115H43Z" fill="${url('party-glass')}"/></g></g>`
          + `<path d="M23 48V34q0-3 3-3h68q3 0 3 3v14M23 88v14q0 3 3 3h68q3 0 3-3V88" fill="none" stroke="${url('party-gold')}" stroke-width="2"/><path d="M27 46V37h19m47 57v7H74" fill="none" stroke="#fff3cf" stroke-width=".8"/>${sequins}`
          + `<path d="M21 92 36 86 60 103 84 86 99 92v14H21Z" fill="#281f46"/><path d="M23 92 36 88l18 15-20-6Zm74 0-13-4-18 15 20-6Z" fill="${url('party-gold')}"/><g class="party-bow"><path d="M60 99 47 92q-3 7 0 14l13-5 13 5q3-7 0-14Z" fill="${url('party-ribbon')}" stroke="#ffcced" stroke-width=".8"/><path d="m60 97 4 3-4 4-4-4Z" fill="${url('party-gold')}"/><path d="M49 95l7 4m15-4-7 4" stroke="#fff1da" stroke-width=".7"/></g>`
          + `<g class="party-edge-glow" fill="none" stroke="${url('party-gold')}" stroke-width="1.1" opacity=".8">${item.body}</g>`
          + `<g class="party-hat"><path d="M34 31 58-18Q60-22 62-18L86 31Q60 42 34 31Z" fill="${url('party-ribbon')}" stroke="${url('party-gold')}" stroke-width="1.4"/><g clip-path="${url('party-hat-clip')}"><path d="M29 21Q65 40 88 14M37 5Q62 23 79 1M47-10Q60 3 71-12" fill="none" stroke="${url('party-gold')}" stroke-width="5"/><path d="M37 29 59-17 61-14 47 32Z" fill="#fff" opacity=".25"/><g class="party-hat-shine"><path d="M20-25h8l51 65h-8Z" fill="#fff7db" opacity=".5"/></g></g><ellipse cx="60" cy="32" rx="27" ry="5" fill="${url('party-gold')}"/><path d="M34 32Q60 39 86 32" fill="none" stroke="#fff5cb" stroke-width="1"/>${gems}<g transform="translate(60 -20)"><g class="party-topper"><path d="M0-9 3-3 9 0 3 3 0 9-3 3-9 0-3-3Z" fill="${url('party-gold')}" stroke="#fff4c8" stroke-width=".8"/><path d="M0-9V9M-9 0H9" stroke="#fff4c8" stroke-width=".6"/><circle r="2" fill="#fff8e1"/></g></g></g>`
          + poppers + [[30,39],[90,42],[28,90],[92,87]].map(([x,y],i)=>`<path class="party-sparkle" style="animation-delay:${-i*1.3}s" d="${star(x,y,3)}" fill="#fff3cf"/>`).join(''),
      };
    }
    if (item.id === 'shop_balloon') return {
      sideOffset: 0, shadowOffset: 0, sideColor: '#cf4a81', shadowColor: '#cf4a81',
      detail: `<defs><radialGradient id="${id('balloon-gloss')}" cx=".32" cy=".24" r=".85"><stop stop-color="#ffb4d3"/><stop offset=".48" stop-color="#f576a4"/><stop offset="1" stop-color="#c73773"/></radialGradient></defs><g fill="${url('balloon-gloss')}">${item.body}</g>` +
        '<path d="M31 53q3-14 17-16" fill="none" stroke="#fff0f7" stroke-width="4" stroke-linecap="round" opacity=".85"/><ellipse cx="29" cy="62" rx="2" ry="3" fill="#fff0f7" opacity=".65"/>' + item.detail,
    };
    if (item.id === 'shop_loco') {
      const spiral = Array.from({length:97}, (_,i) => {
        const angle = i / 96 * Math.PI * 4.5;
        const radius = 1 + i / 96 * 15;
        return `${i ? 'L' : 'M'}${(Math.cos(angle)*radius).toFixed(2)} ${(Math.sin(angle)*radius).toFixed(2)}`;
      }).join(' ');
      return { eyes: '<g class="cubie-eyes">' + [43.5,101.5].map(x =>
        `<g transform="translate(${x} 61)"><path d="${spiral}" fill="none" stroke="#ffe82f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('') + '</g>' };
    }
    const sparkle = (x, y, delay, size = 4) => `<g transform="translate(${x} ${y})"><path class="custom-sparkle" style="animation-delay:${delay}s" d="M0 -${size} 1.3 -1.3 ${size} 0 1.3 1.3 0 ${size} -1.3 1.3 -${size} 0 -1.3 -1.3Z" fill="#f5ffed"/></g>`;
    // Animate independent accessories in their own coordinates. Body and face
    // geometry remains shared with Classic Cubie, including in tiny previews.
    const motion = (art, name, origin = '60px 68px', extra = '') =>
      `<g class="cubie-motion ${name}" style="transform-origin:${origin};${extra}">${art}</g>`;
    // Front and rear draw the SAME closed path at the SAME phase. Only the
    // front half is clipped; Cubie's body naturally occludes the rear layer.
    const orbit = (name, path, cy, color, width, angle = 0, upperFront = false, duration = 4.8) => {
      const ring = `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}"/>` +
        `<path class="cubie-motion cubie-ring-particles" style="animation-duration:${duration}s" d="${path}" pathLength="100" fill="none" stroke="#fff7d9" stroke-width="3" stroke-linecap="round"/>`;
      const group = half => `<g class="cubie-orbit-layer" data-orbit="${name}" data-half="${half}" transform="rotate(${angle} 60 ${cy})">` +
        (half === 'front' ? `<g clip-path="${url(name)}">${ring}</g>` : ring) + '</g>';
      return {
        back: group('back'),
        front: `<defs><clipPath id="${id(name)}"><rect x="-20" y="${upperFront ? -50 : cy}" width="160" height="${upperFront ? cy + 50 : 180}"/></clipPath></defs>` + group('front'),
      };
    };
    if (item.id === 'attack_core_event_lattice') {
      const rails = 'M27 41V35h66v66H27V41';
      const nodes = [27,40,53,67,80,93].flatMap((x,i) => [35,101].map((y,j) =>
        `<g class="cubie-motion lattice-node" style="animation-delay:${-(i+j*3)*.24}s"><circle cx="${x}" cy="${y}" r="3.6" fill="#62eaff" opacity=".22"/><rect x="${x-1.5}" y="${y-1.5}" width="3" height="3" rx=".5" fill="#d3fff6"/></g>`)).join('');
      const tiles = [[5,51,-.2],[105,73,-1.1]].map(([x,y,delay]) =>
        `<g transform="translate(${x} ${y})"><g class="cubie-motion lattice-tile" style="animation-delay:${delay}s"><path d="M0 0h12v12H0Z" fill="#254f79" stroke="#8affed" stroke-width="1.2"/><path d="M3 3h6v6H3Z" fill="#70dedf"/><path d="M0 0 3 3m9-3-3 3M0 12l3-3m9 3-3-3" stroke="#b5fff1" stroke-width=".7"/></g></g>`).join('');
      return { faceColor: '#effff6', sideColor: '#53537f', shadowColor: '#282b4c',
        detail: `<defs>${clip}<linearGradient id="${id('lattice-shell')}" x2=".8" y2="1"><stop stop-color="#bd9de0"/><stop offset=".35" stop-color="#8665b3"/><stop offset="1" stop-color="#444a80"/></linearGradient><linearGradient id="${id('lattice-scan')}" x2="0" y2="1"><stop stop-color="#82ffee" stop-opacity="0"/><stop offset=".85" stop-color="#82ffee" stop-opacity=".12"/><stop offset="1" stop-color="#bffff6" stop-opacity=".4"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('lattice-shell')}"/>` +
          `<path d="M28 43H92M28 55H92M28 67H92M28 79H92M28 91H92M39 36V100M51 36V100M63 36V100M75 36V100M87 36V100" fill="none" stroke="#a9d9ef" stroke-width=".6" opacity=".22"/><g class="cubie-motion lattice-scan"><rect x="24" y="15" width="72" height="18" fill="${url('lattice-scan')}"/><path d="M24 33H96" stroke="#b5fff1" stroke-width="1" opacity=".6"/></g><path d="${rails}" fill="none" stroke="#384c72" stroke-width="4" stroke-linejoin="round"/><path d="${rails}" fill="none" stroke="#8fcbe8" stroke-width="1.2"/><path class="cubie-motion lattice-current" d="${rails}" pathLength="100" fill="none" stroke="#b5fff1" stroke-width="2.2" stroke-dasharray="5 20" stroke-linecap="round"/>${nodes}<path d="M24 47V40q0-8 8-8h48M96 87v9q0 8-8 8H43" fill="none" stroke="#e6d8ff" stroke-width="1.2" opacity=".8"/></g>${tiles}` };
    }
    if (item.id === 'shop_arcade_cabinet') {
      return { sideOffset: 7, shadowOffset: 11, sideColor: '#4f345e', shadowColor: '#242338', faceColor: '#b9ffe7',
        detail: `<defs><linearGradient id="${id('cabinet-shell')}" x2="1" y2=".7"><stop stop-color="#ef93bc"/><stop offset=".24" stop-color="#b9568b"/><stop offset=".72" stop-color="#813f78"/><stop offset="1" stop-color="#452e58"/></linearGradient><linearGradient id="${id('cabinet-screen')}" x2=".6" y2="1"><stop stop-color="#244859"/><stop offset=".4" stop-color="#153242"/><stop offset="1" stop-color="#091e30"/></linearGradient><linearGradient id="${id('cabinet-deck')}" x2="0" y2="1"><stop stop-color="#7790b3"/><stop offset=".24" stop-color="#414e79"/><stop offset="1" stop-color="#202b4b"/></linearGradient><radialGradient id="${id('cabinet-button')}" cx=".3" cy=".2"><stop stop-color="#fff3bf"/><stop offset=".4" stop-color="#ffd56f"/><stop offset="1" stop-color="#b97131"/></radialGradient><clipPath id="${id('cabinet-screen-clip')}"><rect x="26" y="47" width="68" height="54" rx="7"/></clipPath></defs>` +
          `<g fill="${url('cabinet-shell')}">${item.body}</g><path d="M20 98V34l6-11h68M14 113v15h34" fill="none" stroke="#ffc7df" stroke-width="1.2" stroke-linecap="round"/><path d="M101 37v63M106 116v13H76" stroke="#301e42" stroke-width="2"/>` +
          `<path d="M24 23h72l4 16H20Z" fill="#1d2b46" stroke="#efb6cd" stroke-width="1.1"/><path d="M28 26h64l2 10H26Z" fill="#38556b"/><text x="60" y="34" text-anchor="middle" fill="#fff0b4" font-family="monospace" font-size="8" font-weight="bold" letter-spacing="2">CUBIE</text><path d="M32 25h56" stroke="#8effe5" stroke-width=".8"/>` +
          `<rect x="21" y="42" width="78" height="64" rx="9" fill="#192339" stroke="#f6b3d3" stroke-width="1"/><rect x="24" y="45" width="72" height="58" rx="8" fill="#528b9c"/><rect x="26" y="47" width="68" height="54" rx="7" fill="${url('cabinet-screen')}"/><g clip-path="${url('cabinet-screen-clip')}">` +
          Array.from({length:18},(_,i)=>`<path d="M26 ${49+i*3}H94" stroke="#b5ffe9" stroke-width=".35" opacity=".09"/>`).join('') +
          `<path d="M28 49H51L29 79Z" fill="#d6ffff" opacity=".07"/><path class="cubie-motion cabinet-scan" d="M26 48H94" stroke="#b1ffe5" stroke-width="1.5" opacity=".16"/></g><path d="M29 62v-8q0-4 4-4h12M91 89v5q0 4-4 4H77" fill="none" stroke="#8fcaca" stroke-width=".8" opacity=".7"/>` +
          `<path d="M16 106H104L110 116H10Z" fill="${url('cabinet-deck')}" stroke="#aeb5d5" stroke-width=".9"/><path d="M12 116h96v6H12Z" fill="#1e2847"/><path d="M15 117h90" stroke="#7de9da" stroke-width="1.2"/><ellipse cx="36" cy="112" rx="9" ry="2.7" fill="#17243c"/><g class="cubie-motion motion-sway" style="transform-origin:36px 112px;animation-duration:2.4s"><path d="M36 111v-8" stroke="#b7d9e7" stroke-width="2.5"/><circle cx="36" cy="102" r="4.5" fill="#64dbc8" stroke="#1b756f" stroke-width=".8"/><path d="M33 101q1-3 4-2" fill="none" stroke="#ddfff0" stroke-width="1.2" stroke-linecap="round"/></g>` +
          [70,84].map((x,i)=>`<ellipse cx="${x}" cy="112" rx="5" ry="3" fill="#152139"/><ellipse cx="${x}" cy="110.5" rx="4" ry="2.5" fill="${i?'#ec80ab':url('cabinet-button')}" stroke="${i?'#ffc7e3':'#fff1b4'}" stroke-width=".6"/>`).join('') +
          `<rect x="45" y="124" width="30" height="6" rx="1.4" fill="#18263e" stroke="#d79bbd" stroke-width=".7"/><path d="M51 127h11" stroke="#a9c1cf" stroke-width="1.4"/><circle class="cubie-motion motion-energy" cx="69" cy="127" r="1.4" fill="#a0ffe0"/><path d="M19 124h17m-17 3h17m48-3h17m-17 3h17" stroke="#583052" stroke-width="1"/>` };
    }
    if (item.id === 'shop_cloud' || item.id === 'shop_storm') {
      const storm = item.id === 'shop_storm';
      return { sideOffset: 3, shadowOffset: 6, sideColor: storm ? '#657899' : '#a8cce6', shadowColor: storm ? '#3c4964' : '#7299b7',
        detail: `<defs><linearGradient id="${id('cloud-body')}" x2=".2" y2="1"><stop stop-color="${storm ? '#c9d2ec' : '#fff'}"/><stop offset=".45" stop-color="${storm ? '#a0afce' : '#f0faff'}"/><stop offset="1" stop-color="${storm ? '#7183a7' : '#bfdff3'}"/></linearGradient></defs><g fill="${url('cloud-body')}">${item.body}</g>${item.detail}` };
    }
    if (item.id === 'bookworm') {
      return { sideOffset: 0, shadowOffset: 0, sideColor: 'transparent', shadowColor: 'transparent',
        back: `<g transform="translate(0 7)" fill="#795237">${item.body}</g><g transform="translate(0 3.5)" fill="#e6c38f">${item.body}</g><path d="M15 102v7m45-3v7m45-11v7" fill="none" stroke="#a87952" stroke-width="1"/>`,
        detail: item.detail };
    }
    if (item.id === 'chocolate') {
      const wrapperStart = item.detail.indexOf('<path d="M19 88');
      return { sideOffset: 5, shadowOffset: 9, sideColor: '#442518', shadowColor: '#2e1a13',
        detail: `<defs>${clip}</defs><g clip-path="${url('body')}">${item.detail.slice(0, wrapperStart)}</g><path d="M70 28Q67 39 79 39Q75 51 88 50Q87 61 100 59" fill="none" stroke="#b78053" stroke-width="1.5" stroke-linecap="round"/>${item.detail.slice(wrapperStart)}` };
    }
    if (item.id === 'shop_koi') {
      const fin = `<path d="M29 58Q7 52-2 77Q9 88 30 75Z" fill="#f2d1ad" stroke="#ba9c7d" stroke-width="1.1"/><path d="M27 62 3 77M27 66 8 81M27 70l-12 12" fill="none" stroke="#fff4dc" stroke-width="1"/>`;
      return { sideOffset: 2, shadowOffset: 4, sideColor: '#c7bd9b', shadowColor: '#807e69',
        back: `<g class="cubie-motion koi-fin" style="transform-origin:28px 65px">${fin}</g><g transform="translate(120 0) scale(-1 1)"><g class="cubie-motion koi-fin" style="transform-origin:28px 65px;animation-delay:-.7s">${fin}</g></g><g class="cubie-motion koi-tail" style="transform-origin:60px 103px"><path d="M53 101Q45 115 33 125L34 140 60 125 86 140 87 125Q75 115 67 101Z" fill="#f3d6b7" stroke="#bc9d7c" stroke-width="1.2"/><path d="M55 109 39 132M59 113l-7 15M65 109l16 23M61 113l7 15" stroke="#fff8e8" stroke-width="1.2"/><path d="M53 101h14l7 12-14 7-14-7Z" fill="#e67b4b"/></g>`,
        detail: `<defs>${clip}<linearGradient id="${id('koi-pearl')}" x2="1" y2=".2"><stop stop-color="#c8c1a5"/><stop offset=".35" stop-color="#fff9e5"/><stop offset=".7" stop-color="#f0e8cc"/><stop offset="1" stop-color="#c4b89a"/></linearGradient></defs><g clip-path="${url('body')}"><path d="M15 25h90v88H15Z" fill="${url('koi-pearl')}"/><path d="M34 29Q56 19 80 34L73 46Q58 52 43 42Z" fill="#e66a3c"/><path d="M18 57Q32 48 43 61L38 80 24 82Z" fill="#ed8051"/><path d="M83 64Q103 60 102 83L85 97 74 84Z" fill="#e56338"/><path d="M45 94Q56 87 67 98L71 113H49Z" fill="#ed7b43"/><path d="M29 41 38 38 44 46 34 51ZM82 53l14-6 5 12-10 8ZM31 84l12-4 6 10-8 6Z" fill="#394b50"/><path d="M28 60Q24 42 43 34M85 40q10 12 7 23" fill="none" stroke="#fffdf0" stroke-width="1.5"/><path d="M49 54q10-5 20 0M47 61q12-5 24 0M47 68q13-5 26 0" fill="none" stroke="#b8ab8a" stroke-width=".6" opacity=".4"/></g><path d="M34 39Q20 28 16 37M86 39q14-11 18-2" fill="none" stroke="#e7d5af" stroke-width="1.8" stroke-linecap="round"/>` };
    }
    if (item.id === 'merciful') {
      return { sideColor: '#bd709c', faceColor: '#8e4169',
        eyes: '<g class="cubie-eyes" fill="none" stroke="#8e4169" stroke-width="6" stroke-linecap="round"><path d="M34 63q10-17 20 0M92 63q10-17 20 0"/></g>',
        detail: `<defs>${clip}<linearGradient id="${id('mercy')}" x2=".6" y2="1"><stop stop-color="#ffe8f3"/><stop offset=".5" stop-color="#f4b0d0"/><stop offset="1" stop-color="#d97faf"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('mercy')}"/><path d="M25 52V42q0-9 10-9h43" fill="none" stroke="#fff6f9" stroke-width="2"/><ellipse cx="30" cy="77" rx="8" ry="4" fill="#e97cab"/><ellipse cx="90" cy="77" rx="8" ry="4" fill="#e97cab"/><path d="M21 99q39-15 78 0v10H21Z" fill="#fff0e5"/></g>` +
          motion('<path d="M60 26C29 9 44-8 60 6 76-8 91 9 60 26Z" fill="#f28bb6" stroke="#ffe5ef" stroke-width="2"/><path d="M46 7q4-5 8-1" fill="none" stroke="#fff6f9" stroke-width="2" stroke-linecap="round"/>', 'motion-heart', '60px 12px') +
          '<path d="M58 99 41 91v16l17-5m4-3 17-8v16l-17-5" fill="#d883b2"/><circle cx="60" cy="101" r="4" fill="#ffe4ed"/>',
        back: motion('<path d="M22 76Q0 65 4 47q15 1 23 17M98 76q22-11 18-29-15 1-23 17" fill="#fff2ec" stroke="#efbfce" stroke-width="1.5"/>', 'motion-wing') };
    }
    if (item.id === 'speedrunner') {
      return { sideColor: '#287f91',
        back: motion('<path d="M15 53H-9m24 13H-1m15 14H-5" stroke="#b7f6f2" stroke-width="3" stroke-linecap="round"/>', 'motion-thrust'),
        detail: `<defs>${clip}<linearGradient id="${id('runner')}" x2=".8" y2="1"><stop stop-color="#bbffef"/><stop offset=".45" stop-color="#55c5d2"/><stop offset="1" stop-color="#277998"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('runner')}"/><path d="m85 29-14 22h10l-8 24 23-34H85l9-12Z" fill="#fff0aa"/><path d="M20 93h80v15H20Z" fill="#effaf1"/>${Array.from({length:8},(_,i)=>`<path d="M${20+i*10} ${i%2?100:93}h10v8h-10Z" fill="#255769"/>`).join('')}</g><path d="M19 38q41-10 82 0v7q-41-10-82 0Z" fill="#f6dc80"/><path d="m98 40 20 3-8 8 12 7-24-9" fill="#e5a858"/>` +
          '<rect x="54" y="-1" width="12" height="6" rx="2" fill="#f3d487"/><circle cx="60" cy="17" r="15" fill="#e7d394" stroke="#fff5ca" stroke-width="2"/><circle cx="60" cy="17" r="11" fill="#18485a"/><path d="M60 8v3m-9 6h3m15 0h-3m-6 9v-3" stroke="#b9f5eb" stroke-width="1.5"/>' +
          motion('<path d="M60 17v-7" stroke="#fff0a3" stroke-width="2" stroke-linecap="round"/>', 'motion-spin', '60px 17px', 'animation-duration:3s') + '<circle cx="60" cy="17" r="2" fill="#fff0a3"/>' };
    }
    if (item.id === 'golden_hand') {
      return { sideColor: '#a27422', shadowColor: '#342919',
        eyes: '<g class="cubie-eyes" fill="#694813"><path d="M58 99v10h7V99Zm27 0v10h7V99Z"/></g>',
        mouth: '<path class="cubie-smile" d="M67 118v5h17v-5" fill="none" stroke="#694813" stroke-width="4" stroke-linejoin="round"/>',
        detail: `<defs>${clip}<linearGradient id="${id('hand-gold')}" x2=".9" y2=".5"><stop stop-color="#8e5b15"/><stop offset=".17" stop-color="#f4cc66"/><stop offset=".36" stop-color="#fff3bb"/><stop offset=".55" stop-color="#dba83a"/><stop offset=".78" stop-color="#fff1a5"/><stop offset="1" stop-color="#b68020"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="0" y="-4" width="115" height="120" fill="${url('hand-gold')}"/><path d="M39 65V21q0-8 5-8m15 42V11q0-7 5-7m15 57V22q0-7 5-7m14 55V39q0-6 5-6M26 75 15 58" fill="none" stroke="#fff6c6" stroke-width="2" stroke-linecap="round"/><path d="M34 71q16-8 21 8m-14 9q19-13 44-5M46 96q12-8 32-5M53 48h-9m28-5h-9m28 9h-8m26 11h-8" fill="none" stroke="#a77524" stroke-width="1.3" opacity=".8"/><path d="M34 103h62v12H34Z" fill="#805522"/><path d="M35 104h60v6H35Z" fill="#f8d573"/><path d="m64 102 6 5-6 5-6-5Z" fill="#f795d9" stroke="#fff2c2"/></g>${sparkle(43,12,-.4,3)}${sparkle(84,76,-1.8,3)}` };
    }
    if (item.id === 'prismatic') {
      const outline = 'M35 28h50l15 15v50l-15 15H35L20 93V43Z';
      const inset = 'M38 35h44l11 11v44l-11 11H38L27 90V46Z';
      const facets = ['M35 28h50l-3 7H38Z', 'M85 28l15 15-7 3-11-11Z',
        'M100 43v50l-7-3V46Z', 'M100 93l-15 15-3-7 11-11Z',
        'M85 108H35l3-7h44Z', 'M35 108 20 93l7-3 11 11Z',
        'M20 93V43l7 3v44Z', 'M20 43l15-15 3 7-11 11Z'];
      const spectrum = ['#ff245b','#ff8a00','#ffec00','#24ff83','#00dfff','#5850ff','#ed35ff'];
      return { sideColor: 'transparent', shadowColor: 'transparent', sideOffset: 0, shadowOffset: 0,
        eyes: `<g class="cubie-eyes" fill="${url('prism-face')}" stroke="#f1fdff" stroke-width="1.15"><path d="m38 48 11 0 3 4v18l-3 4H38l-3-4V52Z"/><path d="m96 48 11 0 3 4v18l-3 4H96l-3-4V52Z"/><path d="M38 54v15m58-15v15" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M42 51h6m52 0h6" stroke="#a9eaff" stroke-width=".7"/></g>`,
        mouth: `<path class="cubie-smile" d="M52 90h9v7h23v-7h9v14H52Z" fill="${url('prism-face')}" stroke="#f1fdff" stroke-width="1.1"/>`,
        back: `<g transform="translate(6 7)" fill="none" stroke="#a9d9f3" stroke-width=".6" opacity=".25"><path d="${outline}"/><path d="M35 28 85 108M85 28 35 108" stroke-dasharray="1 4" opacity=".35"/></g>`,
        detail: `<defs>${clip}<linearGradient id="${id('prism-glass')}" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".12"/><stop offset=".25" stop-color="#d8f5ff" stop-opacity=".01"/><stop offset=".7" stop-color="#cde3ff" stop-opacity=".015"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient><linearGradient id="${id('prism-face')}" x2="1" y2=".4"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".23" stop-color="#c5edff" stop-opacity=".06"/><stop offset=".72" stop-color="#d7dcff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient><linearGradient id="${id('prism-bevel')}" x2=".8" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".2" stop-color="#c5efff" stop-opacity=".14"/><stop offset=".48" stop-color="#aaa5ff" stop-opacity=".04"/><stop offset=".75" stop-color="#d5faff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient><linearGradient id="${id('prism-spectrum')}" x2="1" y2="0">${spectrum.map((c,i)=>`<stop offset="${i/6}" stop-color="${c}" stop-opacity="1"/>`).join('')}</linearGradient></defs>` +
          `<g clip-path="${url('body')}"><path d="${outline}" fill="${url('prism-glass')}"/>${facets.map((d,i)=>`<path d="${d}" fill="${url('prism-bevel')}" opacity="${i%3 ? '.65' : '.95'}" stroke="#d6f5ff" stroke-opacity=".35" stroke-width=".4"/>`).join('')}<path d="${inset}" fill="none" stroke="${url('prism-spectrum')}" stroke-width="1.8"/><path d="M29 48 40 37h40M91 86l-11 13H40" fill="none" stroke="#fff" stroke-width=".65" opacity=".75"/><path d="M30 46 41 36 88 90 79 99Z" fill="#e7faff" opacity=".025"/><g class="prismatic-shine"><path d="M-63 20h7L44 120h-7Z" fill="${url('prism-spectrum')}" opacity=".8"/><path d="M-54 20h1.2L47 120h-1.2Z" fill="#fff" opacity=".65"/><path d="M-49 20h2L53 120h-2Z" fill="#c2eaff" opacity=".18"/></g><g transform="translate(120 136) scale(-1 -1)"><g class="prismatic-shine prismatic-reflection"><path d="M-65 20h4L39 120h-4Z" fill="${url('prism-spectrum')}" opacity=".65"/></g></g></g>` +
          `<path d="${outline}" fill="none" stroke="${url('prism-spectrum')}" stroke-width="2.8" opacity=".95"/><path d="${outline}" fill="none" stroke="#f3fdff" stroke-width=".8"/><path d="M35 29h49l14 14M21 46v44l14 16M87 105l11-12V78" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="M35 28 41 35M85 28l-3 7M100 93l-7-3M35 108l3-7" stroke="#fff" stroke-width=".8"/>${sparkle(35,28,-.3,3.5)}${sparkle(99,92,-2,2.7)}${sparkle(85,29,-1.1,1.7)}${sparkle(28,93,-3.1,1.5)}` };
    }
    if (item.id === 'shop_sprout') {
      const leaves = item.detail.slice(item.detail.indexOf('<g'));
      return { detail: leaves + `<defs><linearGradient id="${id('sprout-clay')}" x2="1" y2=".3"><stop stop-color="#ac634b"/><stop offset=".35" stop-color="#e3a37b"/><stop offset="1" stop-color="#a9634a"/></linearGradient></defs>` +
        `<path d="M20 94H108L102 124Q101 130 94 130H34Q27 130 26 124Z" fill="${url('sprout-clay')}" stroke="#955640" stroke-width="1.4"/>` +
        '<path d="M31 106 34 120q1 4 6 4" fill="none" stroke="#f1bc93" stroke-width="2.5" stroke-linecap="round"/>' +
        '<rect x="13" y="91" width="102" height="16" rx="7" fill="#ce8a67" stroke="#9f6048" stroke-width="1.4"/>' +
        '<ellipse cx="64" cy="93" rx="49" ry="6" fill="#edb18b"/><path d="M22 100q42 6 84 0" fill="none" stroke="#f3c5a1" stroke-width="2" stroke-linecap="round"/>' };
    }
    if (item.id === 'shop_camper') {
      return { back: `<defs><linearGradient id="${id('camp-pack')}" x2="1" y2="1"><stop stop-color="#dd955f"/><stop offset="1" stop-color="#80503e"/></linearGradient></defs>` +
        `<rect x="91" y="40" width="35" height="66" rx="12" fill="${url('camp-pack')}" stroke="#664637" stroke-width="2"/>` +
        '<path d="M99 42v61m18-60v58" stroke="#ebbc8c" stroke-width="3"/><rect x="104" y="64" width="23" height="25" rx="5" fill="#a56b49" stroke="#e4aa79"/><path d="M106 70h19" stroke="#f1c99d" stroke-width="2"/><rect x="88" y="30" width="39" height="15" rx="7" fill="#6c9c93" stroke="#426e66" stroke-width="1.5"/><path d="M99 31v13m17-13v13" stroke="#e9d9ab" stroke-width="3"/><rect x="8" y="59" width="13" height="35" rx="5" fill="#79a4a7" stroke="#446f76" stroke-width="1.5"/><path d="M11 57h7" stroke="#d8e0c5" stroke-width="4"/>',
        detail: `<defs>${clip}<linearGradient id="${id('camp-hat')}" x2=".7" y2="1"><stop stop-color="#f2d49b"/><stop offset=".55" stop-color="#c7a169"/><stop offset="1" stop-color="#a27f50"/></linearGradient></defs>` +
        `<g clip-path="${url('body')}"><path d="M20 41 34 43 38 87 47 96v12H20Zm80 0-14 2-4 44-9 9v12h27Z" fill="#65764a"/><path d="M26 45 31 86m63-41-5 41" stroke="#d6bf87" stroke-width="4"/><path d="M20 93h80v15H20Z" fill="#718051"/><rect x="24" y="96" width="21" height="10" rx="2" fill="#8e9b65" stroke="#d0ce9a"/><rect x="75" y="96" width="21" height="10" rx="2" fill="#8e9b65" stroke="#d0ce9a"/><path d="M25 99h19m32 0h19" stroke="#d6d3a4"/></g>` +
        '<path d="m29 88 20 1 11 9 11-9 20-1-16 15-15-4-15 4Z" fill="#e89b63"/><path d="m60 97-8 17 11-3 6 3-4-17" fill="#c7744d"/><rect x="56" y="96" width="9" height="8" rx="3" fill="#f4d58b"/>' +
        `<ellipse cx="60" cy="35" rx="49" ry="9" fill="#9c7e52" stroke="#e4c48b" stroke-width="1.5"/><path d="M29 32 34 12Q36 5 46 8l14 5 14-5q10-3 12 4l5 20Q60 42 29 32Z" fill="${url('camp-hat')}" stroke="#a88454" stroke-width="1.3"/>` +
        '<path d="M31 25q29 9 58 0l2 7q-31 10-62 0Z" fill="#65543e"/><rect x="54" y="27" width="13" height="8" rx="2" fill="#e6c780"/><path d="m57 32 3-3 4 3" fill="none" stroke="#74835b" stroke-width="1.5"/><path d="M40 12 59 17l20-6" fill="none" stroke="#ffe6b4" stroke-width="1.3"/>' };
    }
    if (item.id === 'shop_penguin') {
      const flipper = '<path d="M22 61Q-6 55 5 96q12-4 21-17Z" fill="#455e78" stroke="#8fa9bb" stroke-width="1.3"/>';
      return { back: '', detail: item.detail +
        motion(flipper, 'motion-paddle', '22px 62px') +
        '<g transform="translate(120 0) scale(-1 1)">' +
        motion(flipper, 'motion-paddle', '22px 62px') + '</g>' };
    }
    if (item.id === 'shop_aquarium') {
      return { detail: `<defs>${clip}<linearGradient id="${id('aquarium-water')}" x2=".7" y2="1"><stop stop-color="#bcf3ee" stop-opacity=".45"/><stop offset="1" stop-color="#3b98bc" stop-opacity=".35"/></linearGradient></defs>` +
        `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('aquarium-water')}"/>` +
        '<path d="M16 97C30 88 42 92 57 96S85 87 104 94v18H16Z" fill="#e7d2a6"/><path d="M22 101q19-5 37 0t38-3" fill="none" stroke="#f7e8c7" stroke-width="2" stroke-linecap="round"/>' +
        motion('<path d="M36 98Q34 85 37 70" fill="none" stroke="#3b826f" stroke-width="2.5" stroke-linecap="round"/><path d="M36 87Q23 85 27 76q10 0 9 11M37 79q13-2 12-12-11 1-12 12M37 72Q29 65 34 59q9 6 3 13M36 96q13-1 12-10-10 0-12 10" fill="#59aa83" stroke="#3b826f" stroke-width="1"/>', 'motion-sway', '36px 98px', 'animation-duration:5s') +
        motion('<g fill="#e7ffff" fill-opacity=".28" stroke="#d9fbff" stroke-width="1"><circle cx="86" cy="81" r="3.5"/><circle cx="82" cy="95" r="2"/><circle cx="88" cy="47" r="3"/></g>', 'motion-steam') +
        '<ellipse cx="49" cy="101" rx="4" ry="2" fill="#c6b78f"/><ellipse cx="76" cy="103" rx="3" ry="1.7" fill="#c6b78f"/></g>' +
        '<rect x="23" y="31" width="74" height="74" rx="11" fill="none" stroke="#d8faff" stroke-width="1.4" opacity=".8"/><path d="M28 51V43q0-7 8-7h8M86 36h3q4 0 4 6" fill="none" stroke="#efffff" stroke-width="2.5" stroke-linecap="round"/>' };
    }
    if (item.id === 'creeper') {
      const pixels = Array.from({length: 8}, (_, row) => Array.from({length: 8}, (_, col) => {
        const colors = ['#86cb64', '#58a54a', '#6fbb53', '#a4d77b', '#438b43'];
        return `<rect x="${20+col*10}" y="${28+row*10}" width="10" height="10" fill="${colors[(row*7+col*3+row*col)%5]}"/>`;
      }).join('')).join('');
      return { detail:`<defs>${clip}</defs><g clip-path="${url('body')}">${pixels}</g>`, faceColor:'#142e1a',
        eyes:'<g class="cubie-eyes" fill="#142e1a"><rect x="31" y="45" width="25" height="25"/><rect x="90" y="45" width="25" height="25"/></g>',
        mouth:'<path class="cubie-smile" d="M61 70h24v13h13v36H84v-15H62v15H48V83h13Z" fill="#142e1a"/>' };
    }
    if (item.id === 'tetris') {
      const tiles = [[20,28],[60,28],[20,68],[60,68]].map(([x,y]) =>
        `<rect x="${x+1}" y="${y+1}" width="38" height="38" rx="1" fill="#ffdb56" stroke="#bd8e20" stroke-width="1.5"/><path d="M${x+4} ${y+34}V${y+4}h30" fill="none" stroke="#fff3ae" stroke-width="3"/><path d="M${x+36} ${y+6}v30H${x+6}" fill="none" stroke="#e2aa29" stroke-width="3"/>`).join('');
      return { sideColor:'#c28e22', detail:tiles };
    }
    if (item.id === 'shop_cyber') return { sideColor:'#292546', faceColor:'#c1fff5',
      back:'<rect x="10" y="49" width="13" height="35" rx="5" fill="#243550" stroke="#77e8e2" stroke-width="1.5"/><rect x="97" y="49" width="17" height="35" rx="5" fill="#243550" stroke="#e7a0ef" stroke-width="1.5"/>',
      detail:`<defs><linearGradient id="${id('cyber-mask')}" x2="1" y2="1"><stop stop-color="#334b66"/><stop offset=".55" stop-color="#152238"/><stop offset="1" stop-color="#4b2f5c"/></linearGradient></defs><path d="M23 43Q60 24 97 43v43q0 14-37 23-37-9-37-23Z" fill="${url('cyber-mask')}" stroke="#8dd9e2" stroke-width="1.5"/>` +
        '<path d="M26 44 37 24l13 12m44 8L83 24 70 36" fill="#384a68" stroke="#cea3ef" stroke-width="1.5"/><path d="m32 40 6-9 5 6m45 3-6-9-5 6" fill="#7de9df"/><path d="M28 47v25m64-25v25" stroke="#72e8e5" stroke-width="2" stroke-linecap="round"/><path d="M30 87h10m40 0h10M33 92h7m40 0h7" stroke="#eaa4e9" stroke-width="2" stroke-linecap="round"/><path d="M51 101h18" stroke="#77d9df" stroke-width="2"/>' +
        motion('<circle cx="16" cy="58" r="2" fill="#adfff0"/><circle cx="106" cy="58" r="2" fill="#ffc2ef"/>', 'motion-energy'),
      eyes:'<g class="cubie-eyes" fill="none" stroke="#c3fff2" stroke-width="5" stroke-linecap="round"><path d="M35 63q10-16 20 0M91 63q10-16 20 0"/></g>',
      mouth:'<path class="cubie-smile" d="M59 91q13 17 26 0" fill="none" stroke="#c3fff2" stroke-width="4" stroke-linecap="round"/>' };
    if (item.id === 'shop_matrix') {
      const symbols = ['0', '1', '7', '+', '∑', '9', '⊕', '3'];
      const columns = Array.from({ length: 8 }, (_, column) => {
        const glyphs = Array.from({ length: 24 }, (_, row) => {
          const phase = row % 8;
          const color = phase === 7 ? '#bbffd0' : '#29ec78';
          return `<text x="${26 + column * 9.5}" y="${-68 + row * 12}" fill="${color}" opacity="${.2 + phase * .1}">${symbols[(phase * 3 + column * 5) % symbols.length]}</text>`;
        }).join('');
        return `<g class="matrix-code-column" style="animation-duration:${2.8 + column * .23}s;animation-delay:${-column * .63}s">${glyphs}</g>`;
      }).join('');
      return { sideColor: '#0b2116', faceColor: '#ffffff', detail:
        `<defs>${clip}</defs><g clip-path="${url('body')}" font-family="monospace" font-size="8" text-anchor="middle">${columns}</g>` +
        '<rect x="21" y="29" width="78" height="78" rx="13" fill="none" stroke="#267749" stroke-width=".8"/>' };
    }
    if (item.id === 'shop_honey') {
      const cells = Array.from({ length: 7 }, (_, row) =>
        Array.from({ length: 7 }, (_, column) => {
          const x = 11.34 + column * 17.32 + (row % 2) * 8.66;
          const y = 23 + row * 15;
          const color = ['#f6c653', '#efb438', '#f9cd65'][(row + column) % 3];
          return `<path d="M${x} ${y-10}l8.66 5v10l-8.66 5-8.66-5V${y-5}Z" fill="${color}" stroke="#b87925" stroke-width="1.6"/>`;
        }).join('')).join('');
      return { detail: `<defs>${clip}</defs><g clip-path="${url('body')}">${cells}</g>` };
    }
    if (item.id === 'forever_friend') {
      const heart = 'M0 9C-24-4-16-23 0-12C16-23 24-4 0 9Z';
      const jewel = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="${heart}" fill="${url('friend-ruby')}" stroke="#ffe5ae" stroke-width="1.4"/><path d="M0-12-12-13-8-3 0 9 8-3 12-13Z" fill="#ffb2d5" opacity=".55"/><path d="m0-12-8 9h16Z" fill="#fff0ef" opacity=".7"/><path d="M-12-12-15-7" stroke="#fff8f0" stroke-width="2" stroke-linecap="round"/></g>`;
      const wing = `<path d="M32 86C0 81-16 47-9 4Q4 24 15 30L13 8Q36 27 42 61Z" fill="${url('friend-feather')}" stroke="#74bba8" stroke-width="1.1"/>` +
        Array.from({ length: 6 }, (_, i) => {
          const x = -8 + i * 5, y = 12 + i * 7;
          return `<path d="M${x} ${y}Q${x+1} ${y+32} 32 ${84-i*3}Q${17+i*2} ${62-i*3} ${x+8} ${y+8}Z" fill="${url('friend-feather')}" stroke="#7bbba9" stroke-width=".7"/><path d="M${x+3} ${y+10}Q${x+8} ${y+30} 30 ${79-i*3}" fill="none" stroke="#f1fff3" stroke-width=".8"/>`;
        }).join('') + `<path d="M17 43Q33 51 35 78" fill="none" stroke="${url('friend-gold')}" stroke-width="4"/><circle cx="23" cy="53" r="3" fill="#eafded" stroke="#c7a05c"/>`;
      const feathers = `<g>${motion(wing, 'motion-wing', '34px 77px', 'animation-duration:4.8s')}</g><g transform="translate(120 0) scale(-1 1)">${motion(wing, 'motion-wing', '34px 77px', 'animation-duration:4.8s')}</g>`;
      const motes = [[-5,57,.65],[114,35,.5],[8,98,.4],[104,102,.55]].map(([x,y,s],i) => `<g transform="translate(${x} ${y})">${motion(jewel(0,0,s), 'motion-hover', '0px 0px', `animation-delay:${-i*1.2}s;animation-duration:5s`)}</g>`).join('');
      return { faceColor: '#173e39', sideColor: '#257963', shadowColor: '#152e2d',
        back: `<defs><linearGradient id="${id('friend-feather')}" x2=".8" y2="1"><stop stop-color="#fffce3"/><stop offset=".35" stop-color="#e6fff0"/><stop offset=".7" stop-color="#8fd6bc"/><stop offset="1" stop-color="#367f7a"/></linearGradient><linearGradient id="${id('friend-gold')}" x2=".6" y2="1"><stop stop-color="#fff9cd"/><stop offset=".25" stop-color="#ebca79"/><stop offset=".5" stop-color="#fff1b1"/><stop offset=".73" stop-color="#b5833e"/><stop offset="1" stop-color="#f6d595"/></linearGradient><linearGradient id="${id('friend-ruby')}" x2=".7" y2="1"><stop stop-color="#ffd5e8"/><stop offset=".3" stop-color="#f67fad"/><stop offset=".7" stop-color="#bd3d83"/><stop offset="1" stop-color="#6c2e6a"/></linearGradient><radialGradient id="${id('friend-aura')}"><stop offset=".25" stop-color="#b8ffe0" stop-opacity=".25"/><stop offset="1" stop-color="#75e7b9" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="58" rx="77" ry="76" fill="${url('friend-aura')}"/><ellipse cx="60" cy="25" rx="32" ry="10" fill="none" stroke="${url('friend-gold')}" stroke-width="1.5" opacity=".7"/>${feathers}${motes}`,
        detail: `<defs>${clip}<linearGradient id="${id('friend-shell')}" x2=".85" y2="1"><stop stop-color="#e5ffe9"/><stop offset=".22" stop-color="#a4eccc"/><stop offset=".6" stop-color="#60bca0"/><stop offset="1" stop-color="#287e72"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('friend-shell')}"/><path d="M25 57V43q0-10 10-10h47M95 75v20q0 8-9 8H41" fill="none" stroke="#ecffe1" stroke-width="1.4" opacity=".8"/><path d="M28 87q5-5 9 0m46 0q5-5 9 0" fill="none" stroke="#ffc4d1" stroke-width="4" stroke-linecap="round"/><path d="M20 95Q40 87 60 100Q80 87 100 95v15H20Z" fill="${url('friend-gold')}"/><path d="M23 98q18-7 37 7 19-14 37-7" fill="none" stroke="#fff3ce" stroke-width="1"/></g>` +
          `<path d="M25 35 20 10 40 23 46 8 60 20 74 8 80 23 100 10 95 35Z" fill="${url('friend-gold')}" stroke="#956d39" stroke-width="1"/><path d="m27 28-3-12 16 12 7-14 13 13 13-13 7 14 16-12-3 12" fill="none" stroke="#fff6cc" stroke-width="1.2"/><path d="M25 32q35-8 70 0v7q-35-8-70 0Z" fill="${url('friend-gold')}" stroke="#a67c40" stroke-width=".7"/>` +
          [31,42,78,89].map(x => `<circle cx="${x}" cy="33" r="2" fill="#ebfff0" stroke="#9d773f" stroke-width=".7"/>`).join('') +
          motion(jewel(60,20,.85), 'motion-heart', '60px 20px', 'animation-duration:3.6s') + jewel(60,100,.45) +
          `<path d="M29 43q7-5 12-3m38 0q5-2 12 3" fill="none" stroke="#ebffe9" stroke-width="1" opacity=".8"/>${sparkle(23,13,-.7,3)}${sparkle(93,33,-2.1,3)}${sparkle(35,101,-1.3,2)}` };
    }
    if (item.id === 'attack_pumpkin_rotating_rings') {
      const blue = orbit('blue-ring', 'M8 40Q60 1 112 40Q60 79 8 40Z', 40, '#70d8f4', 5, 0, true, 5.4);
      const orange = orbit('orange-ring', 'M8 78Q60 123 112 78Q60 33 8 78Z', 78, '#ffb262', 5);
      return { back: blue.back + orange.back, detail: blue.front + orange.front + '<path d="m60 10 9 12-9 12-9-12Z" fill="#ffe4a0"/>' };
    }
    if (item.id === 'attack_core_accretion_sweep') {
      const ring = orbit('accretion-ring', 'M115 70A55 24 0 1 1 5 70A55 24 0 1 1 115 70Z', 70, '#f4ba8e', 6, -15);
      return { back: ring.back, detail: ring.front + '<path d="M20 39Q60 4 100 39" fill="none" stroke="#dfe5ff" stroke-width="4"/><path d="m60 8 6 11-6 11-6-11Z" fill="#ffdfa5"/>' };
    }
    if (item.id === 'phantom_emperor') {
      const base = animatedArt({ ...item, id: 'phantom_king' }, uid);
      const sigils = Array.from({length: 12}, (_, i) => `<g transform="rotate(${i*30} 60 68)"><path d="m60 5 3 5-3 5-3-5Z" fill="#d8ffb7"/><path d="M57 19h6" stroke="#bb89ff"/></g>`).join('');
      const embers = Array.from({length: 16}, (_, i) => `<g transform="translate(${7+i*7} ${103-i%4*17})"><circle class="emperor-ember" style="animation-delay:${-i*.31}s" r="${1+i%3*.4}" fill="${i%2 ? '#ddabff' : '#c9ff90'}"/></g>`).join('');
      return { ...base,
        back: base.back + `<g class="emperor-corona" fill="none" stroke="#ba9aff" stroke-width="1.4"><path d="M19 96C-5 85 4 56-3 36Q18 44 14 65M101 96c24-11 15-40 22-60-21 8-17 29-17 29"/><path d="M10 89Q-6 67 5 49M110 89q16-22 5-40" stroke="#caffc1" stroke-width="2.5"/></g><g class="emperor-seal" fill="none" stroke="#a9fba5"><circle cx="60" cy="68" r="61" stroke-opacity=".35"/><circle cx="60" cy="68" r="55" stroke-dasharray="19 5 2 5"/>${sigils}</g><g class="emperor-mantle"><path d="M30 40Q2 47 2 109L22 101 32 121 60 105 88 121 98 101 118 109Q118 47 90 40Z" fill="#28183f" stroke="#af85e9" stroke-width="1.3"/><path d="M26 51Q8 75 12 100M94 51q18 24 14 49" fill="none" stroke="#98e3ad" stroke-width="2"/></g>` + embers,
        detail: base.detail + `<defs><linearGradient id="${id('emperor-gold')}" x2=".7" y2="1"><stop stop-color="#fff9cb"/><stop offset=".4" stop-color="#e6b76a"/><stop offset=".7" stop-color="#8e513c"/><stop offset="1" stop-color="#ffe3a1"/></linearGradient></defs><g class="emperor-crown"><path d="m34 25-6-22 17 11L60-4l15 18L92 3l-6 22-26 5Z" fill="${url('emperor-gold')}" stroke="#fff2bf"/><path d="m38 19 7-5 15 9 15-9 7 5M35 25h50" fill="none" stroke="#6f3b60"/><path d="m60 4 5 9-5 8-5-8Z" fill="#a3ffbd" stroke="#f0ffdc"/>${sparkle(30,5,-.3,4)}${sparkle(88,5,-1.5,4)}</g><path d="m26 94 10-5 8 12 16-6 16 6 8-12 10 5" fill="none" stroke="#d9ffbc" stroke-width="1.6"/>${embers}<g class="emperor-soul-ring" fill="none"><ellipse cx="60" cy="107" rx="57" ry="11" stroke="#9470cf" stroke-width="4" opacity=".4"/><ellipse cx="60" cy="107" rx="57" ry="11" stroke="#ccffac" stroke-width="1.5" stroke-dasharray="14 8 2 8"/></g>`,
      };
    }
    if (['living_grimoire', 'tempest_seraph', 'celestial_forge', 'abyssal_leviathan'].includes(item.id)) {
      const palette = {
        living_grimoire: ['#d1b9ff','#6b4c9f','#251d48','#ffe9a8'],
        tempest_seraph: ['#d4faff','#438cc9','#192d65','#b4f7ff'],
        celestial_forge: ['#ffe7ac','#c37845','#442440','#ffdc85'],
        abyssal_leviathan: ['#a3fff0','#25839c','#112d56','#7bffe0'],
      }[item.id];
      const [light,mid,dark,glow] = palette;
      const defs = `<defs>${clip}<linearGradient id="${id('relic-shell')}" x2=".8" y2="1"><stop stop-color="${light}"/><stop offset=".3" stop-color="${mid}"/><stop offset=".75" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><linearGradient id="${id('relic-metal')}" x2=".5" y2="1"><stop stop-color="#fff7dc"/><stop offset=".45" stop-color="${glow}"/><stop offset=".7" stop-color="${mid}"/><stop offset="1" stop-color="#fff7dc"/></linearGradient></defs>`;
      let back = '', ornament = '';
      if (item.id === 'living_grimoire') {
        // The face is the cover: page edges sit behind its right and bottom edges.
        back = `<path d="M26 32h76q7 0 7 7v70q0 7-8 7H28Z" fill="#32223d" stroke="#c5a46d" stroke-width="1.5"/><path d="M97 34h8v73H30v-5h67Z" fill="#f7e2b0"/><path d="M100 39v65H34m69-62v65H36" fill="none" stroke="#ba9d77" stroke-width=".8"/><g class="grimoire-glyphs" fill="none" stroke="#dfbcff" stroke-width="1.4"><path d="m12 32 4 7-4 7-4-7Zm99-20 5 8-5 8-5-8ZM5 81h12m-6-6v12M108 83l7 7-7 7"/></g>`;
        ornament = `<rect x="21" y="29" width="78" height="78" rx="8" fill="none" stroke="#e1c18c" stroke-width="2"/><rect x="37" y="35" width="55" height="66" rx="5" fill="none" stroke="#ab8a66" stroke-width=".8"/><path d="M22 30h12v75H22Z" fill="#30213f"/><path d="M25 32v70M32 32v70M22 42h12M22 52h12M22 84h12M22 94h12" stroke="#dfbb80" stroke-width="1.4"/><path d="m39 36 10 0-10 10Zm53 0-10 0 10 10ZM39 100h10l-10-10Zm53 0H82l10-10Z" fill="${url('relic-metal')}"/><g class="grimoire-glyphs" fill="none" stroke="#edccff"><path d="m60 32 5 6-5 6-5-6Zm-11 64h30m-23-4 4-4 4 4m-4-4v10"/></g><path d="M97 60h8v16h-8Z" fill="${url('relic-metal')}" stroke="#fff0c4"/><circle cx="101" cy="68" r="2" fill="#9e72d1"/><g class="grimoire-ribbon"><path d="M81 105v20l6-5 6 5v-20" fill="#bf7198" stroke="#efb4cb"/><path d="M87 107v10" stroke="#f8d1c8"/></g>`;
      } else if (item.id === 'tempest_seraph') {
        back = [-1,1].map(side => `<g transform="translate(${side<0 ? 120 : 0} 0) scale(${side} 1)"><g class="tempest-wing"><path d="M29 84C2 68-8 37 5 5L19 36 22 12 34 43 43 27 47 65Z" fill="${url('relic-metal')}" stroke="#dbfaff"/><path d="M8 23 28 64 36 48M16 53l13 23" fill="none" stroke="#498bb7" stroke-width="2"/></g></g>`).join('') + `<g class="tempest-bolt" fill="none" stroke="#e3ffff" stroke-width="2"><path d="m9 26 8 13-10 15 10 11-5 21M111 26l-8 13 10 15-10 11 5 21"/></g>`;
        ornament = `<ellipse class="emperor-soul-ring" cx="60" cy="13" rx="27" ry="8" fill="none" stroke="${glow}" stroke-width="2" stroke-dasharray="28 5"/><path d="m21 94 17-6 22 12 22-12 17 6-17 12-22-7-22 7Z" fill="${url('relic-metal')}"/><path d="m58 29-8 13h9l-2 11 14-17H60l3-7Z" fill="#edffff"/>`;
      } else if (item.id === 'celestial_forge') {
        back = `<g class="forge-gear" fill="none" stroke="${glow}"><circle cx="60" cy="68" r="56" stroke-width="6" stroke-dasharray="12 6"/><circle cx="60" cy="68" r="48" stroke-width="1.5"/>${Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45} 60 68)" d="M60 10v14m-4-9h8" stroke-width="2"/>`).join('')}</g><g class="forge-plume"><path d="M28 41Q4 20 17 5q-2 20 22 16L60 0l21 21q24 4 22-16 13 15-11 36Z" fill="#ffb55b" opacity=".75"/><path d="M40 30 60 8 80 30" fill="#fff5b6"/></g>`;
        ornament = `<path d="M22 31 38 29l-6 24-10 4M98 31l-16-2 6 24 10 4M22 84l17 5 21 14 21-14 17-5v19H22Z" fill="${url('relic-metal')}" stroke="#ffe7b3"/><path d="m60 86 9 9-9 10-9-10Z" fill="#ff8d45" stroke="#fff8c4"/><g class="relic-breathe"><path d="m60 89 4 6-4 5-4-5Z" fill="#fff7ce"/></g>`;
      } else {
        back = `<g class="leviathan-fins"><path d="M29 43Q5 23-3 46L9 51-2 64l16 3-5 18 23-9M91 43q24-20 32 3l-12 5 11 13-16 3 5 18-23-9" fill="${url('relic-metal')}" stroke="#9fffea"/><path d="M11 47 26 61 14 74M109 47 94 61l12 13" fill="none" stroke="#237d94" stroke-width="1.5"/></g><g class="leviathan-tail"><path d="M76 96q35 12 36-4l-12-9 20-5-2 25q-16 28-55 7Z" fill="${url('relic-shell')}" stroke="#91f5de"/></g><path d="M60 30Q39 6 65 6q17 1 11 14" fill="none" stroke="#66b8b9" stroke-width="3"/><circle class="relic-breathe" cx="75" cy="20" r="6" fill="#caffce"/>`;
        ornament = `<path d="M23 88q9-9 18 0t19 0 19 0 18 0M25 97q8-8 16 0t19 0 19 0 16 0" fill="none" stroke="#9dfbe4" stroke-width="1.5"/>` + [29,91].map(x=>`<g class="relic-breathe" fill="#c7ffdf"><circle cx="${x}" cy="43" r="2"/><circle cx="${x}" cy="80" r="2"/></g>`).join('');
      }
      const motes = Array.from({length: 10}, (_, i) => `<g transform="translate(${i%2 ? 108+i%3*4 : 8-i%3*4} ${30+i*8})"><circle class="relic-drift" style="animation-delay:${-i*.47}s" r="${.8+i%3*.45}" fill="${glow}"/></g>`).join('');
      back += motes;
      if (item.id === 'tempest_seraph') {
        back += [-1,1].map(side => `<g transform="translate(${side<0 ? 120 : 0} 0) scale(${side} 1)"><g class="tempest-wing" fill="none" stroke="#f2ffff" stroke-width=".9"><path d="M7 13 23 54 29 69M22 24l10 31 4 12M34 42l7 17M12 45l11 18M17 64l9 9"/><path class="tempest-bolt" d="M2 32 13 39 9 47 19 54 14 61" stroke-width="2"/></g></g>`).join('');
        ornament += `<path d="m23 34 15 3-8 15M97 34l-15 3 8 15" fill="none" stroke="#cdf6ff" stroke-width="1.5"/><g class="relic-breathe"><path d="m31 93 7-2 22 12 22-12 7 2-7 5-22 11-22-11Z" fill="#e0ffff" opacity=".6"/></g>`;
      } else if (item.id === 'celestial_forge') {
        back += `<g class="forge-inner-gear" fill="none" stroke="#d98553"><circle cx="60" cy="68" r="62" stroke-width="2" stroke-dasharray="8 18"/><circle cx="60" cy="68" r="51" stroke-width="2" stroke-dasharray="2 7"/></g>`;
        ornament += `<g class="forge-veins" fill="none" stroke="#ffe69b" stroke-width="1.4"><path d="m24 41 9 11-6 10 7 13-7 12M96 41l-9 11 6 10-7 13 7 12"/></g><g fill="#fff1c9">${[27,93].map(x=>`<circle cx="${x}" cy="34" r="1.6"/><circle cx="${x}" cy="98" r="1.6"/>`).join('')}</g>`;
      } else if (item.id === 'abyssal_leviathan') {
        back += `<g class="leviathan-fins" fill="none" stroke="#b6ffe4" stroke-width=".8"><path d="M1 46 25 61 8 64M12 77l13-16M119 46 95 61l17 3M108 77 95 61"/></g>`;
        ornament += `<g clip-path="${url('body')}" class="leviathan-caustics" fill="none" stroke="#83f8dd" stroke-width=".8" opacity=".45"><path d="M16 39q12-12 23 0t23 0 23 0 23 0M15 97q12-12 23 0t23 0 23 0 23 0M25 28q-10 11 0 22t0 22 0 22M94 28q-10 11 0 22t0 22 0 22"/></g><path d="M36 30q24-8 48 0" fill="none" stroke="#c2fff0" stroke-width="2"/>`;
      }
      return { faceColor: '#efffdf', sideColor: item.id === 'living_grimoire' ? '#c4ac84' : dark, shadowColor: dark, sideOffset: item.id === 'living_grimoire' ? 7 : 13, shadowOffset: item.id === 'living_grimoire' ? 13 : 25, back: defs + back,
        detail: `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('relic-shell')}"/><path d="M24 48V39q0-7 7-7h53M96 83v14q0 7-7 7H35" fill="none" stroke="${light}" stroke-width="1.3"/><g class="empyrorite-sheen"><path d="m-45 18 16-5 65 110H20Z" fill="#fff" opacity=".18"/></g></g>${ornament}${sparkle(22,34,-.5)}${sparkle(96,96,-1.8)}${sparkle(90,20,-2.4,3)}` };
    }
    if (item.id === 'phantom_king') {
      const flame = (x, y, i) => `<g transform="translate(${x} ${y})"><g class="phantom-flame" style="animation-delay:${-i*.41}s;animation-duration:${2.2+i%3*.4}s"><path d="M0 12C-15 3-12-9-5-18Q-7-5 0-3C7-11 1-22 8-32C6-16 21-8 11 7Z" fill="${url(i%2 ? 'phantom-purple' : 'phantom-green')}"/><path d="M0 10Q-7 1-2-8Q-1 1 4-4Q11 3 0 10Z" fill="${i%2 ? '#edbaff' : '#d2ff96'}" opacity=".9"/></g></g>`;
      const fire = [[14,77],[105,79],[24,43],[94,43],[43,28],[73,27],[59,21]].map(([x,y],i)=>flame(x,y,i)).join('');
      const ghosts = [
        ['M-4 60C0 9 114 6 126 63C131 120 1 128 -4 60Z', 12.7, -2.1],
        ['M116 25C149 81 51 141 7 101C-22 51 74-11 116 25Z', 16.3, -8.2],
        ['M7 22C56-13 141 56 115 107C70 143-25 66 7 22Z', 19.1, -13.5],
      ].map(([path,duration,delay],i)=>`<g class="phantom-ghost-orbit" style="offset-path:path('${path}');animation-duration:${duration}s;animation-delay:${delay}s"><g class="phantom-ghost-bob" style="animation-delay:${-i*.7}s"><path d="M-8 7V-3C-8-15 8-15 8-3V7L4 4 1 8-3 4-8 7Z" fill="${url('phantom-ghost')}" stroke="${i%2 ? '#cf9bff' : '#b9f8cf'}" stroke-width=".8"/><path d="M-4-4h2v4h-2M2-4h2v4H2" fill="#42315c"/><ellipse cx="0" cy="3" rx="1.5" ry="2" fill="#674a7a"/><path d="M-6-4Q-6-10-1-10" fill="none" stroke="#fff" stroke-width=".8"/></g></g>`).join('');
      return { faceColor: '#fff597',
        back: `<defs><linearGradient id="${id('phantom-green')}" x2=".2" y2="1"><stop stop-color="#e1ff8e"/><stop offset=".4" stop-color="#75f367"/><stop offset="1" stop-color="#117e63" stop-opacity=".35"/></linearGradient><linearGradient id="${id('phantom-purple')}" x2=".2" y2="1"><stop stop-color="#f7c1ff"/><stop offset=".45" stop-color="#b064ff"/><stop offset="1" stop-color="#59279b" stop-opacity=".4"/></linearGradient><linearGradient id="${id('phantom-ghost')}" x2=".3" y2="1"><stop stop-color="#fffef1"/><stop offset=".55" stop-color="#d5e4ed"/><stop offset="1" stop-color="#c1a6ed" stop-opacity=".35"/></linearGradient><radialGradient id="${id('phantom-aura')}"><stop offset=".4" stop-color="#7a4eb4" stop-opacity="0"/><stop offset=".7" stop-color="#6bcb80" stop-opacity=".2"/><stop offset="1" stop-color="#a866d9" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="65" rx="65" ry="63" fill="${url('phantom-aura')}"/>${fire}${ghosts}`,
        detail: `<defs>${clip}<linearGradient id="${id('phantom-pumpkin')}" x2=".8" y2="1"><stop stop-color="#ffd277"/><stop offset=".3" stop-color="#ef8a2c"/><stop offset=".7" stop-color="#be4e22"/><stop offset="1" stop-color="#6d293c"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="15" y="25" width="90" height="86" fill="${url('phantom-pumpkin')}"/><path d="M43 32C27 48 27 90 44 103M77 32c16 16 16 58-1 71" fill="none" stroke="#8c3529" stroke-width="3"/><path d="M39 37Q24 64 37 91M80 38Q94 62 84 87" fill="none" stroke="#ffd585" stroke-width="1.3"/><path d="M25 89Q60 115 96 89" fill="none" stroke="#8e3a35" stroke-width="2"/><path d="M20 58Q17 82 29 96M99 56Q103 82 92 97" fill="none" stroke="#a9ea75" stroke-width="2" opacity=".8"/></g><path d="M54 32q4-12 0-23l9-4q8 15 1 27" fill="#48714b" stroke="#bdd580" stroke-width="1"/><path d="M65 26Q72 6 88 13Q85 27 65 26Z" fill="#7d4aa0" stroke="#c9a0df"/><path d="m67 24 15-8" stroke="#dfa9fa"/>` +
          `<defs><clipPath id="${id('phantom-front')}"><rect x="-25" y="77" width="180" height="90"/></clipPath></defs><g clip-path="${url('phantom-front')}">${ghosts}</g>`,
        eyeEffects: [43.5,101.5].map((x,i)=>`<g transform="translate(${x} 59)"><g class="phantom-eye-fire" style="animation-delay:${-i*.6}s"><path d="M-7 4C-13-8-6-15-7-27C-1-22 0-14 3-10Q8-15 6-22C18-7 8 4 7 8Z" fill="#ffcc37" opacity=".8"/><path d="M-4 4Q-7-5-2-12Q0-3 4-6Q9 3 3 7Z" fill="#fffbd0"/></g></g>`).join('') };
    }
    if (item.id === 'shop_space_junk') {
      return { sideOffset: 0, shadowOffset: 0, sideColor: 'none', shadowColor: 'none',
        detail: spaceJunkShards.map((d, i) => `<g class="cubie-motion space-junk-fragment" style="animation-delay:${-i*.43}s;animation-duration:${2.6+i%4*.45}s;--junk-x:${[-3, 1, 3, -4, 0, 4, -3, 0, 3, -2, 1, 3][i]}px;--junk-y:${[-3, -4, -3, -1, -2, 1, 2, 2, 2, 3, 4, 3][i]}px;--junk-turn:${i%2 ? 7 : -7}deg"><path d="${d}" fill="${['#28374e', '#3c4e68', '#25344a'][i%3]}" stroke="#65cfff" stroke-width="1.2" stroke-linejoin="bevel"/><path d="${d}" fill="none" stroke="#b1edff" stroke-width=".5" stroke-dasharray="6 32"/></g>`).join('') };
    }
    if (item.id === 'singularity') {
      const pieces = Array.from({length: 8}, (_, i) => {
        const angle = i * 45;
        return `<g transform="translate(60 67) rotate(${angle})"><g class="cubie-motion space-metal-drift" style="animation-delay:${-i*.47}s;animation-duration:${3.2+i%3*.7}s"><path d="M43-10 58-12 62 10 44 12Z" fill="${i%2 ? '#293a56' : '#43526c'}" stroke="#65cfff" stroke-width="1.3"/><path d="M46-6 54-7 56-2M47 7l7-2" fill="none" stroke="#9beaff" stroke-width="1"/><path d="M44 0 51 2 48 5" fill="none" stroke="#121e36" stroke-width="1.4"/><circle cx="55" cy="5" r="1.2" fill="#65f5ff"/></g></g>`;
      }).join('');
      return { sideOffset: 0, shadowOffset: 0,
        back: `<ellipse cx="60" cy="72" rx="65" ry="16" fill="none" stroke="#a488ff" stroke-width="3" opacity=".7"/>${pieces}`,
        detail: `<circle cx="60" cy="67" r="38" fill="#03040c" stroke="#59647d" stroke-width="3"/><circle cx="60" cy="67" r="34" fill="none" stroke="#c3a5ff" stroke-width="1.5"/><g class="cubie-motion motion-spin" style="transform-origin:60px 67px;animation-duration:18s"><circle cx="60" cy="67" r="36" fill="none" stroke="#65f5ff" stroke-width="1.7" stroke-dasharray="1 8"/></g><path d="M-5 72Q60 105 125 72" fill="none" stroke="#a488ff" stroke-width="2"/><path d="M-5 72Q60 105 125 72" fill="none" stroke="#65f5ff" stroke-width="1" stroke-dasharray="3 9"/>` };
    }
    if (item.id === 'ton_618') {
      const rings = [88].map((cy, i) => {
        const path = `M119 ${cy}A59 13 0 1 1 1 ${cy}A59 13 0 1 1 119 ${cy}Z`;
        const art = `<path d="${path}" fill="none" stroke="#ff123e" stroke-width="14" opacity=".45" filter="${url('ton-mist')}"/><path d="${path}" fill="none" stroke="#870d2b" stroke-width="10"/><path d="${path}" fill="none" stroke="#ff3658" stroke-width="8"/><path d="${path}" fill="none" stroke="${url('ton-ivory')}" stroke-width="5.5"/><path d="${path}" fill="none" stroke="#ffffff" stroke-width=".7"/>` +
          `<path class="ton-ring-flow" style="animation-duration:${i ? 4.7 : 3.3}s;animation-direction:${i ? 'reverse' : 'normal'}" d="${path}" pathLength="100" fill="none" stroke="#ff6277" stroke-width="1.2" stroke-dasharray="3 12 1 9" stroke-linecap="round"/>`;
        return { back: art, front: `<defs><clipPath id="${id('ton-ring-' + i)}"><rect x="-20" y="${cy}" width="160" height="100"/></clipPath></defs><g clip-path="${url('ton-ring-' + i)}">${art}</g>` };
      });
      // Unequal periods and differently shaped paths keep the meteor pattern
      // changing, while matching front/back copies preserve body occlusion.
      const paths = [
        'M125 65C115 108 16 128 -6 65C-17 16 112 6 125 65Z',
        'M110 25C150 63 64 137 15 100C-25 63 57 -12 110 25Z',
        'M9 25C62 -8 147 67 107 105C64 142 -27 64 9 25Z',
        'M124 78C90 120 4 105 -5 57C8 8 140 26 124 78Z',
      ];
      const meteors = paths.map((path, i) => `<g class="ton-meteor" style="offset-path:path('${path}');animation-duration:${[7.3, 11.7, 9.1, 13.9][i]}s;animation-delay:${[-1.2, -5.8, -3.1, -8.2][i]}s"><path d="M-25 0Q-13-6 2-3L5 0 1 4Q-12 5-25 0Z" fill="${url('ton-tail')}"/><path d="M-18 0Q-8-2 1-1" fill="none" stroke="#ffb2a0" stroke-width=".8"/><path d="m-4-2 3-3 5 2 2 4-4 3-5-2Z" fill="${url('ton-stone')}" stroke="#ffbdac" stroke-width=".7"/><path d="m-1-5 2 4 3-2M1-1l-3 5m3-5 5 2" fill="none" stroke="#4f3545" stroke-width=".6"/><path d="m-1-4 3 1-1 2-2-1Z" fill="#ffebd7"/><circle cx="-9" cy="3" r=".7" fill="#ffa07f"/><circle cx="-16" cy="-2" r=".5" fill="#ff7479"/></g>`).join('');
      const gas = [0, 73, 151].map((angle, i) => `<g transform="rotate(${angle} 60 67)"><g class="ton-gas" style="animation-delay:${-i * 4.7}s;animation-duration:${22+i*7}s"><path d="M4 74C-5 25 77 1 111 39C137 69 105 118 54 119C94 108 120 77 105 48C86 12 10 35 4 74Z" fill="${url('ton-plasma')}"/><path d="M7 72C-1 33 68 9 101 35M18 95C46 125 111 97 114 60" fill="none" stroke="#ff244f" stroke-width="5" opacity=".28" filter="${url('ton-mist')}"/><path d="M9 60C19 30 65 18 91 31M22 105C50 116 90 102 105 82" fill="none" stroke="#ff7d8b" stroke-width=".9" opacity=".6"/><path d="M12 49C27 26 60 20 79 26M31 112Q82 115 107 81" fill="none" stroke="#ed294d" stroke-width="1.4" opacity=".65"/></g></g>`).join('');
      const dust = Array.from({length:24}, (_,i) => `<circle cx="${60+Math.cos(i*2.4)*(45+i%3*5)}" cy="${67+Math.sin(i*2.4)*(43+i%4*3)}" r="${i%4 ? .5 : .9}" fill="${i%3 ? '#ff6375' : '#ffe1c8'}" class="custom-sparkle" style="animation-delay:${-i*.27}s"/>`).join('');
      const jet = `<g class="ton-jet"><path d="M50 35Q59 6 55-16L65-16Q61 8 71 35Z" fill="${url('ton-jet-color')}"/><path d="M57 33Q64 8 59-13M64 32Q57 7 62-10" fill="none" stroke="#ff6a85" stroke-width="1" opacity=".8"/><path d="M60 32V-10" stroke="#fff0ef" stroke-width="1.2"/><path class="ton-jet-stream" d="M60 29V-9" stroke="#fff" stroke-width="2.2" stroke-dasharray="3 11" opacity=".8"/></g>`;
      const jets = `<g transform="rotate(16 60 67)">${jet}<g transform="rotate(180 60 67)">${jet}</g></g>`;
      const embers = Array.from({length:9},(_,i)=>`<g transform="rotate(${i*40} 60 67)"><g transform="translate(60 67)"><path class="ton-infall" style="animation-delay:${-i*.53}s" d="M0-3 .7 0 0 3-.7 0Z" fill="${i%3 ? '#ff476d' : '#ffe6da'}"/></g></g>`).join('');
      const lens = `<g class="ton-lens-shimmer"><path d="M20 67A40 40 0 0 1 100 67" fill="none" stroke="#ff244e" stroke-width="4" opacity=".6" filter="${url('ton-mist')}"/><path d="M20 67A40 40 0 0 1 100 67" fill="none" stroke="#ffe0df" stroke-width="1.4"/><path d="M23 67A37 37 0 0 1 97 67" fill="none" stroke="#ff556f" stroke-width=".6"/></g>`;
      const flares = [1,119].map((x,i)=>`<g transform="translate(${x} 88)"><g class="ton-disk-flare" style="animation-delay:${-i*2.4}s"><path d="M-12 0-2-1 0-7 2-1 12 0 2 1 0 7-2 1Z" fill="#fff1eb"/><ellipse rx="5" ry="1.3" fill="#fff"/></g></g>`).join('');
      const interior = `<defs><clipPath id="${id('ton-interior')}"><circle cx="60" cy="67" r="37.5"/></clipPath><radialGradient id="${id('ton-depth')}"><stop stop-color="#01020a" stop-opacity=".7"/><stop offset=".35" stop-color="#05020b" stop-opacity=".3"/><stop offset=".8" stop-color="#10040d" stop-opacity="0"/><stop offset="1" stop-color="#030208" stop-opacity=".65"/></radialGradient></defs>` +
        `<g clip-path="${url('ton-interior')}"><g class="ton-inner-swirl" fill="none" stroke-linecap="round"><g filter="${url('ton-mist')}" opacity=".32"><path d="M25 48C52 15 102 42 90 76S37 100 42 70 81 46 76 68 51 82 56 68" stroke="#a82843" stroke-width="9"/><path d="M93 92C61 119 13 85 32 52S88 35 85 60 51 86 49 64" stroke="#701c35" stroke-width="7"/></g><path d="M26 49C50 22 96 40 88 72S42 97 42 73 77 49 77 65 57 81 55 70" stroke="#c34a5d" stroke-width=".65" opacity=".25"/><path d="M30 88C53 110 95 86 88 58S48 35 40 58 59 86 69 72" stroke="#ac334c" stroke-width="1.2" opacity=".2"/><path d="M28 61C35 27 80 27 92 55M33 92C64 110 95 81 91 66" stroke="#e16b79" stroke-width=".45" opacity=".2"/></g>` +
        `<g class="ton-inner-swirl ton-inner-counter" fill="none"><path d="M27 67C22 38 74 20 91 50S63 104 42 87 44 48 63 52" stroke="#9f2041" stroke-width="5" opacity=".16" filter="${url('ton-mist')}"/>` +
        Array.from({length:22},(_,i)=>`<circle cx="${60+Math.cos(i*2.4)*(12+i%6*4)}" cy="${67+Math.sin(i*2.4)*(12+i%6*4)}" r="${i%4 ? .35 : .6}" fill="#d06577" opacity="${i%3 ? .2 : .35}"/>`).join('') +
        `</g><circle cx="60" cy="67" r="38" fill="${url('ton-depth')}"/></g>`;
      return { sideOffset: 0, shadowOffset: 0, sideColor: '#310d25', shadowColor: '#160915', eyeHighlights: '<path d="M37 50h4v20h-4M95 50h4v20h-4" fill="#ff9aaa" opacity=".8"/>', faceColor: '#ff304c',
        back: `<defs><linearGradient id="${id('ton-jet-color')}" x2="0" y2="1"><stop stop-color="#ff2152" stop-opacity="0"/><stop offset=".38" stop-color="#ff3e70" stop-opacity=".45"/><stop offset=".8" stop-color="#fff0eb" stop-opacity=".85"/><stop offset="1" stop-color="#d71342" stop-opacity=".1"/></linearGradient><linearGradient id="${id('ton-ivory')}" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#ffb4bd"/><stop offset=".65" stop-color="#fff"/><stop offset="1" stop-color="#ffe6e4"/></linearGradient><linearGradient id="${id('ton-plasma')}" x2="1" y2="1"><stop stop-color="#fe1f4e" stop-opacity="0"/><stop offset=".35" stop-color="#ff5367" stop-opacity=".5"/><stop offset=".6" stop-color="#a00036" stop-opacity=".25"/><stop offset="1" stop-color="#e3214a" stop-opacity="0"/></linearGradient><linearGradient id="${id('ton-stone')}" x2=".6" y2="1"><stop stop-color="#ecac9e"/><stop offset=".45" stop-color="#827382"/><stop offset="1" stop-color="#312436"/></linearGradient><radialGradient id="${id('ton-void')}" cx=".4" cy=".35" r=".7"><stop stop-color="#03040b"/><stop offset=".75" stop-color="#120916"/><stop offset="1" stop-color="#52112d"/></radialGradient><filter id="${id('ton-mist')}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.6"/></filter><radialGradient id="${id('ton-aura')}"><stop offset=".45" stop-color="#f01743" stop-opacity="0"/><stop offset=".7" stop-color="#e71947" stop-opacity=".4"/><stop offset="1" stop-color="#a50028" stop-opacity="0"/></radialGradient><linearGradient id="${id('ton-tail')}"><stop stop-color="#e5153b" stop-opacity="0"/><stop offset=".65" stop-color="#ff3e54"/><stop offset="1" stop-color="#fff1cf"/></linearGradient></defs><circle cx="60" cy="67" r="64" fill="${url('ton-aura')}"/>${jets}${gas}${dust}${embers}${meteors}${rings.map(r => r.back).join('')}`,
        detail: `<circle cx="60" cy="67" r="38.5" fill="${url('ton-void')}" stroke="#bf294a" stroke-width="1.3"/>${interior}<circle cx="60" cy="67" r="36.8" fill="none" stroke="#ff8a97" stroke-width=".5" opacity=".4"/><path d="M24 58A37 37 0 0 1 87 42" fill="none" stroke="#ffe1dc" stroke-width="1.4"/><path d="M25 80A36 36 0 0 0 85 94" fill="none" stroke="#ff375c" stroke-width="1"/>${lens}${rings.map(r => r.front).join('')}${flares}<defs><clipPath id="${id('ton-meteor-front')}"><rect x="-25" y="67" width="180" height="100"/></clipPath></defs><g clip-path="${url('ton-meteor-front')}">${meteors}</g>` };
    }
    if (item.id === 'vortex') {
      const ring = orbit('gravity-ring', 'M118 88A58 14 0 1 1 2 88A58 14 0 1 1 118 88Z', 88, '#ffb56d', 8, -12);
      return { back: ring.back, detail: '<circle cx="60" cy="67" r="39" fill="none" stroke="#8065bd" stroke-width="2"/><path d="M27 48a37 37 0 0 1 63-8" fill="none" stroke="#d5c4ff" stroke-width="2" stroke-linecap="round"/>' + ring.front };
    }
    if (item.id === 'attack_pumpkin_haunted_quadrants') {
      const ghosts = [31, 90].map((x, i) => motion(
        `<path d="M${x-9} 32V17q0-10 9-10t9 10v15l-5-4-4 4-4-4Z" fill="#eee1ff"/><path d="M${x-4} 17h3v4h-3m6-4h3v4h-3" fill="#584772"/>`,
        'motion-hover', `${x}px 24px`, `animation-delay:${-i*1.6}s`)).join('');
      return { detail: ghosts + '<path d="M25 92h17v12H25M60 92h17v12H60" fill="#78639b"/><path d="M42 92h18v12H42M77 92h18v12H77" fill="#e4d3fa"/>' };
    }
    if (item.id === 'attack_core_target_lock') return { detail:
      '<path class="cubie-motion motion-energy" d="M30 42V31h14M76 31h14v11M30 92v10h14M76 102h14V92" fill="none" stroke="#b75a63" stroke-width="4"/>' +
      motion('<g fill="none" stroke="#b75a63" stroke-width="4"><circle cx="60" cy="14" r="10"/><path d="M60 0v9M60 19v9M46 14h9M65 14h9"/></g>', 'motion-spin', '60px 14px', 'animation-duration:10s') +
      '<circle cx="60" cy="14" r="3" fill="#fff0af"/>' };
    if (item.id === 'attack_core_binary_stars') return { detail:
      '<path d="M24 94Q60 112 96 94" fill="none" stroke="#e7efff" stroke-width="4"/>' +
      '<g transform="translate(60 17)">' + ['#ffdc89', '#a2f3ff'].map((color, i) =>
        motion(`<path d="m0-12 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="${color}"/>`, 'motion-binary', '0px 0px', `animation-delay:${-i*3}s`)).join('') + '</g>' };
    if (item.id === 'attack_core_gravity_guillotine') return { detail:
      '<path d="M12 28h13v78H12M95 28h13v78H95" fill="#677a94"/>' +
      motion('<path d="M25 18h70v15L25 48Z" fill="#e6f3ff"/><path d="m25 48 70-15v5L25 53Z" fill="#83a9c7"/><circle cx="60" cy="27" r="4" fill="#819bb7"/>', 'motion-blade') +
      '<path d="M31 102h58" stroke="#6f829d" stroke-width="4"/>' };
    if (item.id === 'attack_core_photon_rain') return { detail:
      '<path d="M14 29Q60-16 106 29q-12-10-23 0-12-10-23 0-12-10-23 0-12-10-23 0Z" fill="#6a8ebf"/><path d="M60 7v22M35 27q6-16 25-20 19 4 25 20" fill="none" stroke="#a3e8ff" stroke-width="2"/>' +
      [[8,48],[110,69],[33,92]].map(([x,y], i) => `<g transform="translate(${x} ${y})">` + motion('<path d="m0-5 4 9-4 4-4-4Z" fill="#e5faff"/>', 'motion-rain', '0px 0px', `animation-delay:${-i*.7}s`) + '</g>').join('') };
    if (item.id === 'attack_core_crossfire_engine') {
      const beams = ['M10 16 110 116', 'M110 16 10 116'].map((path, i) =>
        `<g class="crossfire-sweep crossfire-sweep-${i}"><path d="${path}" fill="none" stroke="${i ? '#ff9172' : '#ed719e'}" stroke-width="14" opacity=".18"/>` +
        `<g class="crossfire-pulse" style="animation-delay:${-i*.8}s"><path d="${path}" fill="none" stroke="#d66888" stroke-width="8"/><path d="${path}" fill="none" stroke="#ffe4b7" stroke-width="3"/></g>` +
        `<path class="crossfire-flow" style="animation-delay:${-i*.4}s" d="${path}" pathLength="100" fill="none" stroke="#fffef0" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 18"/>` +
        `<circle cx="${i ? 110 : 10}" cy="16" r="5" fill="#fff0c3"/><circle cx="${i ? 10 : 110}" cy="116" r="5" fill="#fff0c3"/></g>`).join('');
      return { back: beams, detail: item.detail +
        '<g class="crossfire-pulse"><circle cx="60" cy="23" r="7" fill="#ffcd8a" opacity=".3"/><circle cx="60" cy="23" r="3" fill="#fff9d9"/></g>' };
    }
    if (item.id === 'attack_core_orbital_saws') return { detail: item.detail, back: motion(item.back, 'motion-spin', '60px 68px', 'animation-duration:8s') };
    if (item.id === 'attack_core_echo_protocol') return { detail: item.detail, back:
      motion('<rect x="7" y="10" width="80" height="80" rx="14" fill="#406c82"/>', 'motion-echo') +
      motion('<rect x="13" y="19" width="80" height="80" rx="14" fill="#6aa0b6"/>', 'motion-echo', '60px 68px', 'animation-delay:-1.4s') };
    if (item.id === 'shop_clockwork') {
      const gear = (x,y,reverse) => `<g transform="translate(${x} ${y})">` +
        motion('<circle r="11" fill="none" stroke="#ead2a0" stroke-width="3"/>' +
          Array.from({length:8},(_,i)=>`<path d="M0-8V-15" transform="rotate(${i*45})" stroke="#ead2a0" stroke-width="3"/>`).join('') +
          '<path d="M0-8V8M-8 0H8" stroke="#ead2a0" stroke-width="2"/>', 'motion-spin', '0px 0px', `animation-duration:12s;animation-direction:${reverse?'reverse':'normal'}`) + '</g>';
      return { detail: gear(29,40,false) + gear(91,96,true) +
        '<circle cx="60" cy="24" r="13" fill="#eee4c8" stroke="#765e4c" stroke-width="3"/>' +
        motion('<path d="M60 24V15" stroke="#5d493d" stroke-width="2"/>', 'motion-clock', '60px 24px') +
        motion('<path d="M60 24h6" stroke="#5d493d" stroke-width="2"/>', 'motion-spin', '60px 24px', 'animation-duration:144s') +
        '<circle cx="60" cy="24" r="1.7" fill="#5d493d"/>' };
    }
    if (item.id === 'shop_jellyfish') return { detail:
      `<defs><radialGradient id="${id('jelly-bell')}" cx=".38" cy=".2" r=".9"><stop stop-color="#fff1ff" stop-opacity=".95"/><stop offset=".45" stop-color="#e3b6f5" stop-opacity=".85"/><stop offset="1" stop-color="#9273d2" stop-opacity=".9"/></radialGradient></defs>` +
      motion(`<path d="M10 39C13 14 33-3 60-3s47 17 50 42Q60 52 10 39Z" fill="${url('jelly-bell')}" stroke="#f3d7ff" stroke-width="1.5"/>` +
        '<path d="M38 39C31 22 42 4 54 0M62 0c16 6 26 23 20 39" fill="none" stroke="#fff1ff" stroke-width="1.4" opacity=".45"/>' +
        '<ellipse cx="60" cy="39" rx="49" ry="8" fill="#9875c9" stroke="#efd0ff" stroke-width="1.4"/>' +
        '<path d="M13 39q8 10 16 1 8 12 16 2 8 12 16 1 8 11 16-1 8 9 16-2 8 6 14-1" fill="none" stroke="#efbcf5" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M23 24Q32 9 46 7" fill="none" stroke="#fff8ff" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
        '<ellipse cx="33" cy="19" rx="4" ry="2" fill="#fff" opacity=".7"/><circle cx="83" cy="23" r="3" fill="#fbe7ff"/><circle cx="91" cy="29" r="1.6" fill="#fbe7ff"/>', 'motion-bell', '60px 43px') +
      [28,47,72,90].map((x,i)=>motion(`<path d="M${x} 104q${i%2?9:-9} 14 1 24" fill="none" stroke="#ba97e8" stroke-width="5" stroke-linecap="round"/>`, 'motion-tentacle', `${x}px 104px`, `animation-delay:${-i*.6}s`)).join('') };
    if (['wizard', 'moon', 'star', 'attack_core_lens_fracture'].includes(item.id))
      return { detail: item.detail + sparkle(26,35,-.3,3) + sparkle(94,24,-1.5) + sparkle(89,96,-2.1,3) };
    if (['pharaoh', 'diamond', 'champion', 'crown', 'medal_bronze', 'medal_silver', 'medal_gold', 'medal_crystal', 'medal_diamond', 'attack_pumpkin_royal_slams', 'shop_blue_mint'].includes(item.id))
      return { detail: item.detail + `<defs>${clip}<linearGradient id="${id('polish')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff8db" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="${url('body')}">` +
        motion(`<path d="M-45 18h20l65 110H20Z" fill="${url('polish')}"/>`, 'motion-polish') + '</g>' };
    if (item.id === 'shop_neon_noodle') return { detail:
      `<defs><linearGradient id="${id('noodle-bowl')}" x2=".7" y2="1"><stop stop-color="#ffb4d6"/><stop offset=".4" stop-color="#da6aaf"/><stop offset="1" stop-color="#794b91"/></linearGradient></defs>` +
      `<path d="M23 96h74q-4 17-17 20H40Q27 113 23 96Z" fill="${url('noodle-bowl')}" stroke="#ffd0e7" stroke-width="1.2"/>` +
      '<ellipse cx="60" cy="96" rx="37" ry="7" fill="#59324e" stroke="#ffb9d9" stroke-width="2"/><ellipse cx="60" cy="96" rx="31" ry="4.5" fill="#ab664f"/>' +
      '<g class="neon-noodles" fill="none" stroke-linecap="round"><path d="M32 96q5-8 10 0t10 0 10 0 10 0 10 0 8-1M37 100q5-8 10-1t11-1 11 1 12-1" stroke="#ffcf66" stroke-width="2.4"/><path d="M35 95q5-6 9 0m12 0q4-5 8 0m11 0q4-5 8 0" stroke="#fff9bd" stroke-width="1"/></g>' +
      '<path d="M31 105q29 13 58 0" fill="none" stroke="#ffbfde" stroke-width="1.5"/><path d="M48 113h24" stroke="#f7c5e2" stroke-width="2"/><g fill="#8ce9ad"><ellipse cx="42" cy="94" rx="3" ry="1.2" transform="rotate(-25 42 94)"/><ellipse cx="70" cy="99" rx="3" ry="1.2" transform="rotate(20 70 99)"/></g>' +
      '<path d="m81 100 24-32m-17 32 23-25" stroke="#51a7b5" stroke-width="4" stroke-linecap="round"/><path d="m81 100 24-32m-17 32 23-25" stroke="#bdfff0" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path class="cubie-motion motion-steam" d="M33 37q-9-8 0-15m23 11q-9-8 0-15m23 19q-9-8 0-15" fill="none" stroke="#b1eff0" stroke-width="2" stroke-linecap="round"/>'
    };
    if (item.id === 'rainbow') return { detail: motion(item.detail, 'motion-color') };
    if (item.id === 'shop_solar_seraph') {
      const feathers = Array.from({ length: 7 }, (_, i) => {
        const x = 3 + i * 4, y = 4 + i * 3;
        return `<path d="M35 76Q${x - 12} 49 ${x} ${y}Q${x + 5} ${y + 27} 42 52Z" fill="${url('ivory')}" stroke="#c6974e" stroke-width=".8"/><path d="M34 66Q${x} 37 ${x + 1} ${y + 10}" fill="none" stroke="#fff9df" stroke-width=".9"/>`;
      }).join('');
      const wing = `<g class="seraph-wing">${feathers}<path d="M35 76Q10 63 16 36Q27 50 43 48Z" fill="${url('gold')}" stroke="#fff0b9"/><path d="M23 48 35 62M22 55l12 13" stroke="#fff3ce" fill="none"/></g>`;
      const rays = Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5} 60 62)" d="M60 9V3" stroke="#f7cf79" stroke-width="${i % 2 ? 1 : 2}"/>`).join('');
      return { faceColor: '#543923',
        back: `<defs><linearGradient id="${id('ivory')}" x2="1" y2="1"><stop stop-color="#fffdf0"/><stop offset=".45" stop-color="#f6e5bf"/><stop offset="1" stop-color="#ba8a48"/></linearGradient><linearGradient id="${id('gold')}" x2=".8" y2="1"><stop stop-color="#fff5c7"/><stop offset=".28" stop-color="#e7ba5b"/><stop offset=".55" stop-color="#fff1b1"/><stop offset="1" stop-color="#a1652c"/></linearGradient><radialGradient id="${id('dawn')}"><stop stop-color="#fff5cc" stop-opacity=".7"/><stop offset="1" stop-color="#f8a943" stop-opacity="0"/></radialGradient></defs>` +
          `<circle cx="60" cy="62" r="63" fill="${url('dawn')}"/><g class="seraph-sunwheel"><circle cx="60" cy="62" r="52" fill="none" stroke="#f3ce81" stroke-opacity=".5"/>${rays}</g>${wing}<g transform="translate(120 0) scale(-1 1)">${wing}</g>`,
        detail: `<defs>${clip}<linearGradient id="${id('porcelain')}" x2=".8" y2="1"><stop stop-color="#fff9df"/><stop offset=".45" stop-color="#f4dc9e"/><stop offset="1" stop-color="#bc8144"/></linearGradient></defs>` +
          `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('porcelain')}"/><path d="M20 28 38 43 30 83 20 108M100 28 82 43 90 83 100 108" fill="${url('gold')}"/><path d="M25 36 35 45 28 85m67-49-10 9 7 40" fill="none" stroke="#fff9df" stroke-width="1.5"/><path d="M20 94 38 89 60 101 82 89 100 94v14H20Z" fill="${url('gold')}" stroke="#fff0bc"/><path d="M30 101 39 97 60 108 81 97l9 4" fill="none" stroke="#b68443"/><g class="empyrorite-sheen"><path d="M-45 18h12l65 110H20Z" fill="#fff" opacity=".22"/></g></g>` +
          `<rect x="21" y="29" width="78" height="78" rx="13" fill="none" stroke="#fff0c2" stroke-width="1.5"/><g class="seraph-halo"><ellipse cx="60" cy="10" rx="23" ry="7" fill="none" stroke="#af762f" stroke-width="5"/><ellipse cx="60" cy="8" rx="23" ry="7" fill="none" stroke="#fff0ac" stroke-width="2.5"/><ellipse cx="60" cy="8" rx="17" ry="4" fill="none" stroke="#fff9e3" stroke-width=".8"/></g><path d="m60 23 6 9-6 10-6-10Z" fill="#fff7c6" stroke="#c99943"/><path d="m60 27 3 5-3 5-3-5Z" fill="#75d9c0"/>` + sparkle(38, 6, -.4, 3) + sparkle(88, 38, -1.4, 3) + sparkle(29, 96, -2.4, 3) };
    }
    if (item.id === 'shop_star_cartographer') {
      const stars = Array.from({ length: 35 }, (_, i) => `<circle class="custom-sparkle" style="animation-delay:${-i * .19}s" cx="${24 + i * 19 % 72}" cy="${32 + i * 31 % 72}" r="${i % 5 ? .55 : 1}" fill="${i % 3 ? '#b6daed' : '#ffe7ab'}"/>`).join('');
      const ticks = Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${i * 15} 60 67)" d="M60 13v${i % 3 ? 3 : 6}" stroke="#dbbd79" stroke-width="${i % 3 ? .7 : 1.3}"/>`).join('');
      const ring = orbit('celestial-equator', 'M116 72A56 16 0 1 1 4 72A56 16 0 1 1 116 72Z', 72, '#d5b77c', 2, -24, false, 9);
      return { faceColor: '#f3f5dd',
        back: `<defs><linearGradient id="${id('brass')}" x2="1" y2="1"><stop stop-color="#fff0b4"/><stop offset=".4" stop-color="#b28b4b"/><stop offset=".7" stop-color="#f8dc95"/><stop offset="1" stop-color="#725230"/></linearGradient></defs><g class="cartographer-astrolabe"><circle cx="60" cy="67" r="55" fill="none" stroke="${url('brass')}" stroke-width="2"/><circle cx="60" cy="67" r="49" fill="none" stroke="#81b9cc" stroke-width=".7" stroke-dasharray="2 5"/>${ticks}</g>` + ring.back,
        detail: `<defs>${clip}<linearGradient id="${id('midnight-map')}" x2=".8" y2="1"><stop stop-color="#233c64"/><stop offset=".5" stop-color="#102940"/><stop offset="1" stop-color="#393654"/></linearGradient><radialGradient id="${id('map-nebula')}"><stop stop-color="#8a9fdf" stop-opacity=".5"/><stop offset="1" stop-color="#615090" stop-opacity="0"/></radialGradient></defs>` +
          `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('midnight-map')}"/><ellipse cx="70" cy="53" rx="47" ry="34" fill="${url('map-nebula')}"/><g fill="none" stroke="#82b8d0" stroke-width=".55" opacity=".3"><ellipse cx="60" cy="68" rx="23" ry="45"/><ellipse cx="60" cy="68" rx="42" ry="20"/><path d="M20 48h80M20 88h80M40 28v80M80 28v80"/></g>${stars}<g class="cartographer-constellations" fill="none" stroke="#c5dcec" stroke-width=".9"><path d="m27 44 12-9 16 8 19-10 17 12M27 91l14 9 18-8 17 8 16-9"/></g><path d="M22 43V30h15M83 30h15v13M22 92v14h15m46 0h15V92" fill="none" stroke="${url('brass')}" stroke-width="4"/><rect x="25" y="33" width="70" height="70" rx="8" fill="none" stroke="#b3d7dd" stroke-width=".5" opacity=".6"/></g>` + ring.front +
          `<g transform="translate(60 12)"><circle r="14" fill="#132e42" stroke="${url('brass')}" stroke-width="2"/><circle r="10" fill="none" stroke="#82aebd" stroke-width=".6"/><g class="cartographer-compass"><path d="M0-18 4-4 18 0 4 4 0 18-4 4-18 0-4-4Z" fill="${url('brass')}" stroke="#fff0c6" stroke-width=".6"/><path d="M0-18V0L4-4ZM18 0H0l4 4ZM0 18V0l-4 4ZM-18 0H0l-4-4Z" fill="#7caebf"/><circle r="3" fill="#b9fff0" stroke="#fff3c8"/></g></g>` + sparkle(39, 35, -.5, 3) + sparkle(74, 33, -1.4, 3) + sparkle(41, 100, -2.2, 3) + sparkle(92, 91, -.9, 3) };
    }
    if (item.id === 'shop_hacker') {
      const fingers = [
        ['M114 58 122 62 121 83 115 103 111 95 115 80Z', 'M118 65 118 81 114 94', 118, 64],
        ['M122 61 132 63 135 90 130 119 124 108 127 89Z', 'M128 68 131 90 128 108', 128, 65],
        ['M132 59 141 57 149 82 147 111 140 101 141 83Z', 'M138 64 145 83 144 100', 138, 62],
        ['M140 53 147 50 157 71 160 96 151 87 150 73Z', 'M145 57 154 72 156 85', 145, 55],
      ];
      const fingerArt = fingers.map(([shape, ridge, x, y], i) => `<g class="hacker-finger" style="--finger-angle:${i%2 ? 3 : -3}deg;transform-origin:${x}px ${y}px;animation-delay:${-i*.35}s"><path d="${shape}" fill="${url('hacker-hand-metal')}" stroke="#ff3655" stroke-width="1.5"/><path d="${ridge}" fill="none" stroke="#df8397" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2.7" fill="#151a27" stroke="#ff7084" stroke-width=".8"/><path d="M${x-2} ${y+13}h5" stroke="#e23d65" stroke-width="1.1"/></g>`).join('');
      const hand = `<defs><linearGradient id="${id('hacker-hand-metal')}" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#6c526d"/><stop offset=".25" stop-color="#293043"/><stop offset=".58" stop-color="#101522"/><stop offset=".8" stop-color="#433047"/><stop offset="1" stop-color="#130d1e"/></linearGradient><radialGradient id="${id('hacker-palm-core')}"><stop stop-color="#ffafbc"/><stop offset=".3" stop-color="#ff3356"/><stop offset="1" stop-color="#69243d"/></radialGradient></defs>` +
        `<path d="M96 46q5-16 15-18l18 9-7 9-11-6-12 15" fill="${url('hacker-hand-metal')}" stroke="#ff3b60" stroke-width="1.5"/><path d="M99 47q9-15 15-13l10 6" fill="none" stroke="#bd687b" stroke-width="1"/>` +
        `<path d="M110 31 126 28l10 11 11 11-8 17-19 4-13-16Z" fill="${url('hacker-hand-metal')}" stroke="#ff3b60" stroke-width="1.7"/><path d="m112 34 13-3 9 11-4 19-10 6-9-13Z" fill="#393047" stroke="#9e5571" stroke-width=".7"/><path d="m113 37 10-3 7 9-3 15-8 4-5-10Z" fill="#151a2c"/><path d="M123 38v17m-6-9 12 4m-11 8 9-11" stroke="#a25678" stroke-width=".8"/><circle cx="123" cy="48" r="4.4" fill="${url('hacker-palm-core')}"/><path d="m108 44-12 8-4 20 8 10 1-16 12-10Z" fill="${url('hacker-hand-metal')}" stroke="#ff3655" stroke-width="1.5"/><path d="m107 49-8 7-3 15" fill="none" stroke="#f08b9e" stroke-width="1.1"/>${fingerArt}` +
        `<g class="hacker-hand-noise" fill="#ff5476"><rect x="110" y="41" width="21" height="1.4"/><rect x="137" y="78" width="20" height="1.8"/><rect x="117" y="99" width="16" height="1.3"/></g>`;
      const crack = 'M60 29 56 42 64 49 57 58 63 66 55 77 62 84 58 96 63 107';
      return {
        back: `<g opacity=".9">${catalog.find(c => c.id === 'codex').back}</g><g transform="translate(0 18)"><g class="hacker-claw"><path class="hacker-claw-echo" d="M111 31 126 28 147 50 160 96m-22-34 9 49m-20-45 3 53m-13-54-2 38" fill="none" stroke="#76deff" stroke-width="2"/>${hand}</g></g>`,
        detail: `<defs><linearGradient id="${id('hacker-lcd')}" x2=".8" y2="1"><stop stop-color="#edffbd"/><stop offset=".45" stop-color="#b6ee70"/><stop offset="1" stop-color="#72b74a"/></linearGradient><linearGradient id="${id('hacker-metal')}" x2="1" y2="1"><stop stop-color="#b0b7c5"/><stop offset=".45" stop-color="#626b7c"/><stop offset="1" stop-color="#343c4d"/></linearGradient><linearGradient id="${id('hacker-rift')}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff577b"/><stop offset=".18" stop-color="#ffc96b"/><stop offset=".35" stop-color="#c7ff76"/><stop offset=".53" stop-color="#5af5df"/><stop offset=".72" stop-color="#8095ff"/><stop offset="1" stop-color="#ee79fc"/></linearGradient><clipPath id="${id('hacker-screen')}"><rect x="30" y="38" width="60" height="60" rx="1"/></clipPath></defs>` +
          `<rect x="20" y="28" width="80" height="80" rx="5" fill="${url('hacker-metal')}" stroke="#bac2cf" stroke-width="1"/><rect x="25" y="33" width="70" height="70" rx="3" fill="#202633" stroke="#d1d4dd" stroke-width="1.2"/><rect x="30" y="38" width="60" height="60" fill="${url('hacker-lcd')}"/><path d="M60 38 56 42 64 49 57 58 63 66 55 77 62 84 58 96 60 98H90V38Z" fill="#050710"/>` +
          `<g clip-path="${url('hacker-screen')}"><path d="M31 51h58M31 58h58M31 65h58M31 72h58M31 79h58M31 86h58M31 93h58" stroke="#7cce76" stroke-width=".5" opacity=".22"/><g class="hacker-screen-noise" fill="#a874db" opacity=".4"><path d="M70 44h18v2H70ZM62 69h13v2H62ZM78 91h12v2H78Z"/></g><path class="hacker-scan" d="M30 38h60v2H30Z" fill="#d6ffe9" opacity=".2"/></g><path d="m34 41 4 3-4 3m7 0h5" fill="none" stroke="#30452b" stroke-width="1.5"/>` +
          `<path d="M22 31h73M22 31v72M25 106h71" fill="none" stroke="#e2e7ed" stroke-width=".7" opacity=".7"/><path d="M98 34v67" stroke="#252b3b" stroke-width="2"/><path d="M33 40h20l-20 24Z" fill="#fff" opacity=".18"/><path d="m63 40 11 3 3 8h10m-20 18h9l4 5h8m-24 17 8-3 6 5h8" fill="none" stroke="#543052" stroke-width=".7"/><path d="m58 42-10-5 5 15m9 14 9 2-4 9m-9 19-8-6 3 9" fill="#c2e5ed" opacity=".28"/><g class="hacker-rift"><path d="${crack}" fill="none" stroke="#22182e" stroke-width="6"/><path d="${crack}" fill="none" stroke="${url('hacker-rift')}" stroke-width="3"/><path d="M60 29 56 42 64 49 57 58 63 66 55 77 62 84 58 96" fill="none" stroke="#f4efff" stroke-width=".7"/><path d="m57 58-9-5m15 13 10-5m-18 16-9 5m16 2 10 6" fill="none" stroke="${url('hacker-rift')}" stroke-width="1.2"/></g><g class="hacker-screen-noise" fill="${url('hacker-rift')}"><rect x="51" y="43" width="16" height="2"/><rect x="53" y="74" width="20" height="2.5"/><rect x="54" y="96" width="13" height="2"/></g>` +
          '<g fill="#c8d0df"><circle cx="23" cy="31" r="1"/><circle cx="97" cy="31" r="1"/><circle cx="23" cy="105" r="1"/><circle cx="97" cy="105" r="1"/></g><rect x="44" y="108" width="32" height="7" fill="#454c5d"/><rect x="35" y="114" width="50" height="7" rx="2" fill="#778193" stroke="#b7c2d1"/><path d="M56 114l5 3-4 4" fill="none" stroke="#d68cf4" stroke-width="1.5"/>',
        eyes: '<g class="cubie-eyes"><rect x="35" y="48" width="17" height="26" fill="#17251a"/><path d="m94 49 17 23m0-23-17 23" fill="none" stroke="#fff5f5" stroke-width="5" stroke-linecap="square"/></g>',
        mouth: '<g class="cubie-smile"><path d="M52 90h9v7h12v7H52Z" fill="#17251a"/><path d="M74 91 115 85 111 107 73 104Z" fill="#fff5f5"/><path d="m75 95 5 6 4-8 5 7 5-8 5 7 5-9 4 8 6-9-5 15-35-3Z" fill="#050710"/></g>',
      };
    }
    if (item.id === 'shop_cosmic_whale') {
      const stars = Array.from({ length: 26 }, (_, i) => `<circle class="custom-sparkle" style="animation-delay:${-i*.23}s;animation-duration:${2.5+i%4*.4}s" cx="${24 + (i * 29 % 72)}" cy="${32 + (i * 17 % 69)}" r="${i % 3 ? .65 : 1.2}" fill="${i % 2 ? '#b1ecff' : '#ffd9ff'}"/>`).join('');
      return { faceColor: '#f0f6ff', back: `<g class="whale-tail"><path d="M85 40Q116 20 108 1q-16 2-17 18Q83 2 70 7q-3 20 15 33Z" fill="#454b9d" stroke="#9eafff" stroke-width="1.3"/><path d="M85 35q11-14 21-29M85 35q5-16-12-25" fill="none" stroke="#c5bcff" opacity=".65"/></g>` +
        `<g class="whale-fin whale-fin-left"><path d="M24 75Q-7 69 1 92q6 12 26 4Z" fill="#6379cb" stroke="#b9cbff" stroke-width="1.3"/><path d="M5 88q11 6 20-4" fill="none" stroke="#91dff2"/></g><g class="whale-fin whale-fin-right"><path d="M96 75q31-6 23 17-6 12-26 4Z" fill="#6379cb" stroke="#b9cbff" stroke-width="1.3"/></g>`,
        detail: `<defs>${clip}<linearGradient id="${id('ocean')}" x2=".8" y2="1"><stop stop-color="#202d69"/><stop offset=".48" stop-color="#454284"/><stop offset="1" stop-color="#101d45"/></linearGradient><radialGradient id="${id('nebula')}"><stop stop-color="#ffe7fa"/><stop offset=".15" stop-color="#aaaaff"/><stop offset=".5" stop-color="#895ac8" stop-opacity=".7"/><stop offset="1" stop-color="#3356b0" stop-opacity="0"/></radialGradient></defs>` +
          `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('ocean')}"/><g class="whale-galaxy"><ellipse cx="60" cy="67" rx="53" ry="22" fill="${url('nebula')}" transform="rotate(-30 60 67)"/><g fill="none" stroke-linecap="round"><path d="M19 78C20 40 93 32 91 66S24 95 38 68 86 50 78 68 52 81 54 68" stroke="#a4b9ff" stroke-width="2" opacity=".55"/><path d="M25 83C35 107 102 70 88 50S33 46 34 69" stroke="#f4a7ef" stroke-width="1.4" opacity=".6"/></g>${stars}</g><path d="M20 93q40 15 80 0v20H20Z" fill="#96c6ee" opacity=".38"/><path d="M30 100q30 7 60 0" fill="none" stroke="#c8e7fa" stroke-width="1.5"/><rect x="22" y="30" width="76" height="76" rx="12" fill="none" stroke="#b6d7ff" stroke-opacity=".55"/></g>` +
          `<g class="whale-spout" fill="none" stroke-linecap="round"><path d="M55 28Q54 12 41 12m14 16Q63 8 77 13m-22 15 4-21" stroke="#87dcf4" stroke-width="2"/><circle cx="59" cy="4" r="2" fill="#e0faff" stroke="none"/></g>` + sparkle(29, 40, 0) + sparkle(89, 83, -1.2) + sparkle(75, 34, -2.1, 3) + sparkle(39, 93, -.7, 3) };
    }
    if (item.id === 'medal_empyrorite') {
      const shards = [[10,40,-.8],[111,43,-1.5],[8,88,-2.3],[112,91,-.2],[60,10,-1.1]].map(([x,y,d]) => `<g transform="translate(${x} ${y})"><g class="empyrorite-shard" style="animation-delay:${d}s"><path d="m0-10 6 10-6 10-6-10Z" fill="#31d7a3" stroke="#b8ffe0"/><path d="M0-10V10L6 0Z" fill="#d4ffec" opacity=".7"/></g></g>`).join('');
      return { back: `<g class="empyrorite-halo" fill="none" stroke="#72fbd3"><circle cx="60" cy="68" r="56" stroke-opacity=".22"/><circle cx="60" cy="68" r="51" stroke-dasharray="30 8 3 8" stroke-width="1.4"/><path d="M60 9 111 38v60l-51 29L9 98V38Z" stroke-opacity=".4"/></g>${shards}`,
        detail: `<defs>${clip}<linearGradient id="${id('emerald')}" x2="1" y2="1"><stop stop-color="#91ffe1"/><stop offset=".35" stop-color="#128879"/><stop offset=".65" stop-color="#24c69b"/><stop offset="1" stop-color="#064d58"/></linearGradient><linearGradient id="${id('shine')}"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#e9fff4" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
        `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('emerald')}"/><path d="M20 28 41 45 60 28 80 45 100 28 89 70 100 108 75 91 60 108 43 91 20 108 31 70Z" fill="#c3ffe6" opacity=".5"/><path d="m20 28 21 17-10 25-11 38M100 28 80 45l9 25 11 38M20 108l23-17 17 17 15-17 25 17" fill="none" stroke="#ebfff3" stroke-width="1.2"/><path d="M41 45h39l9 25-14 21H43L31 70Z" fill="#117967" opacity=".4"/><g class="empyrorite-sheen"><path d="M-45 18h22l65 110H20Z" fill="${url('shine')}"/></g></g><rect x="21" y="29" width="78" height="78" rx="13" fill="none" stroke="#ceffe5" stroke-width="1.4"/>` + sparkle(30,40,-1) + sparkle(86,94,-2) + sparkle(82,35,-.3,3) };
    }
    if (item.id === 'samurai') {
      return { back: `<g class="sovereign-banner"><path d="M15 36 2 18v68l14-8Z" fill="#2b716b" stroke="#e2be6f"/><path d="M105 36 118 18v68l-14-8Z" fill="#2b716b" stroke="#e2be6f"/><path d="M7 32v37m106-37v37" stroke="#6ff3c0" stroke-dasharray="5 4"/></g><g class="sovereign-aura" fill="none" stroke="#f7d27c"><circle cx="60" cy="65" r="55" stroke-dasharray="3 12"/><path d="m0 80 5-9m111 9 5-9m-8-38 5-9M6 30l4-9"/></g>`,
        detail: `<defs>${clip}<linearGradient id="${id('armor')}" x2="1" y2="1"><stop stop-color="#426d68"/><stop offset=".5" stop-color="#172d39"/><stop offset="1" stop-color="#426060"/></linearGradient><linearGradient id="${id('gold')}" x2=".7" y2="1"><stop stop-color="#fff2bc"/><stop offset=".4" stop-color="#d4a54f"/><stop offset=".7" stop-color="#ffe3a0"/><stop offset="1" stop-color="#997035"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('armor')}"/><path d="M20 88h80v20H20Z" fill="#274f50"/><path d="M21 91h78M21 98h78M21 105h78" stroke="#d8be7b" stroke-width="2"/><path d="M36 89v18m24-18v18m24-18v18" stroke="#6be6bb" stroke-width="1.5"/></g><path d="M15 46Q18 13 60 14t45 32l-15-5H30Z" fill="${url('armor')}" stroke="#f2d28b" stroke-width="2"/><path d="M19 34q-17-3-12-24 13 17 36 10m58 14q17-3 12-24-13 17-36 10" fill="${url('gold')}" stroke="#ffeab4" stroke-width="1.3"/><path d="m60 4 10 17-10 18-10-18Z" fill="${url('gold')}"/><path d="m60 12 4 9-4 9-4-9Z" fill="#74ffd0"/><path d="M12 75 26 70v27H9Zm96 0-14-5v27h17Z" fill="${url('armor')}" stroke="#ddc080" stroke-width="1.5"/><path d="M11 82h14M10 89h15m70-7h14m-14 7h15" stroke="#8cf9cf"/>` + sparkle(60,21,-.5,3) + sparkle(19,39,-1.8,3), faceColor: '#dcf8dc' };
    }
    if (item.id === 'shop_peacock') {
      const feathers = [-66,-44,-22,0,22,44,66].map((angle,i) => `<g transform="rotate(${angle} 60 93)"><path d="M60 92Q42 43 50 9q10-14 20 0 8 34-10 83Z" fill="${i%2 ? '#246e7c' : '#235b7e'}" stroke="#88d9c3" stroke-width="1"/><path d="M60 91V21" stroke="#a5d5a0" stroke-width="1.2"/><ellipse cx="60" cy="18" rx="7" ry="11" fill="#d8ce7c"/><ellipse cx="60" cy="18" rx="5" ry="8" fill="#55c2aa"/><ellipse cx="60" cy="18" rx="3" ry="5" fill="#224776"/><circle cx="59" cy="16" r="1.3" fill="#baf1e2"/></g>`).join('');
      return { back: `<g class="peacock-fan">${feathers}</g>`, detail: '<path d="M23 96q37 13 74 0" fill="none" stroke="#b5edd1" stroke-width="2"/><path d="M27 33h66" stroke="#9ae0d0" stroke-width="2"/>' };
    }
    if (item.id === 'shop_snowglobe') {
      const snow = Array.from({length:18},(_,i)=>`<circle class="globe-snow" style="animation-delay:${-i*.37}s;animation-duration:${3+i%4}s" cx="${25+i*23%70}" cy="${30+i*11%60}" r="${.8+i%3*.4}" fill="#fff"/>`).join('');
      return { sideOffset: 0, shadowOffset: 0, sideColor: '#8ebbd5', shadowColor: '#658eae', detail: `<defs>${clip}<linearGradient id="${id('glass')}" x2="1" y2="1"><stop stop-color="#effaff" stop-opacity=".7"/><stop offset=".45" stop-color="#7ab6da" stop-opacity=".15"/><stop offset="1" stop-color="#4f80b0" stop-opacity=".6"/></linearGradient></defs><g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('glass')}"/>${snow}<path d="M20 98q14-10 30-2t50-1v15H20Z" fill="#f0fbff"/></g><path d="M28 53V43q0-9 12-9m43 0 8 5" fill="none" stroke="#f3feff" stroke-width="3" stroke-linecap="round"/><path d="M16 105h88v10q-44 10-88 0Z" fill="#574777" stroke="#c3b3e0" stroke-width="1.5"/><ellipse cx="60" cy="105" rx="44" ry="5" fill="#9a88bd" stroke="#d3c9ee"/><path d="M24 114q36 6 72 0" fill="none" stroke="#c4acd9" stroke-width="1.5"/>` };
    }
    if (item.id === 'shop_aurora') {
      const ribbons = [
        ['M0 46Q30 10 60 35T120 29', '#84ffd4', 0],
        ['M0 65Q30 29 60 54T120 48', '#79ddff', -2.3],
        ['M0 108Q30 72 60 97T120 91', '#dfa8ff', -4.6],
      ].map(([path, color, delay]) => `<g class="aurora-ribbon" style="animation-delay:${delay}s">` +
        `<path d="${path}" fill="none" stroke="${color}" stroke-width="17" opacity=".2" filter="${url('aurora-blur')}"/>` +
        `<path d="${path}" fill="none" stroke="${color}" stroke-width="6" opacity=".75"/>` +
        `<path d="${path}" fill="none" stroke="#e2fff5" stroke-width="1.2" opacity=".85"/>` +
        `<path class="aurora-current" style="animation-delay:${delay}s" d="${path}" pathLength="100" fill="none" stroke="#effffa" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 24"/></g>`).join('');
      return { faceColor: '#eafff4', sideColor: '#294c73',
        back: `<defs><radialGradient id="${id('aurora-halo')}"><stop offset=".25" stop-color="#7ef2c6" stop-opacity=".32"/><stop offset=".7" stop-color="#93b7ff" stop-opacity=".15"/><stop offset="1" stop-color="#c19aff" stop-opacity="0"/></radialGradient></defs><ellipse class="aurora-halo" cx="60" cy="68" rx="66" ry="65" fill="${url('aurora-halo')}"/>`,
        detail: `<defs>${clip}<filter id="${id('aurora-blur')}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter><linearGradient id="${id('aurora-night')}" x2=".7" y2="1"><stop stop-color="#273753"/><stop offset=".6" stop-color="#314d75"/><stop offset="1" stop-color="#4e396f"/></linearGradient></defs>` +
          `<g clip-path="${url('body')}"><rect x="20" y="28" width="80" height="80" fill="${url('aurora-night')}"/>${ribbons}` +
          [[29,38],[78,33],[90,78],[31,89],[68,99]].map(([x,y],i)=>sparkle(x,y,-i*.8,1.5)).join('') +
          '</g><path d="M25 49V40q0-7 8-7m54 70h3q5 0 5-6" fill="none" stroke="#9cf2dd" stroke-width="1.2" opacity=".7"/>' };
    }
    if (item.id === 'shop_disco') return {detail:item.detail + sparkle(30,38,-.8) + sparkle(86,91,-1.9) + sparkle(80,45,-.2,3)};
    return null;
  }
  function twinkleOrnaments(detail) {
    const sparkleStarts = [
      "M60 10l2.2", // Wizard's hat star.
      "m86 10 3 7", // Moon companion star.
      "m96 12 3 8", // Starlight companion sparkle.
      "m13 12 3 9", "m104 91 3 8", // Golden Cubie's two glints.
      "m102 14 2 7", // Silver medal sparkle.
      "m105 13 2 7", // Diamond medal sparkle.
      "m13 10 3 8", // Rainbow medal sparkle.
      "m12 15 3 7", // Disco's original sparkle.
    ];
    let index = 0;
    return detail.replace(/<path\b[^>]*>/g, tag => {
      const path = tag.match(/\bd="([^"]+)"/)?.[1];
      if (!path || !sparkleStarts.some(start => path.startsWith(start))) return tag;
      return tag.replace("<path", `<path class="custom-sparkle" style="animation-delay:${-(index++ * .9 + .4)}s"`);
    });
  }
  // Shared material treatment, with attack-specific hardware and light effects.
  // Keep the existing animated accessories and unlock catalog as the source.
  function polishAttackArt(item, enhanced, uid) {
    if (!item.id.startsWith('attack_') || item.id === 'attack_core_event_lattice') return enhanced;
    const key = item.id.slice(7);
    const id = name => `attack-${name}-${uid}`;
    const url = name => `url(#${id(name)})`;
    const tint = (hex, target, amount) => '#' + hex.slice(1).match(/../g).map((part, i) =>
      Math.round(parseInt(part, 16) * (1-amount) + target[i] * amount).toString(16).padStart(2,'0')).join('');
    const light = tint(item.color, [255,255,255], .6);
    const dark = tint(item.color, [20,30,55], .55);
    const accent = key.startsWith('pumpkin') ? '#ffe6b0' : '#acfff1';
    const pulse = (art, delay = 0) => `<g class="cubie-motion attack-glimmer" style="animation-delay:${delay}s">${art}</g>`;
    const flow = (d, color = accent) => `<path class="cubie-motion attack-energy-flow" d="${d}" pathLength="100" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 17" stroke-linecap="round"/>`;
    const rivet = (x,y) => `<circle cx="${x}" cy="${y}" r="2" fill="${dark}" stroke="${light}" stroke-width=".6"/><path d="M${x-1} ${y}h2" stroke="${light}" stroke-width=".6"/>`;
    const gem = (x,y,color) => `<g transform="translate(${x} ${y})"><path d="M0-5 4 0 0 5-4 0Z" fill="${color}" stroke="#f4ffff" stroke-width=".65"/><path d="M0-5V5L4 0Z" fill="#fff" opacity=".25"/></g>`;
    let extra = '', rear = '';
    switch (key) {
      case 'pumpkin_color_memory':
        extra = '<path d="M60 32v68" stroke="#efffff" stroke-width=".8" opacity=".55"/>' +
          [32,52,72].map(x=>`<path d="M${x+2} 28v-8h8M${x+12} 19v-8h8" fill="none" stroke="#efffff" stroke-width=".9" opacity=".85"/>`).join('') +
          flow('M28 97H92');
        break;
      case 'pumpkin_bone_gauntlet':
        extra = '<path d="M26 46v39M94 46v39" stroke="#fff9e3" stroke-width="1.4" stroke-linecap="round"/>' +
          [24,96].map(x=>[45,84].map(y=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="#f6ebd0" stroke="#9c917d" stroke-width=".7"/>`).join('')).join('') +
          '<path d="M38 95h44M42 101h36" stroke="#c9bda0" stroke-width=".8"/>' + pulse(gem(60,22,'#f8e9b8'));
        break;
      case 'pumpkin_rotating_rings':
        extra = flow('M8 78Q60 123 112 78','#fff3b0') + flow('M8 40Q60 1 112 40','#dbffff') +
          '<path d="M8 81Q60 126 112 81M8 37Q60-2 112 37" fill="none" stroke="#d9beff" stroke-width=".7" opacity=".7"/>' + pulse(gem(60,22,'#ffd480'));
        rear = '<ellipse class="cubie-motion attack-orbit-halo" cx="60" cy="68" rx="58" ry="50" fill="none" stroke="#b2eaff" stroke-width=".7" stroke-dasharray="1 7"/>';
        break;
      case 'pumpkin_magenta_fingers':
        extra = '<path d="M37 27V16M49 25V9M61 26V12M73 26v-9" stroke="#ffc3e9" stroke-width="1.2" stroke-linecap="round"/><path d="M35 29q23-7 43 0" fill="none" stroke="#783265" stroke-width="1.4"/>' +
          rivet(30,98) + rivet(90,98) + flow('M37 98H83','#fff0c8');
        break;
      case 'pumpkin_chaos':
        extra = '<g class="cubie-motion chaos-cosmetic" style="--chaos-x:1px;--chaos-y:-2px;--chaos-tilt:5deg">' +
          '<path d="M24 41q0-9 10-9h15M96 88v6q0 10-10 10H75" fill="none" stroke="#ddffff" stroke-width="1.3"/><path d="m29 24 8-12 12 14 14-16 10 15 13-9 7 10" fill="none" stroke="#fff1bc" stroke-width=".8"/></g>';
        break;
      case 'pumpkin_royal_slams':
        extra = '<path d="M25 29 23 17 42 28 60 10 78 28 97 17 95 29" fill="none" stroke="#fff1b2" stroke-width="1.3"/><path d="M20 49h10v34H20M90 49h10v34H90" fill="none" stroke="#ede1c4" stroke-width=".8"/>' +
          [38,60,82].map((x,i)=>pulse(gem(x,28,i===1?'#ff8b9d':'#82dfef'),-i*.7)).join('') +
          rivet(34,100)+rivet(86,100)+flow('M41 100H79','#fff0b2');
        break;
      case 'pumpkin_haunted_quadrants':
        extra = '<path d="M27 94h13v8H27M44 94h14v8H44M62 94h13v8H62M79 94h13v8H79" fill="none" stroke="#fff0ff" stroke-width=".6"/>' +
          [8,112].map((x,i)=>`<g transform="translate(${x} 63)"><g class="cubie-motion motion-hover" style="animation-delay:${-i*1.4}s"><path d="M-4 7V-3q0-8 5-8t5 8V7L3 4 0 7Z" fill="#d9d6ff" opacity=".55"/><path d="M-1-3v3m4-3v3" stroke="#746490" stroke-width="1"/></g></g>`).join('');
        break;
      case 'core_railgun_array':
        extra = '<path d="M12 34v46M23 34v46M97 34v46M108 34v46" stroke="#d0e5f4" stroke-width=".8"/>' +
          [17,102].map(x=>flow(`M${x} 76V34`,'#eeffff')+rivet(x,81)).join('') +
          '<path d="M45 18h30v4H45Z" fill="#5f7589"/>' + pulse('<path d="M49 20h22" stroke="#fff4b8" stroke-width="1.6"/>');
        break;
      case 'core_accretion_sweep':
        extra = '<path d="M13 80Q58 118 110 73" fill="none" stroke="#fff1d7" stroke-width="1.2"/>' + flow('M13 83Q58 121 110 76','#fff6d8') +
          flow('M20 39Q60 4 100 39','#d9ffff') + pulse(gem(60,19,'#ffe2b4'));
        rear = '<ellipse class="cubie-motion attack-orbit-halo" cx="60" cy="67" rx="62" ry="45" fill="none" stroke="#d5b4ff" stroke-width=".7" stroke-dasharray="2 9"/>';
        break;
      case 'core_collapsing_horizons':
        extra = '<path d="M30 40v-6h60v6M30 94v5h60v-5" fill="none" stroke="#f4eaff" stroke-width=".8"/>' +
          flow('M12 45V19H108V45M12 86V115H108V86','#ceffff') +
          [12,108].map(x=>pulse(gem(x,49,'#ffcfa0'),-x/80)).join('');
        break;
      case 'core_target_lock':
        extra = '<circle cx="60" cy="14" r="7" fill="none" stroke="#ffe2cd" stroke-width=".9"/><path d="M32 41v-8h11M77 33h11v8M32 93v7h11M77 100h11v-7" fill="none" stroke="#ffe7d6" stroke-width="1"/>' +
          pulse('<circle cx="60" cy="14" r="4" fill="#fff0a9"/><circle cx="60" cy="14" r="14" fill="none" stroke="#ffb891" stroke-width=".6"/>');
        break;
      case 'core_binary_stars':
        extra = flow('M24 94Q60 112 96 94','#d8ffff') +
          '<ellipse cx="60" cy="17" rx="36" ry="14" fill="none" stroke="#b9dced" stroke-width=".6" opacity=".7"/>' +
          [0,1].map(i=>`<g transform="translate(60 17)"><g class="cubie-motion motion-binary" style="animation-delay:${-i*3}s"><path d="M0-8 2 0 0 8-2 0Z" fill="#fff" opacity=".85"/></g></g>`).join('');
        break;
      case 'core_gravity_guillotine':
        extra = '<path d="M14 32v70M23 32v70M97 32v70M106 32v70" stroke="#d2e5f1" stroke-width=".8"/>' +
          `<g class="cubie-motion motion-blade"><path d="M28 21h63v9L28 44Z" fill="none" stroke="#fff" stroke-width=".85"/><path d="m29 42 62-13" stroke="#b8ffff" stroke-width="1.5"/></g>` +
          [18,102].map(x=>[36,98].map(y=>rivet(x,y)).join('')).join('');
        break;
      case 'core_photon_rain':
        extra = '<path d="M20 25Q60-10 100 25M37 24Q43 10 59 9M63 9Q79 11 84 24" fill="none" stroke="#d5ffff" stroke-width="1.1"/>' +
          [[7,40],[111,60],[19,93],[101,97]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="cubie-motion motion-rain" style="animation-delay:${-i*.5}s"><path d="M0-7V2" stroke="#adf6ff" stroke-width=".8"/><circle cy="4" r="1.5" fill="#f1ffff"/></g></g>`).join('');
        break;
      case 'core_crossfire_engine':
        extra = '<path d="M47 19h26v7H47Z" fill="none" stroke="#ffe6d1" stroke-width=".8"/>' +
          [27,93].map(x=>rivet(x,35)+rivet(x,100)).join('') + pulse(gem(60,23,'#ffe3ab'));
        break;
      case 'core_dark_matter_mines':
        extra = [33,88].map((x,i)=>`<g class="cubie-motion attack-glimmer" style="animation-delay:${-i*.8}s"><circle cx="${x}" cy="20" r="12" fill="none" stroke="#e1bdff" stroke-width=".7" stroke-dasharray="2 3"/><circle cx="${x}" cy="20" r="5" fill="none" stroke="#ffa6e5" stroke-width="1"/><path d="M${x-2} 18h4v4h-4Z" fill="#fff0ff"/></g>`).join('') + flow('M28 99l7-7 7 7 7-7 7 7 7-7 7 7 7-7 7 7 7-7','#efc9ff');
        break;
      case 'core_polarity_inversion':
        extra = '<path d="M60 31v72" stroke="#e8ffff" stroke-width=".8" opacity=".6"/><path d="M10 45v38q0 10 10 10M110 45v38q0 10-10 10" fill="none" stroke="#e3d6ff" stroke-width=".8"/>' +
          flow('M12 45V83Q12 91 20 91','#a3ffff') + flow('M108 45V83Q108 91 100 91','#ffb8ea') +
          pulse('<path d="M25 35h16M33 30v10M79 35h16" stroke="#fff" stroke-width="1"/>');
        break;
      case 'core_orbital_saws':
        rear = '<g class="cubie-motion motion-spin" style="transform-origin:60px 68px;animation-duration:8s"><circle cx="60" cy="68" r="49" fill="none" stroke="#e8f5ff" stroke-width="1"/>' +
          Array.from({length:20},(_,i)=>`<path d="M60 13l3 8" transform="rotate(${i*18} 60 68)" stroke="#d4e5ee" stroke-width="1"/>`).join('') + '</g>';
        extra = [34,86].map(x=>rivet(x,36)+rivet(x,100)).join('') + flow('M40 100H80','#c4ffff');
        break;
      case 'core_echo_protocol':
        rear = [0,1].map(i=>`<g class="cubie-motion motion-echo" style="animation-delay:${-i*1.4}s"><rect x="${7+i*6}" y="${10+i*9}" width="80" height="80" rx="14" fill="none" stroke="#c7fff6" stroke-width="1" opacity=".6"/></g>`).join('');
        extra = [7,113].map((x,i)=>`<g transform="translate(${x} 60)"><g class="cubie-motion attack-glimmer" style="animation-delay:${-i}s"><path d="M-2-12q-9 12 0 24M3-17q-14 17 0 34" fill="none" stroke="#c5ffff" stroke-width=".8"/></g></g>`).join('');
        break;
      case 'core_lens_fracture':
        extra = '<path d="M34 29 44 10 56 28M66 28 76 14 90 29M44 10l4 18M76 14l7 15" fill="none" stroke="#fff" stroke-width="1"/>' +
          '<path d="M24 44 39 33 47 48M96 87 82 103 75 91" fill="none" stroke="#b8ffff" stroke-width=".7"/>' +
          [0,1].map(i=>pulse(gem(i?108:12,i?85:50,i?'#d4b7ff':'#a6efff'),-i*1.3)).join('');
        break;
      case 'core_total_collapse':
        extra = '<path d="m29 28 9 13-9 4 8 8M91 28 82 40l10 7-7 7M28 103l12-12-7-4M92 103 80 92l8-6" fill="none" stroke="#ffdcf3" stroke-width="1"/>' +
          [0,1,2,3].map(i=>`<g transform="translate(${i%2?111:9} ${38+Math.floor(i/2)*54})"><g class="cubie-motion motion-hover" style="animation-delay:${-i*.8}s"><path d="M0-5 4-1 2 5-4 2Z" fill="#ba82c0" stroke="#ffd8ed" stroke-width=".8"/></g></g>`).join('');
        rear = '<ellipse class="cubie-motion attack-orbit-halo" cx="60" cy="67" rx="61" ry="55" fill="none" stroke="#d39bd7" stroke-width="1" stroke-dasharray="2 8"/>';
        break;
    }
    // Give each accessory its own beveled material instead of flattening the
    // entire character with a filter. CSS color swaps still override these fills.
    let materialDefs = '', index = 0;
    const materials = new Map();
    const polish = markup => markup.replace(/fill="(#[a-f\d]{6})"/gi, (_, color) => {
      if (!materials.has(color)) {
        const name = `material-${index++}`;
        materials.set(color, name);
        materialDefs += `<linearGradient id="${id(name)}" x2=".75" y2="1"><stop stop-color="${tint(color,[255,255,255],.45)}"/><stop offset=".32" stop-color="${color}"/><stop offset=".78" stop-color="${tint(color,[12,23,45],.22)}"/><stop offset="1" stop-color="${tint(color,[255,255,255],.18)}"/></linearGradient>`;
      }
      return `fill="${url(materials.get(color))}"`;
    });
    const detail = polish(enhanced?.detail || item.detail);
    const back = polish(enhanced?.back ?? item.back ?? '') + rear;
    const shell = key === 'pumpkin_color_memory'
      ? `<rect x="20" y="28" width="80" height="80" fill="${url('clear-shade')}"/>`
      : `<rect x="20" y="28" width="80" height="80" fill="${url('shell')}"/>`;
    const defs = `<defs><clipPath id="${id('body')}">${item.body}</clipPath>${materialDefs}<linearGradient id="${id('shell')}" x2=".7" y2="1"><stop stop-color="${light}"/><stop offset=".35" stop-color="${item.color}"/><stop offset="1" stop-color="${tint(item.color,[25,35,65],.35)}"/></linearGradient><linearGradient id="${id('clear-shade')}" x2=".8" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#142741" stop-opacity=".22"/></linearGradient></defs>`;
    const finish = `<g class="attack-finish" clip-path="${url('body')}"><path d="M25 48V41q0-8 9-8h45M95 86v9q0 8-9 8H43" fill="none" stroke="${light}" stroke-width="1.1" opacity=".8"/><path d="M23 51v43q0 11 11 11h49" fill="none" stroke="${dark}" stroke-width=".7" opacity=".65"/></g>`;
    return { ...enhanced, sideColor: tint(item.color,[22,35,58],.48), shadowColor: tint(item.color,[15,23,40],.75),
      back: defs + back,
      detail: `<g clip-path="${url('body')}">${shell}</g>${detail}${finish}<g class="attack-fine-detail">${extra}</g>` };
  }
  function faceBlush(item) {
    if(item.id==='shop_dbtv')return '<g class="cubie-blush" fill="#f17f99"><ellipse cx="44" cy="85" rx="8" ry="5"/><ellipse cx="101" cy="85" rx="7" ry="5"/></g>';
    const [left, right, y, rx, ry] = item.id === 'golden_hand' ? [50, 101, 113, 9, 5]
      : ['diamond', 'star'].includes(item.id) ? [36, 109, 84, 10, 6]
      : item.id === 'shop_space_junk' ? [40, 103, 84, 8, 5]
      : item.id === 'shop_hacker' ? [30, 119, 80, 10, 5]
      : [30, 115, 86, 14.5, 8];
    return `<g class="cubie-blush" fill="#f17f99"><ellipse cx="${left}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${right}" cy="${y}" rx="${rx}" ry="${ry}"/></g>`;
  }
  function puzzleCubeSvg() {
    const palette = ['#ee5254', '#f5a43c', '#ffe064', '#55c780', '#548eea', '#f1f3ef'];
    // A fixed, balanced scramble keeps previews stable across renders and reloads.
    const stickers = Array.from({length:54}, (_,i) => palette[Math.floor(i/9)]);
    let seed = 72841;
    for (let i = stickers.length-1; i > 0; i--) {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      const j = seed % (i+1);
      [stickers[i],stickers[j]] = [stickers[j],stickers[i]];
    }
    let sticker = 0;
    const sides = ['front','right','back','left','top','bottom'];
    const layers = [0,1,2].map(row => {
      const blocks = Array.from({length:9}, (_,block) => {
        const column = block % 3, depth = Math.floor(block / 3);
        const faces = sides.map(side => {
          const external = {front:depth===2, back:depth===0, left:column===0,
            right:column===2, top:row===0, bottom:row===2}[side];
          // Hidden block walls intersect when a slice turns. Only draw its shell.
          if (!external) return '';
          const color = stickers[sticker++];
          const tile = external ? `<rect class="puzzle-sticker" data-color="${color}" x="1.5" y="1.5" width="33" height="33" rx="2.3" fill="${color}"/><path d="M4 13V5q0-1 1-1h24" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".8"/><path d="M32 22v8q0 2-2 2H9" fill="none" stroke="#101820" stroke-opacity=".22" stroke-width=".8"/>` : '';
          return `<div class="puzzle-face puzzle-face-${side}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" fill="#28333e"/>${tile}</svg></div>`;
        }).join('');
        return `<div class="puzzle-block" style="left:${column*36}px;transform:translateZ(${(depth-1)*36}px)">${faces}</div>`;
      }).join('');
      // A single solid cap closes each hidden horizontal surface. Shared block
      // faces would otherwise leave seams and z-fighting inside the turning slice.
      const caps = (row > 0 ? '<div class="puzzle-cap puzzle-cap-top"></div>' : '')
        + (row < 2 ? '<div class="puzzle-cap puzzle-cap-bottom"></div>' : '');
      return `<div class="puzzle-layer puzzle-layer-${row}" style="top:${row*36-54}px">${blocks}${caps}</div>`;
    }).join('');
    // The expression is composited above the solid slices, so no rotating
    // edge can carry an eye away or draw a seam across Cubie's smile.
    const expression = '<div class="puzzle-face-overlay"><div class="puzzle-face-anchor"><div class="puzzle-expression"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 145 145"><g class="cubie-eyes" fill="#17251a" stroke="#fff4d5" stroke-width="1" paint-order="stroke"><rect x="35" y="48" width="17" height="26"/><rect x="93" y="48" width="17" height="26"/></g><path class="cubie-smile" d="M52 90h9v7h23v-7h9v14H52Z" fill="#17251a" stroke="#fff4d5" stroke-width="1" paint-order="stroke"/><g class="cubie-blush" fill="#f17f99"><ellipse cx="30" cy="86" rx="14.5" ry="8"/><ellipse cx="115" cy="86" rx="14.5" ry="8"/></g></svg></div></div></div>';
    return `<svg class="cubie-custom-art" data-custom="shop_puzzle_cube" viewBox="0 0 145 145" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g class="cubie-float"><foreignObject width="145" height="145" class="puzzle-volume"><div xmlns="http://www.w3.org/1999/xhtml" class="puzzle-scene"><div class="puzzle-cube">${layers}</div>${expression}</div></foreignObject></g></svg>`;
  }
  function discoSphereSvg() {
    const colors = ['#b6bbc4', '#d0d3d9', '#a6adb8', '#c3c6cd', '#dde0e5', '#b5b8c5'];
    const radius = 64, rows = 12, columns = 24;
    const radians = Math.PI / 180;
    const halfLongitude = Math.PI / columns;
    const fixed = value => Number(value.toFixed(4));
    const tiles = [];
    for (let row = 0; row < rows; row++) {
      const top = (90 - row * 180 / rows) * radians;
      const bottom = top - Math.PI / rows;
      const yTop = -radius * Math.sin(top), yBottom = -radius * Math.sin(bottom);
      const zTop = radius * Math.cos(top) * Math.cos(halfLongitude);
      const zBottom = radius * Math.cos(bottom) * Math.cos(halfLongitude);
      const topWidth = 2 * radius * Math.cos(top) * Math.sin(halfLongitude);
      const bottomWidth = 2 * radius * Math.cos(bottom) * Math.sin(halfLongitude);
      const width = Math.max(topWidth, bottomWidth);
      const height = Math.hypot(yBottom - yTop, zBottom - zTop);
      const tilt = Math.atan2(zBottom - zTop, yBottom - yTop) / radians;
      // Trapezoids share exact spherical corner positions, including the poles.
      const points = [[(width-topWidth)/2,0],[(width+topWidth)/2,0],
        [(width+bottomWidth)/2,height],[(width-bottomWidth)/2,height]]
        .map(point => point.map(fixed).join(',')).join(' ');
      for (let column = 0; column < columns; column++) {
        const longitude = -180 + (column + .5) * 360 / columns;
        const eye = Math.abs(longitude) === 22.5 && (row === 4 || row === 5);
        const smile = (row === 7 && Math.abs(longitude) <= 22.5)
          || (row === 6 && Math.abs(longitude) === 22.5);
        const tile = `<polygon points="${points}" fill="${colors[(row*7+column*11+(row*column)%5)%colors.length]}" stroke="#747d8b" stroke-width=".6"/>`;
        const face = eye ? `<g class="cubie-eyes"><rect x="${fixed(width*.12)}" y="0" width="${fixed(width*.76)}" height="${fixed(height*(row === 5 ? .55 : 1))}" fill="#253449"/></g>`
          : smile ? `<polygon class="cubie-smile" points="${points}" fill="#253449"/>` : '';
        const blush = row === 6 && [37.5, 52.5].includes(Math.abs(longitude))
          ? `<g class="cubie-blush"><polygon points="${points}" fill="#f17f99"/></g>` : '';
        const transform = `translate(-50%, -50%) rotateY(${longitude}deg) translate3d(0, ${fixed((yTop+yBottom)/2)}px, ${fixed((zTop+zBottom)/2)}px) rotateX(${fixed(tilt)}deg)`;
        tiles.push(`<div class="disco-tile" style="width:${fixed(width)}px;height:${fixed(height)}px;transform:${transform}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fixed(width)} ${fixed(height)}">${tile}${face}${blush}</svg></div>`);
      }
    }
    return `<svg class="cubie-custom-art" data-custom="shop_disco" viewBox="0 0 145 145" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g class="cubie-float"><foreignObject x="0" y="0" width="145" height="145" class="disco-volume"><div xmlns="http://www.w3.org/1999/xhtml" class="disco-scene"><div class="disco-sphere">${tiles.join('')}</div><div class="disco-shading"></div></div></foreignObject></g></svg>`;
  }
  function threeDCubieSvg() {
    return '<svg class="cubie-custom-art" data-custom="three_d" viewBox="0 0 145 145" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="cubie-3d-float"><path d="M72 8 132 40 72 72 12 40Z" fill="#dfffad" stroke="#eaffc9" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M72 72 132 40V106L72 138Z" fill="#719e47" stroke="#517c34" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M12 40 72 72V138L12 106Z" fill="#b8eb77" stroke="#8dbb55" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M12 40 72 72 132 40M72 72V138" fill="none" stroke="#efffc9" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<g transform="matrix(.413793 .220690 0 .455172 12 40)"><g class="cubie-eyes" fill="#263c22"><rect x="35" y="48" width="17" height="26"/><rect x="93" y="48" width="17" height="26"/></g>' +
      '<path class="cubie-smile" d="M52 90h9v7h23v-7h9v14H52Z" fill="#263c22"/>' +
      '<g class="cubie-blush" fill="#f17f99"><ellipse cx="30" cy="86" rx="14.5" ry="8"/><ellipse cx="115" cy="86" rx="14.5" ry="8"/></g></g></g></svg>';
  }
  function thumbnail(item) {
    if (!['shop_disco','shop_puzzle_cube'].includes(item.id)) return svg(item);
    const uid=`portrait-${++artId}`,colors=['#e9d6ff','#b5e7f0','#f5cfdf','#c1c5ed','#eaeffc','#a9b9d2'];
    const tiles=Array.from({length:64},(_,i)=>`<rect x="${18+i%8*14}" y="${18+Math.floor(i/8)*14}" width="13" height="13" rx="1" fill="${colors[(i*7+Math.floor(i/8))%colors.length]}"/>`).join('');
    const body=item.id==='shop_disco'?`<defs><clipPath id="${uid}"><circle cx="74" cy="74" r="55"/></clipPath><radialGradient id="${uid}-light" cx=".3" cy=".2"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#172c50" stop-opacity=".6"/></radialGradient></defs><g clip-path="url(#${uid})">${tiles}</g><circle cx="74" cy="74" r="55" fill="url(#${uid}-light)" stroke="#e3efff" stroke-width="2"/>`:`<path d="M20 36 61 16 126 33 86 56Z" fill="#f4cd72"/><path d="M86 56 126 33v70l-40 25Z" fill="#e47c83"/><path d="M20 36 86 56v72l-66-22Z" fill="#83caac"/><path d="m42 26 65 18m-44-27 43 16M42 43v70m22-63v70M20 60l66 21m-66 3 66 21m14-58v72m13-80v72M86 80l40-25m-40 49 40-25" stroke="#24354a" stroke-width="3"/>`;
    return `<svg class="cubie-thumbnail" data-custom="${item.id}" viewBox="0 0 145 145" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}<g fill="#1c2b40"><rect x="45" y="62" width="10" height="16" rx="3"/><rect x="85" y="62" width="10" height="16" rx="3"/></g><path d="M56 91q15 15 30 0" fill="none" stroke="#1c2b40" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  function moonveilPortrait(uid, item) {
    const outline = 'M57 76C45 48 27 34 6 27Q3 48 14 66L9 68Q19 84 36 86Q14 97 17 112Q26 121 40 106Q35 121 25 136Q48 131 55 102Z';
    const antenna = `<g stroke-linejoin="round">
      <path d="M56 54Q54 33 34 17Q44 19 50 28L47 19Q55 25 56 37L58 29Q61 38 56 54Z" fill="url(#${uid}-plume)" stroke="#d9ebcd" stroke-width=".8"/>
      <path d="M55 51Q52 32 36 19m17 22-10-7m8 1-11-9m14 18 3-8" fill="none" stroke="#5b6486" stroke-width="1.2" stroke-linecap="round"/>
    </g>`;
    const wing = `<path d="${outline}" fill="url(#${uid}-glass)" stroke="#bbefde" stroke-width="1.5"/>
      <g clip-path="url(#${uid}-wing-cut)">
        <path d="M4 31Q12 51 34 58T61 78L55 67Q42 49 24 43T4 31Z" fill="url(#${uid}-opal)"/>
        <path d="M13 108Q31 108 43 88L55 84Q44 117 19 124Z" fill="url(#${uid}-opal)"/>
        <path class="moonveil-reflection" d="M-31 18h7l64 120H26Zm11 0h3l64 120h-6Z" fill="#e0ffff" opacity=".32"/>
      </g>
      <path d="M7 29Q23 55 54 76L17 66ZM18 111L51 86L37 104Z" fill="#b2ffe8" opacity=".45"/>
      <path d="M8 30L25 65L53 78M14 66L25 65L37 85M25 65L18 45M18 111L37 85L50 86M26 134Q43 113 45 102" fill="none" stroke="#253b65" stroke-width="1.5"/>
      <path d="M8 31Q10 47 14 54T22 65Q26 70 34 74M12 70Q20 83 37 83M18 109Q27 115 39 99M28 131Q40 120 46 105" fill="none" stroke="#254660" stroke-width="3.3"/>
      <path d="M8 31Q10 47 14 54T22 65Q26 70 34 74M12 70Q20 83 37 83M18 109Q27 115 39 99M28 131Q40 120 46 105" fill="none" stroke="#e7e8b8" stroke-width="1.55" stroke-linecap="round" stroke-dasharray=".6 3.2"/>
      <path d="M11 34Q19 36 27 44Q18 44 11 34Zm21 15 8 6-2 3-6-9ZM21 106l6-5-2 6Z" fill="#f5ebdc" opacity=".67"/>
      <path d="M18 52Q30 50 36 64Q23 66 18 52Z" fill="#162d56" stroke="#ffe8ae"/>
      <path d="M21 53Q28 53 33 62Q25 62 21 53Z" fill="url(#${uid}-opal)"/>
      <circle cx="27" cy="58" r="2.1" fill="#284366"/><circle cx="26.4" cy="57" r="1" fill="#fffadd"/>
      <path d="M20 98q6-8 14-9-2 11-11 15Z" fill="#253c65" stroke="#88e2cb"/>
      <path d="M24 100q4-6 7-7-1 5-7 7Z" fill="#eab6f6"/>
      <path d="M9 33q3 10 9 15m-5 22q3 6 10 9m7 46 8-15" fill="none" stroke="#fff9d1" stroke-linecap="round" opacity=".8"/>
      <path d="M14 75l4 1m3 2 4 1m-3 24 3-3" fill="none" stroke="#faffdf" stroke-width="1.7" stroke-linecap="round"/>`;
    return `<defs>
      <linearGradient id="${uid}-plume" x2=".75" y2=".9"><stop stop-color="#f9edd3"/><stop offset=".35" stop-color="#d5b9e7"/><stop offset=".66" stop-color="#75c7cc"/><stop offset="1" stop-color="#3a466e"/></linearGradient>
      <radialGradient id="${uid}-iris" cx=".36" cy=".23" r=".8"><stop stop-color="#f5fff0"/><stop offset=".38" stop-color="#aef7dc"/><stop offset=".75" stop-color="#58c1c7"/><stop offset="1" stop-color="#7779b6"/></radialGradient>
      <clipPath id="${uid}-wing-cut"><path d="${outline}"/></clipPath>
      <linearGradient id="${uid}-opal" x2=".9" y2=".6"><stop stop-color="#ffdcff"/><stop offset=".3" stop-color="#be9eff"/><stop offset=".55" stop-color="#79f3e6"/><stop offset=".82" stop-color="#f3ffe1"/><stop offset="1" stop-color="#84b2ec"/></linearGradient>
      <radialGradient id="${uid}-moonlight"><stop stop-color="#b3fff2" stop-opacity=".38"/><stop offset=".5" stop-color="#78bfd5" stop-opacity=".12"/><stop offset="1" stop-color="#8791ef" stop-opacity="0"/></radialGradient>
      <linearGradient id="${uid}-glass" x2=".7" y2="1"><stop stop-color="#ecffcf"/><stop offset=".26" stop-color="#72e1d8"/><stop offset=".52" stop-color="#5765b1"/><stop offset=".76" stop-color="#c29ce8"/><stop offset="1" stop-color="#254272"/></linearGradient>
      <linearGradient id="${uid}-velvet" x2=".5" y2="1"><stop stop-color="#546790"/><stop offset=".38" stop-color="#243858"/><stop offset="1" stop-color="#0e1e38"/></linearGradient>
    </defs>
    <ellipse cx="71" cy="69" rx="69" ry="63" fill="url(#${uid}-moonlight)"/>
    <g class="moonveil-dust" fill="#c6fff2"><circle cx="16" cy="89" r="1.2"/><circle cx="31" cy="23" r=".8"/><circle cx="109" cy="111" r="1.2"/><circle cx="122" cy="35" r=".9"/><circle cx="63" cy="30" r="1.2"/></g>
    <g class="moonveil-wings">${wing}<g transform="translate(145 0) scale(-1 1)">${wing}</g></g>
    ${antenna}<g transform="translate(145 0) scale(-1 1)">${antenna}</g>
    <path d="M42 63Q42 56 49 52L85 43Q90 42 96 46L106 54V96L96 107L56 114L42 104Z" fill="#465374" stroke="#d4e2c3" stroke-width="1.6"/>
    <path d="M44 60L87 50L96 57V102L52 111L44 103Z" fill="url(#${uid}-velvet)" stroke="#9dd7cd"/>
    <path d="M42 62l7-9 38-9 12 7-51 14Z" fill="url(#${uid}-plume)"/>
    <path d="m50 56 15-4-9 6Zm16-4 17-5-12 8Z" fill="#fff1d6" opacity=".68"/>
    <path d="m98 62 5-4v34l-5 7Z" fill="#223753" stroke="#97c6c0" stroke-width=".7"/>
    <path d="m100 65 1.5 2-1.5 3-1.2-2Zm0 9 1.5 2-1.5 3-1.2-2Zm0 9 1.5 2-1.5 3-1.2-2Z" fill="#cca9e0"/>
    <path d="M45 62l42-11 7 5-46 17Z" fill="url(#${uid}-opal)" opacity=".34"/>
    <path d="M46 93l6 9 35-8-8 7-27 7-6-6Z" fill="#698a9d" opacity=".45"/>
    <path d="M48 105q18 22 39-6M54 108q12 24 27-4" fill="none" stroke="#cfbc92" stroke-width=".92"/>
    <g class="moonveil-locket"><circle cx="68" cy="115" r="2.3" fill="none" stroke="#ebcf96"/>
    <path d="M68 116l4 5-4 7-4-7Z" fill="url(#${uid}-opal)" stroke="#f5edc7" stroke-width=".75"/>
    <path d="m68 117 0 9-3-5Z" fill="#c9f6ed"/><circle cx="68" cy="129.2" r="1" fill="#f6dc9c"/></g>
    <path d="M45 61L89 51L101 55M97 61L103 58V94L97 100" fill="none" stroke="#e1efc8" stroke-opacity=".65"/>
    <path d="M44 60Q57 68 65 61L72 65L79 57L91 54M47 98Q60 108 71 102L84 95" fill="none" stroke="#bcad81"/>
    ${item.detail}
    <path d="m48 73 4-4 9-1m14-1 4-4 10-1" fill="none" stroke="#adc3cb" stroke-width="1.2" stroke-linecap="round"/>
    <g class="cubie-eyes" fill="url(#${uid}-iris)" stroke="#cee8dd" stroke-width=".7">
      <rect x="50" y="73" width="10" height="14" rx="4"/><rect x="78" y="68" width="10" height="14" rx="4"/>
      <path d="M52 75h3l-2 3h-1Zm28-5h3l-2 3h-1Z" fill="#fff" stroke="none"/>
    </g>
    <g fill="#a3ccce"><circle cx="49" cy="91" r=".85"/><circle cx="52" cy="92.2" r=".65"/><circle cx="55" cy="91.3" r=".7"/><circle cx="84" cy="86" r=".7"/><circle cx="88" cy="86.2" r=".85"/></g>
    <path class="cubie-smile" d="M60 89q8 8 16-3" fill="none" stroke="#fff3d2" stroke-width="3" stroke-linecap="round"/>
    <g class="cubie-blush" fill="#ff92c3"><ellipse cx="51" cy="91" rx="5" ry="2.5"/><ellipse cx="86" cy="85" rx="5" ry="2.5"/></g>
    <circle cx="73" cy="25" r="18" fill="url(#${uid}-moonlight)"/>
    <path d="M59 25a14 14 0 0 1 25-8m3 7a14 14 0 0 1-22 13" stroke="#d2eecf" stroke-width=".65" fill="none"/>
    <path d="M74 16a9 9 0 1 0 8 10A8 8 0 0 1 74 16Z" fill="#fff1bb"/>
    <path d="M20 19l1 3 3 1-3 1-1 3-1-3-3-1 3-1ZM119 96l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#dffff4"/>`;
  }

  function solsticePortrait(uid, item) {
    const rays = Array.from({length:16}, (_,i) =>
      `<g transform="rotate(${i * 22.5} 72 70)"><path d="M68 22L72 ${i%2 ? 9 : 3}L76 22L72 29Z" fill="url(#${uid}-gold)" stroke="#e5af67" stroke-width=".7"/><path d="M72 ${i%2 ? 10 : 4}V28l4-6Z" fill="#8c4636" opacity=".72"/><path d="m72 18 2 4-2 3-2-3Z" fill="#fff0ad"/></g>`).join('');
    const satellites = Array.from({length:6}, (_,i) =>
      `<g transform="rotate(${i*60} 72 70)"><path d="M72 20l3.6 4.5L72 29l-3.6-4.5Z" fill="${i%2 ? '#a8e9df' : '#ffc2aa'}" stroke="#ffdc92"/><path d="M72 21v6l-2.2-2.6Z" fill="#fff4c7"/></g>`).join('');
    const pauldron = `<g stroke-linejoin="round">
      <path d="M21 65Q27 54 38 56l8 9-4 17-10 9-5-13Z" fill="url(#${uid}-gold)" stroke="#fff0ad" stroke-width="1.1"/>
      <path d="M23 65q8-10 16-6l3 5-10 4Z" fill="#ffdd9c"/>
      <path d="m25 68 8 2 9-4-2 8-8 8Z" fill="#7f3643" stroke="#9e683c"/>
      <path d="m29 70 4-3 5 3-5 7Z" fill="url(#${uid}-jewel)" stroke="#fff0b2" stroke-width=".85"/>
      <path d="M29 80l4 6 6-7m-6 7-1 4" fill="none" stroke="#fff1b5"/>
    </g>`;
    const mantle = `<path d="M53 72Q35 67 21 57Q21 85 36 104L28 99Q36 117 55 126L49 114L66 125Z" fill="url(#${uid}-ruby)" stroke="#e7ad74" stroke-width="1.4"/>
      <path d="M23 60q15 16 30 18l5 26Q33 95 23 60Z" fill="#e87e69" opacity=".55"/>
      <path d="M28 77q7 9 18 14l7 14Q38 99 28 77Zm8 25 19 13 6 8Q46 119 36 102Z" fill="#581e48"/>
      <path d="M26 74q9 23 27 34M30 95l20 19M40 112l13 9" stroke="#6e2543" stroke-width="3" fill="none"/>
      <path d="M26 74q9 23 27 34M30 95l20 19M40 112l13 9" stroke="#efc787" stroke-width="1.1" stroke-linecap="round" stroke-dasharray=".7 2.1" fill="none"/>
      <path d="M24 64Q35 94 51 104M29 82Q43 106 54 110M36 100l19 16" fill="none" stroke="#ffd49b" stroke-width="1.2"/>`;
    return `<defs>
      <radialGradient id="${uid}-jewel" cx=".3" cy=".2" r=".85"><stop stop-color="#fff6ce"/><stop offset=".24" stop-color="#ff92a0"/><stop offset=".58" stop-color="#df395c"/><stop offset="1" stop-color="#6c193b"/></radialGradient>
      <linearGradient id="${uid}-ivory" x2=".3" y2="1"><stop stop-color="#fff9da"/><stop offset=".45" stop-color="#e6cc99"/><stop offset="1" stop-color="#a67860"/></linearGradient>
      <radialGradient id="${uid}-corona"><stop offset=".45" stop-color="#e98447" stop-opacity=".05"/><stop offset=".68" stop-color="#ffb55a" stop-opacity=".3"/><stop offset="1" stop-color="#ff8a44" stop-opacity="0"/></radialGradient>
      <clipPath id="${uid}-face-cut"><path d="M44 63l8-7 38-4 6 6v41l-7 7-36 4-9-8Z"/></clipPath>
      <linearGradient id="${uid}-gold" x2=".8" y2=".8"><stop stop-color="#8e4932"/><stop offset=".26" stop-color="#f6c176"/><stop offset=".45" stop-color="#fff7c4"/><stop offset=".57" stop-color="#c38a49"/><stop offset=".84" stop-color="#ffd99a"/><stop offset="1" stop-color="#925839"/></linearGradient>
      <linearGradient id="${uid}-ruby" x2=".8" y2="1"><stop stop-color="#ffad82"/><stop offset=".34" stop-color="#b84255"/><stop offset=".68" stop-color="#682346"/><stop offset="1" stop-color="#271c39"/></linearGradient>
      <linearGradient id="${uid}-enamel" x2=".7" y2="1"><stop stop-color="#4d4860"/><stop offset=".45" stop-color="#252942"/><stop offset="1" stop-color="#0d182c"/></linearGradient>
    </defs>
    <circle cx="72" cy="70" r="70" fill="url(#${uid}-corona)"/>
    <circle cx="72" cy="70" r="45" fill="#3a2537" stroke="#a96549" stroke-width=".8"/>
    <g class="solstice-dial">${rays}<circle cx="72" cy="70" r="46" fill="none" stroke="url(#${uid}-gold)" stroke-width="3"/>
      <circle cx="72" cy="70" r="41" fill="none" stroke="#efbb75" stroke-dasharray="1 4" stroke-width="3"/></g>
    <g class="solstice-orrery"><circle cx="72" cy="70" r="45.5" fill="none" stroke="#824539" stroke-width="3.6" stroke-dasharray="35 12.65"/>
      ${satellites}<path d="M27 69a45 45 0 0 1 33-43m28 2a45 45 0 0 1 26 25" fill="none" stroke="#fff3c1" stroke-width=".9"/></g>
    ${mantle}<g transform="translate(144 0) scale(-1 1)">${mantle}</g>
    ${pauldron}<g transform="translate(145 -4) scale(-1 1)">${pauldron}</g>
    <path d="M40 61l10-12 41-4 15 13v42l-12 12-42 4-12-10Z" fill="url(#${uid}-gold)" stroke="#ffdea0" stroke-width="1.3"/>
    <path d="M44 63l8-7 38-4 6 6v41l-7 7-36 4-9-8Z" fill="url(#${uid}-enamel)" stroke="#875941"/>
    <g clip-path="url(#${uid}-face-cut)">
      <path d="M39 64Q57 67 98 47L95 58Q65 72 40 72Z" fill="#ba9fa7" opacity=".36"/>
      <path class="solstice-reflection" d="M13 42h8l47 75H54Zm12 0h3l47 75h-4Z" fill="#fff1db" opacity=".15"/>
      <path d="M45 87l12 13 15 .5 18-12M45 91l11 13 15 1 17-10" fill="none" stroke="#92755f" stroke-width=".7"/>
    </g>
    <path d="M99 62l5-4v40l-5 6Z" fill="#793d42"/>
    <path d="M44 63l8-7 38-4M47 95l6 10 33-3" fill="none" stroke="#ffe2a1" stroke-width="1.4"/>
    <path d="M42 41l14 8 4-18 12 15 13-22 4 20 13-12-7 22-43 5Z" fill="url(#${uid}-gold)" stroke="#fff0b8" stroke-width="1.2"/>
    <path d="m45 44 11 7 4-16 4 16 8-2 12-21-3 19 8-1 11-11-6 14-41 6Z" fill="#99563b" opacity=".8"/>
    <path d="m47 46 9 4m5-13 4 11m18-17-6 13" fill="none" stroke="#fff7d1" stroke-width="1.1"/>
    <path d="M53 53l39-5-2 5-36 4Z" fill="#973747"/>
    <g fill="url(#${uid}-ivory)" stroke="#683c3f" stroke-width=".5"><circle cx="56" cy="53.6" r="1.65"/><circle cx="62" cy="52.8" r="1.7"/><circle cx="68" cy="52" r="1.75"/><circle cx="84" cy="50" r="1.7"/><circle cx="90" cy="49.3" r="1.55"/></g>
    ${item.detail}
    <path class="solstice-glint" d="m79 41 1.1 3.7 3.9.9-3.8 1.2-.8 4-1.3-3.7-4-.8 3.8-1.4Z" fill="#fffada"/>
    <path d="M50 70q5-5 13-4m13 0q7-6 14-5" fill="none" stroke="url(#${uid}-gold)" stroke-width="2.2" stroke-linecap="round"/>
    <g class="cubie-eyes" fill="url(#${uid}-ivory)" stroke="#fff2c3" stroke-width=".75"><rect x="53" y="70" width="9" height="13" rx="3"/><rect x="78" y="67" width="9" height="13" rx="3"/>
      <path d="M54 72h3l-2 3h-1Zm25-3h3l-2 3h-1Z" fill="#fff" stroke="none"/></g>
    <path class="cubie-smile" d="M62 86q8 8 16-2" fill="none" stroke="#fff0bc" stroke-width="3" stroke-linecap="round"/>
    <g class="cubie-blush" fill="#fb8d87"><ellipse cx="52" cy="87" rx="5" ry="2.5"/><ellipse cx="87" cy="83" rx="5" ry="2.5"/></g>
    <path d="M50 107l21 7 23-12-8 14-15 13-14-10Z" fill="url(#${uid}-gold)" stroke="#ffe4a9"/>
    <path d="m51 108 6 2 3 5-5-1Zm8 4 5 1 3 5-5-1Zm27-8 6-2-4 6-5 1Zm-7 6 5-2-3 5-5 2Z" fill="#703e40" stroke="#ffe5aa" stroke-width=".6"/>
    <circle cx="71" cy="116" r="6.8" fill="#37263b" stroke="#ffde9d" stroke-width="1.3"/>
    <g class="solstice-balance" fill="none" stroke="#ddab63">
      <circle cx="71" cy="116" r="4.8"/><path d="M71 111v10m-4.4-7.5 8.8 5m-8.8 0 8.8-5" stroke-width="1.1"/>
    </g>
    <circle cx="71" cy="116" r="1.7" fill="url(#${uid}-jewel)" stroke="#ffefa7" stroke-width=".6"/>
    <g transform="translate(17.75 39) scale(.75)"><path d="M71 114l8 2-8 10-6-8Z" fill="#f5786d"/><path d="M71 114v12l-6-8Z" fill="#a82a50"/></g>`;
  }

  function svg(item) {
    if (item.portrait) return `<svg class="cubie-custom-art" data-custom="${item.id}" viewBox="0 0 145 145" width="145" height="145" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${item.portrait('portrait-'+(++artId), item)}</svg>`;
    if(item.id==='shop_invisible')return '<svg class="cubie-custom-art" data-custom="shop_invisible" viewBox="0 0 145 145" xmlns="http://www.w3.org/2000/svg"><g class="cubie-eyes" fill="#e5fff5"><rect x="35" y="48" width="17" height="26"/><rect x="93" y="48" width="17" height="26"/></g></svg>';
    if(item.id==='shop_retro')return '<svg class="cubie-custom-art retro-cubie" data-custom="shop_retro" viewBox="0 0 32 32" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><path d="M4 2h24v2h2v24h-2v2H4v-2H2V4h2Z" fill="#0f380f"/><path d="M5 4h22v2h1v20h-2v2H5v-2H4V6h1Z" fill="#8bac0f"/><path d="M6 6h20v17H6Z" fill="#9bbc0f"/><path class="cubie-eyes" d="M8 10h4v7H8ZM21 10h4v7h-4Z" fill="#0f380f"/><path class="cubie-smile" d="M12 20h3v2h6v-2h3v4H12Z" fill="#0f380f"/><path d="M6 26h20M6 8h2M25 22h2" stroke="#306230" stroke-width="2"/></svg>';

    if (item.id === 'shop_puzzle_cube') return puzzleCubeSvg();
    if (item.id === 'three_d') return threeDCubieSvg();
    if (item.id === 'shop_disco') return discoSphereSvg();
    const uid = ++artId;
    const enhanced = polishAttackArt(item, animatedArt(item, uid), uid);
    let detail = enhanced?.detail || item.detail;
    const back = enhanced?.back ?? item.back ?? "";
    const faceColor = enhanced?.faceColor || item.faceColor || "#17251a";
    if (item.id === 'medal_rainbow') {
      const clipId = `rainbow-body-${++artId}`;
      const colors = ['#ffd781', '#c6ee91', '#8ce0dd', '#99b9ef', '#b8a1e9', '#f3a7cd'];
      const stripes = Array.from({ length: 36 }, (_, i) =>
        `<rect x="${(i - 18) * 18}" y="-240" width="18.1" height="480" fill="${colors[i % colors.length]}"/>`).join('');
      detail = `<defs><clipPath id="${clipId}">${item.body}</clipPath></defs>` +
        `<g clip-path="url(#${clipId})"><g transform="rotate(45 60 68)"><g class="cubie-rainbow-stripes">${stripes}</g></g></g>` +
        '<path d="m13 10 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff1be"/>';
    }
    if (item.id === 'shop_hourglass') {
      const sand = `<defs><clipPath id="sand-top-${uid}"><path d="M30 36h60L60 68Z"/></clipPath><clipPath id="sand-bottom-${uid}"><path d="M60 68 90 101H30Z"/></clipPath></defs>` +
        `<g clip-path="url(#sand-top-${uid})"><rect class="hourglass-sand-top" x="28" y="35" width="64" height="34" fill="#edc477"/></g>` +
        `<g clip-path="url(#sand-bottom-${uid})"><rect class="hourglass-sand-bottom" x="28" y="68" width="64" height="34" fill="#edc477"/></g>` +
        '<path class="hourglass-stream" d="M60 65v34" stroke="#c89542" stroke-width="1.6" stroke-dasharray="1 2"/>';
      detail = detail.replace(/<path d="M34 40[\s\S]*?(?=<path d="M24 30)/, sand);
    }
    if (item.id === 'shop_camera') {
      detail += `<defs><clipPath id="camera-print-${uid}"><rect x="36" y="108" width="48" height="55"/></clipPath></defs>` +
        `<g clip-path="url(#camera-print-${uid})"><g class="camera-photo"><rect x="39" y="109" width="42" height="47" rx="1" fill="#fff9e9" stroke="#c8d9d5"/><rect x="43" y="113" width="34" height="29" fill="#87c9dd"/><circle cx="68" cy="120" r="4" fill="#ffe69a"/><path d="m43 142 11-18 10 12 6-8 7 14Z" fill="#638d73"/><path d="M49 149h22" stroke="#b3b8a8" stroke-width="1.5"/></g></g>` +
        '<path d="M36 108h48" stroke="#253c49" stroke-width="4" stroke-linecap="round"/>' +
        '<g class="camera-flash"><rect x="41" y="19" width="22" height="10" rx="2" fill="#fff"/><path d="M52 0v10M30 7l8 7M74 7l-8 7M25 24h10m34 0h10" stroke="#fff3bd" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="24" r="18" fill="#fff8d6" opacity=".5"/></g>';
    }
    detail = twinkleOrnaments(detail);
    const [x, y, width, height] = bodyBounds[item.id] || [20, 28, 80, 80];
    const fit = `scale(${145 / width} ${145 / height}) translate(${-x} ${-y})`;
    const silhouette = (color, offset, className) =>
      `<g class="${className}" fill="${color}" transform="translate(${offset} ${offset})"><g transform="${fit}">${item.body}</g></g>`;
    return `<svg class="cubie-custom-art${item.id === 'medal_empyrorite' ? ' cubie-empyrorite' : ''}" data-custom="${item.id}" viewBox="0 0 145 145" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">` +
      '<g class="cubie-float">' +
      (item.id === 'shop_hourglass' ? '<g class="hourglass-turn">' : '') +
      (item.id === 'shop_koi' ? '<g class="koi-orientation" transform="rotate(180 72.5 72.5)">' : '') +
      `<g class="cubie-back" transform="${fit}" stroke-linejoin="round">${back}</g>` +
      silhouette(enhanced?.shadowColor || '#202b22', enhanced?.shadowOffset ?? (item.id === 'choo_choo' ? 0 : 25), 'cubie-shadow') +
      silhouette(enhanced?.sideColor || (item.id === 'classic' ? '#6d8b44' : sideColor(item.color)), enhanced?.sideOffset ?? (item.id === 'choo_choo' ? 0 : 13), 'cubie-side') +
      `<g class="cubie-underbody" transform="${fit}" stroke-linejoin="round">${item.underBody || ''}</g>` +
      silhouette(item.color, 0, 'cubie-front') +
      `<g class="cubie-trim" transform="${fit}" stroke-linejoin="round">${detail}</g>` +
      (item.id === 'shop_koi' ? '<g class="koi-face" transform="translate(0 -18) rotate(180 72.5 76)">' : '') +
      (enhanced?.eyes || `<g fill="${faceColor}" class="cubie-eyes"><rect x="35" y="48" width="17" height="26"/><rect x="93" y="48" width="17" height="26"/>${enhanced?.eyeHighlights || ""}</g>`) +
      (enhanced?.eyeEffects || "") +
      (enhanced?.mouth || `<path class="cubie-smile" d="M52 90h9v7h23v-7h9v14H52Z" fill="${faceColor}"/>`) +
      faceBlush(item) +
      (item.id === 'shop_hourglass' ? '</g>' : '') +
      (item.id === 'shop_koi' ? '</g>' : '') +
      (item.id === 'shop_koi' ? '</g>' : '') +
      '</g></svg>';
  }
  // Flat, static arena art: reuse every Custom's silhouette and identifying trim,
  // Keep effects bounded to the arena sprite and rasterize its static detail once.
  function gameSvg(item) {
    if(item.portrait || ['shop_dbtv','shop_dbth','shop_invisible','shop_retro'].includes(item.id))return svg(item);
    const [x,y,w,h]=bodyBounds[item.id] || [20,28,80,80];
    const scale=28/Math.max(w,h);
    const fit=`translate(22 22) scale(${scale}) translate(${-x-w/2} ${-y-h/2})`;
    const tier=Math.max(0,tierOrder.indexOf(item.tier)), uid=`arena-${++artId}`;
    let body=item.body, detail=item.detail || '', back=item.back || '';
    if(item.rewardMode) {
      const art=sideRewardArt(item,uid);detail=art.detail;back=art.back;
    } else if(item.expansion) {
      const art=expansion.art(item, uid, true);
      detail=art.detail; back=art.back;
    } else if(tier>=3 || ['shop_toasted_marshmallow','shop_boba'].includes(item.id)) {
      const art=polishAttackArt(item,animatedArt(item,++artId),artId);
      detail=art?.detail || detail;back=art?.back ?? back;
    }
    // CSS 3D shop Customs get small, portable vector equivalents.
    if(item.id==='shop_puzzle_cube') {
      body=square;back='';
      const colors=['#f77c66','#84c9ee','#ffe58a','#9ee5a2','#f5f3df','#b79df0'];
      detail=Array.from({length:9},(_,n)=>`<rect x="${23+n%3*25}" y="${31+Math.floor(n/3)*25}" width="23" height="23" rx="2" fill="${colors[n%6]}" stroke="#26313d"/>`).join('');
    } else if(item.id==='shop_disco') {
      body='<circle cx="60" cy="68" r="40"/>';back='';
      detail='<path d="M24 52h72M21 72h78M29 92h62M43 31v74M63 28v80M83 36v64" fill="none" stroke="#f0e8ff" stroke-width="3"/>';
    }
    if(!detail&&!back) {
      const art=animatedArt(item,++artId);
      detail=art?.detail || '';back=art?.back || '';
    }
    const rim=['#c1d8a4','#deebf7','#ffe1a0','#c9eeff','#e4faff','#f0caff','#a9ffe0','#d3c8ff'][tier];
    const defs=`<defs><clipPath id="${uid}-clip">${body}</clipPath><linearGradient id="${uid}-shade" x2=".7" y2="1"><stop stop-color="#ffffff" stop-opacity=".25"/><stop offset=".4" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#102039" stop-opacity=".4"/></linearGradient><linearGradient id="${uid}-shine" x2="1" y2=".8"><stop stop-color="${rim}" stop-opacity=".75"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".12"/><stop offset="1" stop-color="${rim}" stop-opacity=".5"/></linearGradient></defs>`;
    const trim=tier>=2?`<g clip-path="url(#${uid}-clip)"><path d="M${x+5} ${y+h-8}V${y+8}Q${x+5} ${y+5} ${x+10} ${y+5}H${x+w-9}" fill="none" stroke="${rim}" stroke-width="${tier>=4?2:1.3}" stroke-linecap="round" opacity=".8"/></g>`:'';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 44 44"><g transform="${fit}" stroke-linejoin="round">${defs}${back}${item.underBody||''}<g fill="#102136" opacity=".65" transform="translate(2 3)">${body}</g><g fill="${item.color}" stroke="${rim}" stroke-width="1.1">${body}</g><g fill="url(#${uid}-shade)">${body}</g>${detail}${trim}<g fill="none" stroke="url(#${uid}-shine)" stroke-width="${tier>=3?1.8:1}">${body}</g></g></svg>`;
  }
  return { catalog, tierLabels, unlocked, selected, svg, thumbnail, gameSvg, testerCodeActive, redeemTesterCode, wildCardSymbols, nextWildCardSymbol };
})();
if (typeof module !== "undefined") module.exports = CubieCustoms;

// Portable catalog access for the shared browser/server account rules.
if (typeof globalThis !== "undefined") globalThis.CubieCustoms = CubieCustoms;
