import React, { useRef, useCallback } from 'react';
import { ENERGY_COLORS, HOLO_RARITIES, cardImg, sprite } from './data.js';

/**
 * TcgCard — Shows the REAL card image from pokemontcg.io
 * with holographic overlay effects for rare cards.
 * 
 * Props:
 *   card — { id, nm, ty, hp, rarity, ... }
 *   size — 'small' | 'large'
 *   interactive — enable 3D tilt on mouse move (large only)
 */
export default function TcgCard({ card, size = 'small', interactive = false }) {
  const ref = useRef(null);
  const isHolo = HOLO_RARITIES.includes(card.rarity);
  const imgUrl = cardImg(card.id);
  const sizeClass = size === 'large' ? 'tcg-lg' : 'tcg-sm';

  // 3D tilt for interactive mode
  const handleMove = useCallback((e) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 20;
    const rotX = (0.5 - y) * 12;
    ref.current.style.transform = `perspective(600px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;

    // Move holo shine
    const sheen = ref.current.querySelector('.holo-shine-overlay');
    if (sheen) {
      sheen.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.25), transparent 65%)`;
    }
  }, [interactive]);

  const handleLeave = useCallback(() => {
    if (!interactive || !ref.current) return;
    ref.current.style.transform = '';
    const sheen = ref.current.querySelector('.holo-shine-overlay');
    if (sheen) {
      sheen.style.background = '';
    }
  }, [interactive]);

  const rarityClass = isHolo ? `rarity-${card.rarity.toLowerCase()}` : '';

  // If we have a real card image, show it
  if (imgUrl) {
    return (
      <div
        ref={ref}
        className={`tcg-card-real ${sizeClass} ${rarityClass} ${interactive ? 'tcg-interactive' : ''}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <img
          className="tcg-real-img"
          src={imgUrl}
          alt={card.nm}
          loading="lazy"
          draggable={false}
          onError={(e) => {
            // Fallback: show sprite-based card front
            e.target.style.display = 'none';
            const fb = e.target.parentNode.querySelector('.tcg-fallback');
            if (fb) fb.style.display = 'flex';
          }}
        />
        {/* Fallback if image fails */}
        <div className="tcg-fallback" style={{ display: 'none' }}>
          <img src={sprite(card.id)} alt={card.nm} className="tcg-fallback-sprite" />
          <div className="tcg-fallback-name">{card.nm}</div>
        </div>
        {/* Holo overlay for rare cards */}
        {isHolo && (
          <>
            <div className="holo-rainbow-overlay" />
            <div className="holo-shine-overlay" />
            {card.rarity === 'MUR' && <div className="mur-border-overlay" />}
          </>
        )}
      </div>
    );
  }

  // Fallback: simple card design using sprite
  return (
    <div
      ref={ref}
      className={`tcg-card-real ${sizeClass} ${rarityClass} ${interactive ? 'tcg-interactive' : ''}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="tcg-sprite-card" style={{ background: ENERGY_COLORS[card.ty] || '#888' }}>
        <img src={sprite(card.id)} alt={card.nm} className="tcg-sprite-img" draggable={false} />
        <div className="tcg-sprite-info">
          <span className="tcg-sprite-name">{card.nm}</span>
          <span className="tcg-sprite-hp">HP {card.hp}</span>
        </div>
      </div>
      {isHolo && <div className="holo-rainbow-overlay" />}
    </div>
  );
}
