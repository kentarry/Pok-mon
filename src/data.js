export const sprite = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const ENERGY_COLORS = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850', electric: '#F8D030',
  psychic: '#F85888', fighting: '#C03028', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC', normal: '#C8C0B0', ice: '#98D8D8',
  ghost: '#705898', poison: '#A040A0', ground: '#E0C068', flying: '#A890F0',
  bug: '#A8B820', rock: '#B8A038',
};

export const TYPE_NAMES = {
  fire: '火', water: '水', grass: '草', electric: '雷', psychic: '超',
  fighting: '鬥', dragon: '龍', dark: '惡', steel: '鋼', fairy: '妖精',
  normal: '普', ice: '冰', ghost: '幽靈', poison: '毒', ground: '地',
  flying: '飛', bug: '蟲', rock: '岩',
};

export const TYPE_ICONS = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡', psychic: '🔮',
  fighting: '✊', dragon: '🐉', dark: '🌑', steel: '⚙️', fairy: '✨',
  normal: '⭐', ice: '❄️', ghost: '👻', poison: '☠️', ground: '🌍',
  flying: '🕊️', bug: '🐛', rock: '🪨',
};

export const RARITY_SYMBOLS = {
  C: '◆', U: '◆◆', R: '◆◆◆', RR: '★', AR: '★',
  SAR: '★★', SR: '★★', UR: '★★★', MUR: '👑',
};

export const RARITY_NAMES = {
  C: 'C', U: 'U', R: 'R', RR: 'RR', AR: 'AR',
  SAR: 'SAR', SR: 'SR', UR: 'UR', MUR: 'MUR',
};

export const HOLO_RARITIES = ['RR', 'AR', 'SAR', 'SR', 'UR', 'MUR'];

export const RARITY_GLOW = {
  RR: '#C04020', AR: '#30A078', SAR: '#A030C0',
  SR: '#D0A010', UR: '#FFD700', MUR: '#FF6EC7',
};

// Rarity sort order (low → high)
export const RARITY_ORDER = ['C', 'U', 'R', 'RR', 'AR', 'SAR', 'SR', 'UR', 'MUR'];

// =====================================================================
// Card images — ALL verified via pokemontcg.io API (high-res)
// =====================================================================
const CARD_IMGS = {
  1:   'https://images.pokemontcg.io/sv3pt5/1_hires.png',       // Bulbasaur
  3:   'https://images.pokemontcg.io/sv3pt5/3_hires.png',       // Venusaur ex
  4:   'https://images.pokemontcg.io/sv3pt5/4_hires.png',       // Charmander
  6:   'https://images.pokemontcg.io/sv3pt5/6_hires.png',       // Charizard ex
  7:   'https://images.pokemontcg.io/sv3pt5/7_hires.png',       // Squirtle
  9:   'https://images.pokemontcg.io/sv3pt5/9_hires.png',       // Blastoise ex
  25:  'https://images.pokemontcg.io/sv3pt5/25_hires.png',      // Pikachu
  26:  'https://images.pokemontcg.io/sv3pt5/26_hires.png',      // Raichu
  52:  'https://images.pokemontcg.io/sv3pt5/52_hires.png',      // Meowth
  59:  'https://images.pokemontcg.io/sv3pt5/59_hires.png',      // Arcanine
  94:  'https://images.pokemontcg.io/sv3pt5/94_hires.png',      // Gengar
  121: 'https://images.pokemontcg.io/sv3pt5/121_hires.png',     // Starmie
  130: 'https://images.pokemontcg.io/sv3pt5/130_hires.png',     // Gyarados
  131: 'https://images.pokemontcg.io/sv3pt5/131_hires.png',     // Lapras
  133: 'https://images.pokemontcg.io/sv3pt5/133_hires.png',     // Eevee
  143: 'https://images.pokemontcg.io/sv3pt5/143_hires.png',     // Snorlax
  149: 'https://images.pokemontcg.io/sv3pt5/149_hires.png',     // Dragonite
  150: 'https://images.pokemontcg.io/sv3pt5/150_hires.png',     // Mewtwo
  151: 'https://images.pokemontcg.io/sv3pt5/151_hires.png',     // Mew ex
  // === Other sets — ALL verified via pokemontcg.io API ===
  181: 'https://images.pokemontcg.io/svp/109_hires.png',          // Ampharos (svp-109)
  250: 'https://images.pokemontcg.io/sv10/39_hires.png',          // Ho-Oh ex (sv10-39)
  282: 'https://images.pokemontcg.io/me1/60_hires.png',           // Mega Gardevoir ex (me1-60)
  376: 'https://images.pokemontcg.io/sv9/63_hires.png',           // Metagross (sv9-63)
  384: 'https://images.pokemontcg.io/swsh12pt5/100_hires.png',    // Rayquaza V (swsh12pt5-100)
  445: 'https://images.pokemontcg.io/sv10/104_hires.png',         // Garchomp ex (sv10-104)
  448: 'https://images.pokemontcg.io/me1/77_hires.png',           // Mega Lucario ex (me1-77)
  658: 'https://images.pokemontcg.io/sv7/41_hires.png',           // Greninja ex (sv7-41)
  700: 'https://images.pokemontcg.io/sv8pt5/40_hires.png',        // Sylveon (sv8pt5-40)
  718: 'https://images.pokemontcg.io/swsh3/13_hires.png',         // Decidueye (swsh3-13, Darkness Ablaze)
  724: 'https://images.pokemontcg.io/sv3/15_hires.png',           // Decidueye ex (sv3-15)
};

export const cardImg = (id) => CARD_IMGS[id] || null;

// =====================================================================
// POKEMON — each card has a FIXED rarity that matches the real card
// rarity: C/U/R/RR  (higher rarities AR/SAR/SR/UR/MUR are alt-art)
// =====================================================================
export const POKEMON = [
  // --- C (Common) — basic Pokémon ---
  { id: 4,   nm: '小火龍',      ty: 'fire',     hp: 70,  st: '基本',    rarity: 'C',  atk: [{ n: '火花', c: ['fire'], d: '20' }], wk: 'water' },
  { id: 7,   nm: '傑尼龜',      ty: 'water',    hp: 60,  st: '基本',    rarity: 'C',  atk: [{ n: '水槍', c: ['water'], d: '20' }], wk: 'electric' },
  { id: 1,   nm: '妙蛙種子',    ty: 'grass',    hp: 70,  st: '基本',    rarity: 'C',  atk: [{ n: '種子炸彈', c: ['grass'], d: '20' }], wk: 'fire' },
  { id: 25,  nm: '皮卡丘',      ty: 'electric', hp: 60,  st: '基本',    rarity: 'C',  atk: [{ n: '電擊', c: ['electric'], d: '20' }], wk: 'fighting' },
  { id: 52,  nm: '喵喵',        ty: 'normal',   hp: 70,  st: '基本',    rarity: 'C',  atk: [{ n: '抓', c: ['normal'], d: '20' }], wk: 'fighting' },
  { id: 133, nm: '伊布',        ty: 'normal',   hp: 70,  st: '基本',    rarity: 'C',  atk: [{ n: '快速攻擊', c: ['normal'], d: '20' }], wk: 'fighting' },

  // --- U (Uncommon) — Stage 1, utility Pokémon ---
  { id: 26,  nm: '雷丘',        ty: 'electric', hp: 120, st: 'Stage 1', rarity: 'U',  atk: [{ n: '雷電', c: ['electric', 'electric'], d: '90' }], wk: 'fighting' },
  { id: 59,  nm: '風速狗',      ty: 'fire',     hp: 150, st: 'Stage 1', rarity: 'U',  atk: [{ n: '猛火', c: ['fire', 'fire'], d: '120' }], wk: 'water' },
  { id: 94,  nm: '耿鬼',        ty: 'ghost',    hp: 130, st: 'Stage 2', rarity: 'U',  atk: [{ n: '暗影球', c: ['psychic', 'normal'], d: '70' }], wk: 'dark' },
  { id: 121, nm: '寶石海星',    ty: 'water',    hp: 90,  st: 'Stage 1', rarity: 'U',  atk: [{ n: '旋轉攻擊', c: ['water', 'normal'], d: '50' }], wk: 'electric' },
  { id: 131, nm: '拉普拉斯',    ty: 'water',    hp: 110, st: '基本',    rarity: 'U',  atk: [{ n: '衝浪', c: ['water', 'normal'], d: '50' }], wk: 'electric' },
  { id: 143, nm: '卡比獸',      ty: 'normal',   hp: 150, st: '基本',    rarity: 'U',  atk: [{ n: '猛撞', c: ['normal', 'normal', 'normal', 'normal'], d: '120' }], wk: 'fighting' },
  { id: 181, nm: '電龍',        ty: 'electric', hp: 160, st: 'Stage 2', rarity: 'U',  atk: [{ n: '電磁風暴', c: ['electric', 'electric', 'normal'], d: '120' }], wk: 'fighting' },
  { id: 448, nm: '路卡利歐',    ty: 'fighting', hp: 130, st: 'Stage 1', rarity: 'U',  atk: [{ n: '波導彈', c: ['fighting', 'fighting'], d: '60' }], wk: 'psychic' },
  { id: 700, nm: '仙子伊布',    ty: 'fairy',    hp: 120, st: 'Stage 1', rarity: 'U',  atk: [{ n: '精靈之風', c: ['psychic', 'normal'], d: '60' }], wk: 'steel' },
  { id: 718, nm: '狙射樹梟',    ty: 'grass',    hp: 150, st: 'Stage 2', rarity: 'U',  atk: [{ n: '暗影縫合', c: ['grass', 'normal'], d: '90' }], wk: 'fire' },

  // --- R (Rare) — powerful non-ex, Stage 2 ---
  { id: 130, nm: '暴鯉龍',      ty: 'water',    hp: 190, st: 'Stage 1', rarity: 'R',  atk: [{ n: '龍捲風暴', c: ['water', 'water', 'normal'], d: '160' }], wk: 'electric' },
  { id: 149, nm: '快龍',        ty: 'dragon',   hp: 180, st: 'Stage 2', rarity: 'R',  atk: [{ n: '暴風龍息', c: ['water', 'electric', 'normal'], d: '140' }], wk: 'fairy' },
  { id: 150, nm: '超夢',        ty: 'psychic',  hp: 130, st: '基本',    rarity: 'R',  atk: [{ n: '精神力量', c: ['psychic', 'normal'], d: '60' }], wk: 'dark' },
  { id: 250, nm: '鳳王',        ty: 'fire',     hp: 130, st: '基本',    rarity: 'R',  atk: [{ n: '彩虹烈焰', c: ['fire', 'fire', 'normal'], d: '100' }], wk: 'water' },
  { id: 376, nm: '巨金怪',      ty: 'steel',    hp: 170, st: 'Stage 2', rarity: 'R',  atk: [{ n: '彗星拳', c: ['steel', 'steel', 'normal'], d: '130' }], wk: 'fire' },
  { id: 384, nm: '烈空坐',      ty: 'dragon',   hp: 120, st: '基本',    rarity: 'R',  atk: [{ n: '龍之波動', c: ['fire', 'electric'], d: '80' }], wk: 'fairy' },

  // --- RR (Double Rare) — ex Pokémon ---
  { id: 6,   nm: '噴火龍 ex',   ty: 'fire',     hp: 330, st: 'Stage 2', rarity: 'RR', atk: [{ n: '爆炎彈', c: ['fire', 'fire', 'normal', 'normal'], d: '330' }], wk: 'water' },
  { id: 9,   nm: '水箭龜 ex',   ty: 'water',    hp: 330, st: 'Stage 2', rarity: 'RR', atk: [{ n: '雙重發射', c: ['water', 'water', 'normal'], d: '280' }], wk: 'electric' },
  { id: 3,   nm: '妙蛙花 ex',   ty: 'grass',    hp: 340, st: 'Stage 2', rarity: 'RR', atk: [{ n: '巨型吸取', c: ['grass', 'grass', 'normal', 'normal'], d: '260' }], wk: 'fire' },
  { id: 151, nm: '夢幻 ex',     ty: 'psychic',  hp: 180, st: '基本',    rarity: 'RR', atk: [{ n: '基因駭客', c: ['psychic', 'psychic', 'normal'], d: '-' }], wk: 'dark' },
  { id: 658, nm: '甲賀忍蛙 ex', ty: 'water',    hp: 300, st: 'Stage 2', rarity: 'RR', atk: [{ n: '飛水手裡劍', c: ['water'], d: '20×' }], wk: 'electric' },
  { id: 282, nm: '沙奈朵 ex',   ty: 'psychic',  hp: 310, st: 'Stage 2', rarity: 'RR', atk: [{ n: '奇蹟光線', c: ['psychic', 'psychic', 'normal'], d: '190' }], wk: 'dark' },
  { id: 445, nm: '烈咬陸鯊 ex', ty: 'water',    hp: 320, st: 'Stage 2', rarity: 'RR', atk: [{ n: '龍爪', c: ['water', 'fighting', 'normal'], d: '280' }], wk: 'electric' },
  { id: 724, nm: '狙射樹梟 ex', ty: 'grass',    hp: 320, st: 'Stage 2', rarity: 'RR', atk: [{ n: '暗影箭', c: ['grass', 'normal'], d: '100' }], wk: 'fire' },
];

const BASE = 'https://asia.pokemon-card.com/tw/wp-content/uploads/sites/2/';

// =====================================================================
// PACKS — pool organized by rarity tiers (indices into POKEMON array)
// rt = probability table for each slot
// pool = { C: [idx...], U: [idx...], R: [idx...], RR: [idx...] }
// =====================================================================
export const PACKS = [
  {
    id: 'm4', nm: '忍者飛旋', sr: '超級進化', pr: 300,
    img: BASE + '2026/02/twhk_product_thumbnail_M4_PKG.png',
    bg: 'linear-gradient(135deg,#0A1840,#1030A0,#0A2060)', ac: '#1848C0',
    ds: '超級甲賀忍蛙ex',
    pool: { C: [0, 1, 2, 3, 4, 5], U: [6, 8, 9, 10, 14, 15], R: [16, 18, 21], RR: [26, 27, 29] }
  },
  {
    id: 'm3', nm: '虛無歸零', sr: '超級進化', pr: 300,
    img: BASE + '2025/12/twhk_product_thumbnail_M3_PKG.png',
    bg: 'linear-gradient(135deg,#081808,#104818,#0A3010)', ac: '#1A6828',
    ds: '超級基格爾德ex',
    pool: { C: [0, 1, 2, 3, 4, 5], U: [8, 10, 11, 12, 13, 15], R: [17, 18, 20], RR: [24, 25, 29] }
  },
  {
    id: 'm2a', nm: '超級進化夢想ex', sr: '超級進化', pr: 400,
    img: BASE + '2025/11/tw_M2a_pkg.png',
    bg: 'linear-gradient(135deg,#281040,#5020A0,#201058)', ac: '#6030B0',
    ds: '多種超級進化',
    pool: { C: [0, 1, 2, 3, 4, 5], U: [6, 7, 8, 9, 12, 13, 14], R: [16, 17, 18, 19, 20, 21], RR: [22, 23, 24, 25, 26, 27, 28, 29] }
  },
  {
    id: 'm2', nm: '烈獄狂火X', sr: '超級進化', pr: 300,
    img: BASE + '2025/09/tw_product_thumbnail_m2_pkg.png',
    bg: 'linear-gradient(135deg,#301000,#A02008,#801808)', ac: '#C02010',
    ds: '超級噴火龍X ex',
    pool: { C: [0, 3, 4, 5], U: [7, 11, 12], R: [16, 19, 21], RR: [22, 23] }
  },
  {
    id: 'm1l', nm: '超級勇氣', sr: '超級進化', pr: 300,
    img: BASE + '2025/07/twhk_product_thumbnail_M1L.png',
    bg: 'linear-gradient(135deg,#082048,#1848A0,#103070)', ac: '#2060C0',
    ds: '超級路卡利歐ex',
    pool: { C: [0, 1, 3, 4, 5], U: [6, 10, 11, 13], R: [17, 18, 20], RR: [23, 25, 28] }
  },
  {
    id: 'm1s', nm: '超級交響樂', sr: '超級進化', pr: 300,
    img: BASE + '2025/07/twhk_product_thumbnail_M1S.png',
    bg: 'linear-gradient(135deg,#200830,#602088,#401060)', ac: '#7830A0',
    ds: '超級沙奈朵ex',
    pool: { C: [2, 3, 4, 5], U: [8, 9, 14, 15], R: [17, 19, 20], RR: [24, 25, 27] }
  },
  {
    id: 'sv10', nm: '火箭隊的榮耀', sr: '朱紫', pr: 250,
    img: BASE + '2025/03/twhk_product_thumbnail_SV10.png',
    bg: 'linear-gradient(135deg,#0A0A0A,#282020,#100810)', ac: '#C01020',
    ds: '火箭隊主題',
    pool: { C: [0, 1, 2, 3, 4, 5], U: [6, 7, 8, 10, 12], R: [16, 17, 21], RR: [22, 26] }
  },
  {
    id: 'sv2a', nm: '寶可夢卡牌151', sr: '朱紫', pr: 300,
    img: BASE + '2023/05/tw_product_thumbnail_SV2a.png',
    bg: 'linear-gradient(135deg,#400810,#B01828,#801018)', ac: '#D02030',
    ds: '初代151隻寶可夢',
    pool: { C: [0, 1, 2, 3, 4, 5], U: [6, 7, 8, 9, 10, 11], R: [16, 17, 18, 19], RR: [22, 23, 24, 25, 28] }
  },
];
