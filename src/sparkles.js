export function spawnSparkles(targetEl, count = 15) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ['#FFD700', '#FF6EC7', '#7B68EE', '#00CED1', '#FFF'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle';
    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 90;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const size = 2 + Math.random() * 4;

    el.style.cssText = `
      position:fixed;left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;
      background:${colors[i % 5]};border-radius:50%;pointer-events:none;z-index:9999;
      --dx:${dx}px;--dy:${dy}px;
      animation:sparkleAnim ${0.35 + Math.random() * 0.25}s ease-out forwards;
      animation-delay:${Math.random() * 0.08}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}
