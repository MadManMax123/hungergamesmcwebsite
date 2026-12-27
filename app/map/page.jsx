'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { MAP, PLACES, MINOR, TOWERS } from '@/data/map';

const { x: CX, z: CZ } = MAP.centre;
const LISTS = { 'Major builds': PLACES, 'Minor builds': MINOR, Watchtowers: TOWERS };
const HOME = { x: CX, z: CZ, w: 4600 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const zoomed = (v, f) => ({ ...v, w: clamp(v.w * f, 200, 6000) });

export default function ArenaMap() {
  const svg = useRef(null);
  const drag = useRef(null);
  const [v, setV] = useState(HOME);
  const [at, setAt] = useState(null);
  const [pick, setPick] = useState(null);
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('Major builds');
  const go = (p) => { setPick(p); setV({ x: p.x, z: p.z, w: 900 }); svg.current.scrollIntoView({ behavior: 'smooth', block: 'center' }); };

  useEffect(() => {
    const el = svg.current;
    const wheel = (e) => { e.preventDefault(); setV((o) => zoomed(o, e.deltaY > 0 ? 1.15 : 1 / 1.15)); };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  function move(e) {
    const m = svg.current.getScreenCTM();
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    setAt([Math.round(p.x), Math.round(p.y)]);
    if (!drag.current) return;
    const dx = (e.clientX - drag.current[0]) / m.a, dz = (e.clientY - drag.current[1]) / m.d;
    drag.current = [e.clientX, e.clientY];
    setV((o) => ({ ...o, x: clamp(o.x - dx, CX - 2500, CX + 2500), z: clamp(o.z - dz, CZ - 2500, CZ + 2500) }));
  }
  const stop = () => { drag.current = null; };
  const px = v.w / 600; // keeps labels and markers a steady size
  const square = (s) => ({ x: CX - s / 2, y: CZ - s / 2, width: s, height: s });

  return <>
    <h1>Arena map</h1>
    <p className="sub">Drag to move, scroll or use the buttons to zoom. North is up.</p>
    <div className="chips">
      <button className="chip" onClick={() => setV((o) => zoomed(o, 1 / 1.4))}>Zoom in</button>
      <button className="chip" onClick={() => setV((o) => zoomed(o, 1.4))}>Zoom out</button>
      <button className="chip" onClick={() => setV(HOME)}>Reset</button>
    </div>
    <svg ref={svg} className="worldmap" viewBox={`${v.x - v.w / 2} ${v.z - v.w / 2} ${v.w} ${v.w}`}
      onPointerDown={(e) => { drag.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
      <defs><pattern id="grid" width="256" height="256" patternUnits="userSpaceOnUse">
        <rect width="256" height="256" fill="#35502a" /><rect width="128" height="128" fill="#3b5a2e" /><rect x="128" y="128" width="128" height="128" fill="#3b5a2e" />
      </pattern></defs>
      <rect x={CX - 6000} y={CZ - 6000} width="12000" height="12000" fill="url(#grid)" />
      {MAP.image && <image href={MAP.image} {...square(MAP.size)} style={{ imageRendering: 'pixelated' }} />}
      <rect {...square(4100)} fill="none" stroke="#3fd8ff" strokeWidth={3 * px} />
      <rect {...square(200)} fill="none" stroke="#ff4d43" strokeWidth={2 * px} />
      {[...MINOR, ...TOWERS].map((p) => {
        const tower = p.id.startsWith('WT'), on = pick?.id === p.id, r = 5 * px;
        return <g key={p.id} className="marker" onPointerDown={(e) => { e.stopPropagation(); setPick(p); }}>
          <title>{p.name}</title>
          {tower ? <path d={`M${p.x} ${p.z - r * 1.4}l${r * 1.4} ${r * 1.4}l${-r * 1.4} ${r * 1.4}l${-r * 1.4} ${-r * 1.4}z`} fill={on ? '#fff' : '#cfcfcf'} stroke="#000" strokeWidth={2 * px} />
            : <circle cx={p.x} cy={p.z} r={r} fill={on ? '#fff' : '#3fd8ff'} stroke="#000" strokeWidth={2 * px} />}
          {on && <text x={p.x} y={p.z + 28 * px} textAnchor="middle" fontSize={18 * px} fill="#fff" stroke="#000" strokeWidth={4 * px} paintOrder="stroke">{p.name}</text>}
        </g>;
      })}
      {PLACES.map((p) => <g key={p.id} className="marker" onPointerDown={(e) => { e.stopPropagation(); setPick(p); }}>
        <title>{p.name}</title>
        <rect x={p.x - 6 * px} y={p.z - 6 * px} width={12 * px} height={12 * px} fill={pick?.id === p.id ? '#fff' : '#ffd84a'} stroke="#000" strokeWidth={2 * px} />
        {pick?.id === p.id && <text x={p.x} y={p.z + 28 * px} textAnchor="middle" fontSize={18 * px} fill="#fff" stroke="#000" strokeWidth={4 * px} paintOrder="stroke">{p.name}</text>}
      </g>)}
    </svg>
    <p><code>{at ? `X ${at[0]}  Z ${at[1]}` : `Centre X ${CX}  Z ${CZ}`}</code> · Blue line: starting border. Red: final size. Yellow: major builds. Cyan: minor builds. Grey diamonds: watchtowers.</p>
    {pick && <div className="card picked">
      {typeof pick.id === 'number' && <img src={`/builds/${pick.id}.png`} alt={pick.name} />}
      <div><h3>{pick.id}. {pick.name}</h3><code>X {pick.x}  Z {pick.z}</code>{pick.about && <p>{pick.about}.</p>}</div>
    </div>}
    <h2>Locations</h2>
    <div className="chips">{Object.entries(LISTS).map(([name, list]) =>
      <button key={name} className={`chip ${tab === name ? 'sel' : ''}`} onClick={() => setTab(name)}>{name} ({list.length})</button>)}</div>
    <input className="search" placeholder="Search by name" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search locations" />
    <div className="builds">{LISTS[tab].filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).map((p) =>
      <button className="build" key={p.id} onClick={() => go(p)}>
        {typeof p.id === 'number' && <img src={`/builds/${p.id}.png`} alt="" loading="lazy" />}
        <b>{p.id}. {p.name}</b><code>{p.x}, {p.z}</code>
      </button>)}</div>
  </>;
}
