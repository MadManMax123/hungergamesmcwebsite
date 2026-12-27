'use client';
import { useEffect, useState } from 'react';

// minutes from 9:00 AM Day 1: name, start, end, pvp
export const WINDOWS = [['Orientation', 0, 130, false], ['Main survival 1', 130, 780, true], ['Night 1', 780, 1440, false],
  ['Main survival 2', 1440, 2220, true], ['Night 2', 2220, 2880, false], ['Main survival 3', 2880, 3660, true],
  ['Night 3', 3660, 4320, false], ['Final phase', 4320, 4440, true]];
export const clock = (m) => {
  const t = m + 540;
  return `DAY ${Math.floor(t / 1440) + 1} · ${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
const SHRINK = WINDOWS.filter((w) => w[3]);
const TOTAL = SHRINK.reduce((s, w) => s + w[2] - w[1], 0);
export const borderAt = (m) => {
  const done = SHRINK.reduce((s, w) => s + Math.max(0, Math.min(w[2], m) - w[1]), 0);
  return Math.round(4100 - 3900 * done / TOTAL);
};

export default function Timeline() {
  const [m, setM] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setM((v) => (v >= 4440 ? 0 : v + 20)), 50);
    return () => clearInterval(id);
  }, [play]);
  const now = WINDOWS.find((w) => m >= w[1] && m < w[2]);
  const d = borderAt(m);
  const open = m < 130; // orientation has no border

  return <div className={`card sim ${now?.[3] ? 'danger' : ''}`}>
    <div className="readout">
      <div><small>TIME</small><b>{clock(m)}</b></div>
      <div><small>WINDOW</small><b>{now ? now[0] : 'Ended'}</b></div>
      <div><small>PVP</small><b className={now && (now[3] || now[0].startsWith('Night')) ? 'on' : 'off'}>{now && (now[3] || now[0].startsWith('Night')) ? 'LIVE' : 'OFF'}</b></div>
      <div><small>BORDER</small><b>{open ? 'NONE' : d}</b></div>
    </div>
    <div className="segments">{WINDOWS.map((w) => <button key={w[0]} title={w[0]} style={{ flexGrow: w[2] - w[1] }}
      className={`${w[3] ? 'pvp' : ''} ${now === w ? 'sel' : ''}`} onClick={() => { setPlay(false); setM(w[1]); }} />)}</div>
    <input type="range" min="0" max="4440" step="10" value={m} aria-label="Tournament time" onChange={(e) => { setPlay(false); setM(+e.target.value); }} />
    <div className="map"><div style={{ width: `${d / 41}%`, height: `${d / 41}%`, borderStyle: open ? 'dashed' : undefined, opacity: open ? 0.4 : 1 }}><span>{open ? 'No border' : `${d} × ${d}`}</span></div></div>
    <button className="btn" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play the Games'}</button>
  </div>;
}
