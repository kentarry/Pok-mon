import { POKEMON, HOLO_RARITIES, RARITY_ORDER } from './data.js';

/**
 * Draw 5 cards from a pack.
 * 
 * New system: each card has a FIXED rarity. We:
 * 1. Roll a rarity tier for each of 5 slots (using pack probability table)
 * 2. Pick a random card from that rarity tier in the pack's pool
 * 3. If rolled SAR/UR/MUR (no dedicated pool), treat as RR with upgraded label
 * 4. 5th slot guaranteed ≥ U
 */
export function drawCards(pack, numPacks = 1) {
  let allCards = [];
  for (let p = 0; p < numPacks; p++) {
    const cards = [];
    for (let slot = 1; slot <= 5; slot++) {
      const rolledRarity = rollOfficialRarity(slot);

      // Map high rarities (SAR/SR/UR/MUR) to RR pool since they're alt-art versions, or map AR to R/U?
      // In PTCG Pocket, AR is usually basic pokemon. We'll fallback smoothly in resolvePoolRarity.
      let poolRarity = resolvePoolRarity(rolledRarity, pack.pool);
      let poolIndices = pack.pool[poolRarity];

      if (!poolIndices || poolIndices.length === 0) {
        // Ultimate fallback to whatever is available
        const fallback = pack.pool.C || Object.values(pack.pool)[0];
        const idx = fallback[Math.floor(Math.random() * fallback.length)];
        cards.push({ ...POKEMON[idx], rarity: POKEMON[idx].rarity, displayRarity: POKEMON[idx].rarity, pi: idx, packNum: p });
        continue;
      }

      const idx = poolIndices[Math.floor(Math.random() * poolIndices.length)];
      const card = POKEMON[idx];
      const displayRarity = (rolledRarity !== poolRarity) ? rolledRarity : card.rarity;

      cards.push({ ...card, rarity: displayRarity, displayRarity, pi: idx, packNum: p });
    }
    
    // Sort within pack: lower rarity first (to build excitement)
    cards.sort((a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity));
    allCards.push(...cards);
  }
  return allCards;
}

/**
 * Official PTCG Pocket Pull Rates per slot
 */
const SLOT_4_RATES = { U: 0.90000, R: 0.05000, RR: 0.01666, AR: 0.02572, SAR: 0.00500, UR: 0.00222, MUR: 0.00040 };
const SLOT_5_RATES = { U: 0.60000, R: 0.20000, RR: 0.06664, AR: 0.10288, SAR: 0.02000, UR: 0.00888, MUR: 0.00160 };

function rollOfficialRarity(slot) {
  if (slot >= 1 && slot <= 3) return 'C'; // First 3 are always ◈ (Common)
  
  const rates = slot === 4 ? SLOT_4_RATES : SLOT_5_RATES;
  const r = Math.random();
  let cumulative = 0;
  
  for (const [k, v] of Object.entries(rates)) {
    cumulative += v;
    if (r < cumulative) return k;
  }
  return 'U';
}

function resolvePoolRarity(rarity, pool) {
  if (pool[rarity]) return rarity;
  // If rolled a special rarity, pull from appropriate fallback pool
  // SAR/UR/MUR usually maps to RR (ex cards). AR usually maps to R or U.
  if (['SAR', 'UR', 'MUR'].includes(rarity)) {
    if (pool['RR']) return 'RR';
  }
  if (rarity === 'AR') {
    if (pool['R']) return 'R';
    if (pool['U']) return 'U';
  }
  
  const fallbacks = ['RR', 'R', 'U', 'C'];
  for (const fb of fallbacks) {
    if (pool[fb] && pool[fb].length > 0) return fb;
  }
  return Object.keys(pool)[0];
}

export function hasHolo(cards) {
  return cards.some(c => HOLO_RARITIES.includes(c.rarity));
}
