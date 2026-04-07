import React, { useState, useRef, useCallback, useEffect } from 'react';
import { PACKS, POKEMON, HOLO_RARITIES, RARITY_NAMES, RARITY_GLOW, RARITY_ORDER, ENERGY_COLORS, sprite } from './data.js';
import { SFX, toggleSound, isSoundOn } from './audio.js';
import { drawCards, hasHolo } from './gameLogic.js';
import { spawnSparkles } from './sparkles.js';
import TcgCard from './TcgCard.jsx';
import ParticleBg from './ParticleBg.jsx';

// localStorage persistence helpers
const loadJSON = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const saveJSON = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

export default function App() {
  const [screen, setScreen] = useState('select');
  const [coins, setCoins] = useState(() => loadJSON('ptcg_coins', 5000));
  const [collection, setCollection] = useState(() => loadJSON('ptcg_collection', {}));

  // Persist coins & collection to localStorage
  useEffect(() => { saveJSON('ptcg_coins', coins); }, [coins]);
  useEffect(() => { saveJSON('ptcg_collection', collection); }, [collection]);

  // Coin editor modal
  const [showCoinEditor, setShowCoinEditor] = useState(false);
  const [coinInput, setCoinInput] = useState('');

  function openCoinEditor() {
    setCoinInput(String(coins));
    setShowCoinEditor(true);
  }
  function applyCoinEdit() {
    const val = parseInt(coinInput);
    if (!isNaN(val) && val >= 0) {
      setCoins(val);
      SFX.coin();
    }
    setShowCoinEditor(false);
  }

  function resetCollection() {
    if (confirm('確定要重置所有收藏紀錄嗎？此操作無法復原。')) {
      setCollection({});
      setCoins(5000);
      localStorage.removeItem('ptcg_coins');
      localStorage.removeItem('ptcg_collection');
    }
  }

  const [currentPack, setCurrentPack] = useState(null);
  const [drawnCards, setDrawnCards] = useState([]);
  const [soundOn, setSoundOn] = useState(true);
  const [pullCount, setPullCount] = useState(1); // 1 or 10

  // Reveal state
  const [revealIdx, setRevealIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [rareFlash, setRareFlash] = useState(null);
  const [newCards, setNewCards] = useState(new Set());
  const [cardEntering, setCardEntering] = useState(false);

  // Pack select
  function selectPack(pack, count = 1) {
    const totalCost = pack.pr * count;
    if (coins < totalCost) { SFX.error(); alert(`金幣不足！需要 ${totalCost.toLocaleString()} 金幣`); return; }
    setCoins(c => c - totalCost);
    setCurrentPack(pack);
    setPullCount(count);
    SFX.select(); SFX.coin();
    const cards = drawCards(pack, count);
    setDrawnCards(cards);
    setRevealIdx(0);
    setCardFlipped(false);
    setRareFlash(null);
    setNewCards(new Set());
    setCardEntering(false);

    if (count >= 10) {
      // 10-pack: skip opening, directly add all to collection and show summary
      cards.forEach((card, i) => {
        const key = card.pi + '_' + card.rarity;
        setNewCards(prev => new Set(prev).add(i));
        setCollection(prev => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
      });
      setScreen('summary');
    } else {
      setScreen('opening');
    }
  }

  // Opening
  const [cutProgress, setCutProgress] = useState(0);
  const [cutDone, setCutDone] = useState(false);
  const cutStartX = useRef(0);
  const isCutting = useRef(false);

  useEffect(() => {
    if (screen === 'opening') { setCutProgress(0); setCutDone(false); }
  }, [screen]);

  const onCutDown = useCallback((e) => {
    if (cutDone) return;
    isCutting.current = true;
    cutStartX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
  }, [cutDone]);

  const onCutMove = useCallback((e) => {
    if (!isCutting.current || cutDone) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const dx = x - cutStartX.current;
    const prog = Math.max(0, Math.min(1, dx / 120));
    setCutProgress(prog);
    if (prog >= 1) {
      isCutting.current = false;
      setCutDone(true);
      SFX.cut();
      setTimeout(() => SFX.cutDone(), 180);
      setTimeout(() => {
        setRevealIdx(0);
        setCardFlipped(false);
        setCardEntering(true);
        setScreen('reveal');
        setTimeout(() => setCardEntering(false), 600);
      }, 1000);
    }
  }, [cutDone, drawnCards]);

  const onCutUp = useCallback(() => {
    isCutting.current = false;
    if (!cutDone) setCutProgress(0);
  }, [cutDone]);

  useEffect(() => {
    if (screen !== 'opening') return;
    const mm = (e) => onCutMove(e);
    const mu = () => onCutUp();
    window.addEventListener('pointermove', mm);
    window.addEventListener('pointerup', mu);
    return () => { window.removeEventListener('pointermove', mm); window.removeEventListener('pointerup', mu); };
  }, [screen, onCutMove, onCutUp]);

  // Reveal
  function flipCurrentCard() {
    if (cardFlipped) return;
    setCardFlipped(true);
    SFX.flip();

    const card = drawnCards[revealIdx];
    const key = card.pi + '_' + card.rarity;
    if (!collection[key]) setNewCards(prev => new Set(prev).add(revealIdx));
    setCollection(prev => ({ ...prev, [key]: (prev[key] || 0) + 1 }));

    if (HOLO_RARITIES.includes(card.rarity)) {
      setTimeout(() => {
        const el = document.getElementById('reveal-card');
        if (['SAR', 'UR', 'MUR'].includes(card.rarity)) {
          SFX.ultra();
          if (el) spawnSparkles(el, 40);
          setRareFlash('ultra');
        } else {
          SFX.rare();
          if (el) spawnSparkles(el, 20);
          setRareFlash('holo');
        }
        setTimeout(() => setRareFlash(null), 900);
      }, 350);
    }
  }

  function nextCard() {
    if (!cardFlipped) { flipCurrentCard(); return; }
    if (revealIdx < drawnCards.length - 1) {
      setCardEntering(true);
      setRevealIdx(revealIdx + 1);
      setCardFlipped(false);
      setRareFlash(null);
      setTimeout(() => setCardEntering(false), 500);
    } else {
      setScreen('summary');
    }
  }

  function skipToSummary() {
    drawnCards.forEach((card, i) => {
      if (i > revealIdx || (i === revealIdx && !cardFlipped)) {
        const key = card.pi + '_' + card.rarity;
        if (!collection[key]) setNewCards(prev => new Set(prev).add(i));
        setCollection(prev => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
      }
    });
    setScreen('summary');
  }

  // Collection
  const [popupCard, setPopupCard] = useState(null);
  const grouped = {};
  PACKS.forEach(p => { if (!grouped[p.sr]) grouped[p.sr] = []; grouped[p.sr].push(p); });
  const collEntries = Object.entries(collection);
  const collTotal = collEntries.reduce((s, [, c]) => s + c, 0);
  const collUniq = collEntries.length;
  const rarCount = {};
  collEntries.forEach(([k, c]) => { const r = k.split('_')[1]; rarCount[r] = (rarCount[r] || 0) + c; });
  const COLL_SORT_ORDER = ['MUR', 'UR', 'SR', 'SAR', 'AR', 'RR', 'R', 'U', 'C'];
  const sortedColl = [...collEntries].sort((a, b) =>
    COLL_SORT_ORDER.indexOf(a[0].split('_')[1]) - COLL_SORT_ORDER.indexOf(b[0].split('_')[1])
  );

  const currentCard = drawnCards[revealIdx] || null;
  const isCurrentHolo = currentCard && HOLO_RARITIES.includes(currentCard.rarity);

  // Multi-pack: count packs and holo cards for summary
  const totalPacks = pullCount;
  const isMultiPull = totalPacks >= 10;

  return (
    <div className="app">
      <div className="topbar">
        <div className="logo-group">
          <div className="logo-pokeball">
            <div className="logo-pb-top" />
            <div className="logo-pb-btn" />
          </div>
          <div className="logo">Pokémon TCG Pocket</div>
        </div>
        <div className="topbar-right">
          <button className="tb" onClick={() => setScreen('collection')}>
            <span className="tb-icon">📖</span> 圖鑑
          </button>
          <div className="cpill" onClick={openCoinEditor} style={{ cursor: 'pointer' }} title="點擊修改金幣數量">
            <div className="cdot" />
            <span className="cval">{coins.toLocaleString()}</span>
            <span style={{ fontSize: '.6rem', color: '#5A6080', marginLeft: 2 }}>✏️</span>
          </div>
          <button className="ib glow-btn" onClick={() => { setCoins(c => c + 3000); SFX.coin(); }}>＋</button>
          <button className="ib" onClick={() => { const on = toggleSound(); setSoundOn(on); }}>
            {soundOn ? '🔊' : '🔇'}
          </button>
        </div>
      </div>

      {/* ===== COIN EDITOR MODAL ===== */}
      {showCoinEditor && (
        <div className="popup-overlay" onClick={() => setShowCoinEditor(false)}>
          <div className="coin-editor-modal" onClick={e => e.stopPropagation()}>
            <div className="cem-title">💰 設定金幣數量</div>
            <div className="cem-current">目前餘額：<span>{coins.toLocaleString()}</span></div>
            <input
              className="cem-input"
              type="number"
              min="0"
              value={coinInput}
              onChange={e => setCoinInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && applyCoinEdit()}
              autoFocus
            />
            <div className="cem-presets">
              {[1000, 5000, 10000, 50000, 99999].map(v => (
                <button key={v} className="cem-preset-btn" onClick={() => setCoinInput(String(v))}>
                  {v.toLocaleString()}
                </button>
              ))}
            </div>
            <div className="cem-actions">
              <button className="btn btn-outline" onClick={() => setShowCoinEditor(false)}>取消</button>
              <button className="btn btn-gold" onClick={applyCoinEdit}>確認</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== PACK SELECT ===== */}
      {screen === 'select' && (
        <div className="screen pack-select-screen">
          <ParticleBg color="#FFD700" count={30} speed={0.25} />
          <div className="ps-glow" />
          <div className="ps-header">
            <h1>選擇卡包</h1>
            <p className="ps-sub">每包隨機 5 張卡牌 · 官方機率 · 稀有卡閃光特效</p>
          </div>
          <div className="ps-body">
            {Object.entries(grouped).map(([sr, packs]) => (
              <div key={sr}>
                <div className="series-label"><span />{sr}系列</div>
                <div className="pack-scroll">
                  {packs.map(p => (
                    <div
                      key={p.id}
                      className="pack-item"
                      style={{ borderColor: p.ac + '30' }}
                    >
                      <div className="pack-thumb" style={{ background: p.bg }}>
                        <img src={p.img} alt={p.nm} loading="lazy" onError={e => e.target.style.opacity = '.15'} />
                        <div className="pack-shimmer" />
                        <div className="pack-overlay" />
                      </div>
                      <div className="pack-meta">
                        <h3>{p.nm}</h3>
                        <div className="pack-desc">{p.ds}</div>
                        <div className="pack-price-row">
                          <div className="pack-price"><div className="price-dot" />{p.pr}</div>
                        </div>
                        <div className="pack-buy-row">
                          <button className="pack-buy-btn" onClick={() => selectPack(p, 1)}>
                            ×1 開包
                          </button>
                          <button className="pack-buy-btn pack-buy-10" onClick={() => selectPack(p, 10)}>
                            ×10 連抽
                            <span className="buy10-price">{(p.pr * 10).toLocaleString()}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ height: 60 }} />
        </div>
      )}

      {/* ===== OPENING ===== */}
      {screen === 'opening' && currentPack && (
        <div className="screen opening-screen">
          <ParticleBg color={currentPack.ac} count={25} speed={0.2} />
          <div className="opening-bg" style={{ background: `radial-gradient(ellipse at 50% 40%,${currentPack.ac}18,var(--bg))` }} />
          <div className="opening-content">
            <div className="pack-name-top">{currentPack.nm}</div>
            <div className={`pack-3d ${cutProgress > 0.1 ? 'tearing' : ''}`}>
              <div className="pack-box" style={{ background: currentPack.bg }}>
                <img src={currentPack.img} alt={currentPack.nm} onError={e => e.target.style.opacity = '.15'} />
                <div className="cut-line" />
                <div className="scissors-icon">✂</div>
                {/* Glow slit during cutting */}
                {cutProgress > 0 && (
                  <div className="cut-glow-slit" style={{ opacity: cutProgress, width: `${cutProgress * 100}%` }} />
                )}
              </div>
              <div className={`cut-top ${cutDone ? 'cut' : ''}`} style={!cutDone ? { transform: `translateY(${-cutProgress * 8}px) rotateX(${cutProgress * 25}deg)` } : undefined}>
                <img src={currentPack.img} alt="" onError={e => e.target.style.opacity = '.15'} />
              </div>
              <div className="cut-zone" onPointerDown={onCutDown} />
              {/* Burst effect on cut done */}
              {cutDone && <div className="cut-burst" style={{ '--ac': currentPack.ac }} />}
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${cutProgress * 100}%` }} /></div>
            <p className="opening-hint" style={{ opacity: Math.max(0, 1 - cutProgress * 3) }}>
              ← 向右滑動剪開 →
            </p>
          </div>
        </div>
      )}

      {/* ===== REVEAL ===== */}
      {screen === 'reveal' && currentCard && (
        <div className="screen reveal-screen">
          <ParticleBg color="#4466AA" count={25} speed={0.2} />
          <div className="reveal-bg" />

          {rareFlash && (
            <div className={`rare-flash ${rareFlash === 'ultra' ? 'ultra-flash' : 'holo-flash'}`} />
          )}

          <div className="reveal-single-content">
            <div className="reveal-top-bar">
              <div className="reveal-progress-text">
                第 <span>{revealIdx + 1}</span> / {drawnCards.length} 張
              </div>
              <button className="skip-btn" onClick={skipToSummary}>跳過 ≫</button>
            </div>

            <div className="reveal-dots">
              {drawnCards.map((c, i) => (
                <div key={i} className={`reveal-dot ${i < revealIdx ? 'done' : ''} ${i === revealIdx ? 'active' : ''}`}>
                  {i < revealIdx && <span className="dot-check">✓</span>}
                </div>
              ))}
            </div>

            {/* ★ Card deck visualization */}
            <div className="card-deck-area">
              <div className="remaining-stack">
                {[...Array(Math.max(0, drawnCards.length - revealIdx - 1))].map((_, i) => (
                  <div key={i} className="stack-card" style={{ transform: `translateY(${-i * 2}px)` }} />
                ))}
              </div>
            </div>

            <div className="single-card-area" onClick={!cardFlipped ? flipCurrentCard : undefined}>
              <div
                id="reveal-card"
                key={revealIdx}
                className={`single-card ${cardFlipped ? 'flipped' : ''} ${cardEntering ? 'entering' : ''}`}
              >
                <div className="sc-inner">
                  <div className="sc-face sc-back">
                    <div className="back-design-lg">
                      <div className="back-vortex" />
                      <div className="pokeball-lg">
                        <div className="pokeball-lg-top" />
                        <div className="pokeball-lg-line" />
                        <div className="pokeball-lg-btn" />
                      </div>
                      <div className="back-rays" />
                    </div>

                  </div>
                  <div className="sc-face sc-front">
                    <TcgCard card={currentCard} size="large" interactive />
                  </div>
                </div>

                {cardFlipped && isCurrentHolo && (
                  <div className="card-glow-lg" style={{
                    background: RARITY_GLOW[currentCard.rarity] || '#FFD700',
                    opacity: ['SAR','UR','MUR'].includes(currentCard.rarity) ? 0.5 : 0.25
                  }} />
                )}
              </div>

              {!cardFlipped && (
                <div className="tap-hint">
                  <div className="tap-ring" />
                  <div className="tap-text">點擊翻牌</div>
                </div>
              )}
            </div>

            {cardFlipped ? (
              <div className="reveal-card-info show">
                <div className={`rarity-badge r-${currentCard.rarity}`}>
                  {RARITY_NAMES[currentCard.rarity]}
                </div>
                <div className="reveal-card-name">{currentCard.nm}</div>
                {newCards.has(revealIdx) && <div className="new-badge">NEW!</div>}
              </div>
            ) : (
              <div className="reveal-card-info" />
            )}

            <div className="reveal-nav">
              <button className="btn btn-gold btn-lg" onClick={nextCard}>
                {!cardFlipped
                  ? '翻牌 ✨'
                  : revealIdx < drawnCards.length - 1
                    ? '下一張 →'
                    : '查看結果 🎉'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== SUMMARY ===== */}
      {screen === 'summary' && (
        <div className="screen summary-screen">
          <ParticleBg color="#FFD700" count={40} speed={0.3} />
          <div className="summary-bg" />
          <div className="summary-content">
            <div className="summary-badge">{isMultiPull ? '🎆' : '🎊'}</div>
            <h2 className="summary-title">
              {isMultiPull ? `${totalPacks}連抽結果` : '開包結果'}
            </h2>
            <div className="summary-pack-name">{currentPack?.nm}</div>

            <div className={`summary-cards ${isMultiPull ? 'summary-cards-multi' : ''}`}>
              {drawnCards.map((card, i) => {
                const isHolo = HOLO_RARITIES.includes(card.rarity);
                return (
                  <div
                    key={i}
                    className={`summary-card-wrap ${isHolo ? 'summary-holo' : ''}`}
                    onClick={() => setPopupCard(card)}
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    <div className="summary-card-inner">
                      <TcgCard card={card} size="small" />
                    </div>
                    <div className="summary-card-label">
                      <span className="sc-label-name">{card.nm}</span>
                      <span className={`sc-label-rarity r-${card.rarity}`}>{RARITY_NAMES[card.rarity]}</span>
                    </div>
                    {newCards.has(i) && <div className="new-tag">NEW</div>}
                  </div>
                );
              })}
            </div>

            {(() => {
              const hc = drawnCards.filter(c => HOLO_RARITIES.includes(c.rarity)).length;
              return hc > 0 ? <div className="summary-highlight">✨ 本次獲得 {hc} 張稀有卡！</div> : null;
            })()}

            <div className="summary-buttons">
              <button className="btn btn-gold btn-lg" onClick={() => setScreen('select')}>繼續開包</button>
              <button className="btn btn-outline" onClick={() => setScreen('collection')}>📖 查看圖鑑</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== COLLECTION ===== */}
      {screen === 'collection' && (
        <div className="screen collection-screen">
          <div className="coll-header">
            <h2>我的卡牌圖鑑</h2>
            <div className="coll-stats">
              <div className="stat-box"><div className="stat-val">{collTotal}</div><div className="stat-label">總卡數</div></div>
              <div className="stat-box"><div className="stat-val">{collUniq}</div><div className="stat-label">不重複</div></div>
              <div className="stat-box"><div className="stat-val">{(rarCount.RR||0)+(rarCount.AR||0)}</div><div className="stat-label">RR/AR</div></div>
              <div className="stat-box"><div className="stat-val">{(rarCount.SAR||0)+(rarCount.SR||0)+(rarCount.UR||0)+(rarCount.MUR||0)}</div><div className="stat-label">SAR+</div></div>
            </div>
          </div>
          <div className="coll-grid">
            {sortedColl.length === 0 && <div className="coll-empty">還沒有卡牌，快去開包吧！</div>}
            {sortedColl.map(([key, count]) => {
              const [pi, r] = key.split('_');
              const p = POKEMON[parseInt(pi)];
              return (
                <div key={key} className="coll-card" onClick={() => setPopupCard({ ...p, rarity: r })}>
                  <img src={sprite(p.id)} alt={p.nm} loading="lazy" style={{ background: ENERGY_COLORS[p.ty] + '10' }} />
                  <div className="cc-name">{p.nm}</div>
                  <div className="cc-rarity">{RARITY_NAMES[r]}</div>
                  {count > 1 && <div className="cc-count">×{count}</div>}
                </div>
              );
            })}
          </div>
          <div style={{ padding: 16, textAlign: 'center', display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-gold" onClick={() => setScreen('select')}>返回開包</button>
            <button className="btn btn-outline" onClick={resetCollection} style={{ color: '#F44', borderColor: '#F44' }}>🗑️ 重置收藏</button>
          </div>
        </div>
      )}

      {/* ===== POPUP ===== */}
      {popupCard && (
        <div className="popup-overlay" onClick={() => setPopupCard(null)}>
          <div onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="popup-card">
              <button className="popup-close" onClick={() => setPopupCard(null)}>✕</button>
              <TcgCard card={popupCard} size="large" interactive />
            </div>
            <div className="popup-card-info">
              <div className="popup-card-name">{popupCard.nm}</div>
              <div className="popup-card-rarity">{RARITY_NAMES[popupCard.rarity]}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
