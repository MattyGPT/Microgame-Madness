"use strict";
const CubieShop = (() => {
  // 1,000 wallet units = 1 Cash. Integer units retain fractional earnings.
  const rates = {
    hangman: { base: 400, modes: { easy: 1, medium: 2, hard: 3 } },
    keyboard: { base: 400, modes: { progressive: 1, endurance: .5 } },
    dodge: { base: 1.2, modes: { easy: 1, normal: 2, hard: 3, merciless: 5, impossible: 6, chaos: 2 } },
    boss: { base: 1, modes: { mean: 1, cruel: 2, nightmare: 3, impossible: 5 } },
    pumpkin: { base: 1, modes: { come_on: 1, baby: 2, coward: 3, phase2: 5 } },
    wrath: { base: 1, modes: { color_memory: 1, bone_gauntlet: 1, rotating_rings: 1, magenta_fingers: 1, chaos: 1, royal_slams: 1, haunted_quadrants: 1, starfall_verdict: 1, pendulum_court: 1, crown_chess: 1, mirror_lances: 1, briar_pursuit: 1, eclipse_waltz: 1, resonant_bells: 1, royal_loom: 1, random_order: 1 } },
    singularity: { base: .1, modes: { gravitron: 3 } },
  };
  for (const attack of Object.keys(rates.wrath.modes)) {
    rates.wrath.modes[`${attack}__easy`] = .5;
    rates.wrath.modes[`${attack}__hard`] = 2;
  }
  const treasureColors=[
    {id:'chest_oak',slot:'treasureChest',name:'Classic Oak',price:0,colors:['#4b281f','#75442b','#b07743','#865338']},
    {id:'chest_cobalt',slot:'treasureChest',name:'Cobalt Blue',price:15,colors:['#19315c','#315a94','#7199d1','#455f8a']},
    {id:'chest_tide',slot:'treasureChest',name:'Seafoam Lacquer',material:'tide',price:20,colors:['#184e52','#438f87','#a1f3cb','#2a7475']},
    {id:'chest_rose',slot:'treasureChest',name:'Rosewood',price:25,colors:['#5c2137','#923d55','#da8996','#9d6372']},
    {id:'chest_jade',slot:'treasureChest',name:'Deep Jade',price:35,colors:['#173f37','#296953','#69ab8f','#467763']},
    {id:'chest_fern',slot:'treasureChest',name:'Fernwood',material:'fern',price:48,colors:['#30452a','#618146','#cce78f','#485f35']},
    {id:'chest_copper',slot:'treasureChest',name:'Hammered Copper',material:'hammered',price:65,colors:['#75382c','#db875e','#ffcf96','#a25544']},
    {id:'chest_weave',slot:'treasureChest',name:'Woven Brass',material:'weave',price:90,colors:['#67472d','#b18449','#f6d68d','#8c673d']},
    {id:'chest_glacier',slot:'treasureChest',name:'Glacier Glass',material:'glacier',price:120,colors:['#215589','#69c6e3','#e4fcff','#3896bd']},
    {id:'chest_porcelain',slot:'treasureChest',name:'Blue Willow Porcelain',material:'porcelain',price:175,colors:['#8196c0','#e4effa','#496598','#a3bdd6']},
    {id:'chest_obsidian',slot:'treasureChest',name:'Volcanic Obsidian',material:'volcanic',price:240,colors:['#251c32','#49374d','#ffac5f','#ab533f']},
    {id:'chest_honeycomb',slot:'treasureChest',name:'Honeycomb Bronze',material:'honeycomb',price:320,colors:['#553831','#b57436','#ffd583','#805026']},
    {id:'chest_malachite',slot:'treasureChest',name:'Banded Malachite',material:'malachite',price:450,colors:['#104c43','#248a70','#98e6a7','#26664c']},
    {id:'chest_nacre',slot:'treasureChest',name:'Abalone Mosaic',material:'nacre',price:600,colors:['#174c59','#50a89a','#efb4dc','#468e9c']},
    {id:'chest_gear',slot:'treasureChest',name:'Clockwork Brass',material:'gear',price:780,colors:['#403747','#95704e','#ffd78c','#706078']},
    {id:'chest_feather',slot:'treasureChest',name:'Kingfisher Enamel',material:'feather',price:975,colors:['#12374f','#188898','#ffaa5f','#27708d']},
    {id:'chest_coral',slot:'treasureChest',name:'Red Coral',material:'coral',price:1250,colors:['#682f4a','#c56873','#ffd7b6','#92445e']},
    {id:'chest_compass',slot:'treasureChest',name:'Navigator’s Silver',material:'compass',price:1550,colors:['#2c485d','#7396a7','#e5f6fc','#45697c']},
    {id:'chest_ginkgo',slot:'treasureChest',name:'Gilded Ginkgo',material:'ginkgo',price:1900,colors:['#473646','#986849','#ffe18e','#75533f']},
    {id:'chest_snow',slot:'treasureChest',name:'Midnight Snowflake',material:'snow',price:2300,colors:['#222a55','#474e85','#c5eeff','#353963']},
    {id:'chest_lunar',slot:'treasureChest',name:'Lunar Silver',material:'lunar',price:2750,colors:['#383454','#746889','#e1dcff','#595372']},
    {id:'chest_storm',slot:'treasureChest',name:'Stormforged Steel',material:'storm',price:3250,colors:['#232e49','#435a79','#9ffaff','#36405f']},
    {id:'chest_orrery',slot:'treasureChest',name:'Gilded Orrery',material:'orrery',price:3950,colors:['#303050','#565081','#f7d189','#433a69']},
    {id:'chest_phoenix',slot:'treasureChest',name:'Phoenix Cloisonné',material:'phoenix',price:4650,colors:['#662541','#b3484f','#ffd477','#8d344b']},
    {id:'chest_terrastrial',slot:'treasureChest',name:'Terrastrial Angel',material:'seraph',price:5000,colors:['#afc4de','#f9fcff','#fff5bf','#a795c5']},
    {id:'diamond_aqua',slot:'treasureDiamond',name:'Classic Aqua',price:0,colors:['#7ffff0','#21bdb0']},
    {id:'diamond_ruby',slot:'treasureDiamond',name:'Ruby Red',price:15,colors:['#ff8297','#c72c50']},
    {id:'diamond_tide',slot:'treasureDiamond',name:'Cobalt Spinel',material:'tide',price:20,colors:['#739bff','#293e91']},
    {id:'diamond_violet',slot:'treasureDiamond',name:'Amethyst',price:25,colors:['#d8acff','#9857d4']},
    {id:'diamond_amber',slot:'treasureDiamond',name:'Sunstone',price:35,colors:['#ffd073','#c47915']},
    {id:'diamond_fern',slot:'treasureDiamond',name:'Moss Agate',material:'fern',price:45,colors:['#abd79b','#48785b']},
    {id:'diamond_tiger',slot:'treasureDiamond',name:'Tiger’s Eye',material:'tiger',price:55,colors:['#f4ad4d','#925227']},
    {id:'diamond_weave',slot:'treasureDiamond',name:'Honey Rutile',material:'weave',price:80,colors:['#ffdc80','#a57737']},
    {id:'diamond_frost',slot:'treasureDiamond',name:'Glacial Quartz',material:'frost',price:110,colors:['#b2edff','#387fae']},
    {id:'diamond_porcelain',slot:'treasureDiamond',name:'Porcelain Jasper',material:'porcelain',price:165,colors:['#d4edff','#476aab']},
    {id:'diamond_ember',slot:'treasureDiamond',name:'Emberglass',material:'ember',price:225,colors:['#ea7454','#8e3348']},
    {id:'diamond_honeycomb',slot:'treasureDiamond',name:'Golden Beryl',material:'honeycomb',price:290,colors:['#ffde87','#a77a2a']},
    {id:'diamond_malachite',slot:'treasureDiamond',name:'Peacock Malachite',material:'malachite',price:410,colors:['#64dda1','#155e64']},
    {id:'diamond_opal',slot:'treasureDiamond',name:'Aurora Opal',material:'opal',price:550,colors:['#97ffcb','#5d6fa9']},
    {id:'diamond_gear',slot:'treasureDiamond',name:'Clockwork Amber',material:'gear',price:680,colors:['#f8bd69','#88543c']},
    {id:'diamond_feather',slot:'treasureDiamond',name:'Firewing Topaz',material:'feather',price:820,colors:['#ffa95e','#ae4867']},
    {id:'diamond_coral',slot:'treasureDiamond',name:'Coral Tourmaline',material:'coral',price:990,colors:['#ff99ae','#a34476']},
    {id:'diamond_compass',slot:'treasureDiamond',name:'Compass Sapphire',material:'compass',price:1180,colors:['#78b9ff','#314780']},
    {id:'diamond_ginkgo',slot:'treasureDiamond',name:'Ginkgo Citrine',material:'ginkgo',price:1400,colors:['#ffe38b','#b98d3b']},
    {id:'diamond_snow',slot:'treasureDiamond',name:'Midwinter Iolite',material:'snow',price:1625,colors:['#afaaf8','#565193']},
    {id:'diamond_lunar',slot:'treasureDiamond',name:'Eclipse Moonstone',material:'lunar',price:1875,colors:['#d9d8ff','#7979a7']},
    {id:'diamond_storm',slot:'treasureDiamond',name:'Storm Alexandrite',material:'storm',price:2150,colors:['#94e8d6','#6a4793']},
    {id:'diamond_orrery',slot:'treasureDiamond',name:'Orbital Zircon',material:'orrery',price:2450,colors:['#aabdfb','#5b529c']},
    {id:'diamond_phoenix',slot:'treasureDiamond',name:'Phoenix Padparadscha',material:'phoenix',price:2825,colors:['#ffb47a','#b44d65']},
    {id:'diamond_starheart',slot:'treasureDiamond',name:'Seraph Starheart',material:'starheart',price:3000,colors:['#fff7dd','#958fc8']}
  ];
  function treasureColor(slot,id,owned){
    return treasureColors.find(item=>item.slot===slot&&item.id===id&&(!item.price||owned.includes(id)))||treasureColors.find(item=>item.slot===slot&&!item.price);
  }
  const limit = Number.MAX_SAFE_INTEGER;
  function restore(raw, catalog) {
    return {
      units: Number.isSafeInteger(raw?.units) && raw.units >= 0 ? raw.units : 0,
      owned: [...new Set(Array.isArray(raw?.owned) ? raw.owned.filter(id => catalog.some(c => (c.price || c.serverReward) && c.id === id)) : [])],
    };
  }
  function reward(wallet, mode, difficulty, score) {
    const rate = Object.hasOwn(rates, mode) ? rates[mode] : null;
    if (!rate || !Object.hasOwn(rate.modes, difficulty) || !Number.isSafeInteger(score) || score <= 0) return 0;
    const units = Math.min(limit - wallet.units, Math.floor(score * (rate.base * 10) * rate.modes[difficulty]));
    wallet.units += units;
    return units;
  }
  function buy(wallet, item) {
    if (!item || !Number.isSafeInteger(item.price) || item.price <= 0 || wallet.owned.includes(item.id) || wallet.units < item.price * 1000) return false;
    wallet.units -= item.price * 1000;
    wallet.owned.push(item.id);
    return true;
  }
  return { rates, treasureColors, treasureColor, restore, reward, buy, balance: wallet => Math.floor(wallet.units / 1000) };
})();
if (typeof module !== "undefined") module.exports = CubieShop;

// Portable catalog access for the shared browser/server account rules.
if (typeof globalThis !== "undefined") globalThis.CubieShop = CubieShop;
