'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [['/', 'Broadcast'], ['/schedule', 'Schedule'], ['/arena', 'Arena'], ['/events', 'Events'],
  ['/items', 'Armoury'], ['/loot', 'Loot'], ['/map', 'Map'], ['/credits', 'Credits'], ['/admin', 'Gamemakers'], ['/redeem', 'Terminal']];
const BOOT = ['ESTABLISHING CAPITOL UPLINK', 'LOADING ARENA TELEMETRY', 'TRIBUTE REGISTRY SYNCED', 'ACCESS GRANTED'];
const NEWS = ['BORDER CLOSES TO 200 AT 11:00 ON DAY 4', 'CORNUCOPIA REFILLS AT 09:00 AND 21:00', 'NIGHT DEATHS DO NOT ELIMINATE',
  'PURPLE CRATES CARRY THE FINEST SPOILS', 'THE FALLEN APPEAR IN THE SKY AT 21:00', 'MAY THE ODDS BE EVER IN YOUR FAVOUR'];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return <header>
    <div className="bar">
      <span className="live"><span className="pulse" />PANEM BROADCAST NETWORK // LIVE</span>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
    </div>
    <nav className={open ? 'open' : ''}>{NAV.map(([href, label]) =>
      <Link key={href} href={href} className={path === href ? 'active' : ''}>{label}</Link>)}</nav>
    <div className="ticker" aria-hidden="true"><div>{[...NEWS, ...NEWS].map((n, i) => <span key={i}>◆ {n}</span>)}</div></div>
  </header>;
}

/** Boot screen, rising embers, scroll reveal and the spotlight that follows the pointer over cards. */
export default function Fx() {
  const canvas = useRef(null);
  const path = usePathname();
  const [line, setLine] = useState(0);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setLine((l) => l + 1), 350);
    const done = setTimeout(() => setBooting(false), 1700);
    return () => { clearInterval(id); clearTimeout(done); };
  }, []);

  useEffect(() => {
    const c = canvas.current, g = c.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size();
    const embers = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, v: .0004 + Math.random() * .0012, p: Math.random() * 6 }));
    const draw = (t) => {
      g.clearRect(0, 0, c.width, c.height);
      for (const e of embers) {
        e.y -= e.v; if (e.y < 0) e.y = 1;
        g.fillStyle = `rgba(${e.r > 2.4 ? '201,164,76' : '220,60,50'},${.25 + .3 * Math.sin(t / 500 + e.p)})`;
        g.fillRect(e.x * c.width + Math.sin(t / 900 + e.p) * 14, e.y * c.height, e.r, e.r);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    addEventListener('resize', size);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); };
  }, []);

  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), { threshold: .08 });
    const watch = () => document.querySelectorAll('main .card:not(.in), main h2:not(.in), main .scroll:not(.in)')
      .forEach((el) => { el.classList.add('reveal'); seen.observe(el); });
    watch();
    const changes = new MutationObserver(watch);
    changes.observe(document.body, { childList: true, subtree: true });
    const glow = (e) => {
      const card = e.target.closest?.('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    addEventListener('pointermove', glow);
    return () => { seen.disconnect(); changes.disconnect(); removeEventListener('pointermove', glow); };
  }, [path]);

  return <>
    <canvas ref={canvas} className="embers" aria-hidden="true" />
    {booting && <div className="boot" onClick={() => setBooting(false)}>
      <div className="reticle" />
      {BOOT.slice(0, line + 1).map((b) => <p key={b}>&gt; {b}</p>)}
      <div className="scanning" />
    </div>}
  </>;
}
