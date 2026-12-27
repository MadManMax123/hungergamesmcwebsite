'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Block wipe between pages, spark trail, 3D tilt, magnetic buttons, click bursts and parallax. */
export default function Motion() {
  const path = usePathname();
  const canvas = useRef(null);
  const [wiped, setWiped] = useState(null); // the page whose wipe has finished

  // Always remove the tiles, even if the browser never runs the animation.
  useEffect(() => {
    const done = setTimeout(() => setWiped(path), 1400);
    return () => clearTimeout(done);
  }, [path]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = canvas.current, g = c.getContext('2d');
    let frame, bits = [], tilted, pulled;
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    const spark = (x, y, n, power) => {
      for (let i = 0; i < n; i++) bits.push({ x, y, vx: (Math.random() - .5) * power, vy: (Math.random() - .7) * power, life: 1, size: 3 + Math.random() * 4, hue: Math.random() < .7 ? 42 : 354 });
      if (bits.length > 300) bits = bits.slice(-300);
    };
    const draw = () => {
      g.clearRect(0, 0, c.width, c.height);
      bits = bits.filter((b) => (b.life -= .025) > 0);
      for (const b of bits) {
        b.x += b.vx; b.y += b.vy; b.vy += .12;
        g.fillStyle = `hsla(${b.hue},90%,62%,${b.life})`;
        g.fillRect(b.x, b.y, b.size * b.life, b.size * b.life);
      }
      frame = requestAnimationFrame(draw);
    };
    const reset = (el) => { if (el) el.style.transform = ''; };
    const move = (e) => {
      if (e.pointerType === 'touch') return;
      const root = document.documentElement.style;
      root.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
      root.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
      if (Math.random() < .25) spark(e.clientX, e.clientY, 1, 1.5);
      const card = e.target.closest?.('.card:not(.sim):not(.picked):not(.address):not(.effects)');
      if (card !== tilted) { reset(tilted); tilted = card; }
      if (card) {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-6px) scale(1.02)`;
      }
      const btn = e.target.closest?.('.btn');
      if (btn !== pulled) { reset(pulled); pulled = btn; }
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      }
    };
    const burst = (e) => spark(e.clientX, e.clientY, 28, 9);
    size(); draw();
    addEventListener('resize', size); addEventListener('pointermove', move); addEventListener('pointerdown', burst);
    return () => {
      cancelAnimationFrame(frame); reset(tilted); reset(pulled);
      removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', burst);
    };
  }, []);

  return <>
    <div className="aurora" aria-hidden="true" />
    <canvas ref={canvas} className="sparks" aria-hidden="true" />
    {wiped !== path && <div className="wipe" key={path} aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--d': (i % 8) + Math.floor(i / 8) }} />)}</div>}
  </>;
}
