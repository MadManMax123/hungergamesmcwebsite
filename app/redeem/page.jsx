'use client';
import { useEffect, useState } from 'react';

/* eslint-disable @next/next/no-img-element */
const GOOD = [
  ['speed', 'Speed II', '2:00'],
  ['strength', 'Strength', '2:00'],
  ['regeneration', 'Regeneration II', '1:00'],
  ['resistance', 'Resistance', '2:00'],
  ['absorption', 'Absorption III', '2:00'],
  ['haste', 'Haste II', '3:00'],
  ['jump_boost', 'Jump Boost II', '2:00'],
  ['fire_resistance', 'Fire Resistance', '3:00'],
  ['night_vision', 'Night Vision', '5:00'],
];
const BAD = [
  ['slowness', 'Slowness II', '1:00'],
  ['weakness', 'Weakness', '1:30'],
  ['blindness', 'Blindness', '0:15'],
  ['hunger', 'Hunger II', '1:00'],
  ['nausea', 'Nausea', '0:20'],
  ['mining_fatigue', 'Mining Fatigue II', '1:30'],
  ['poison', 'Poison', '0:10'],
  ['glowing', 'Glowing', '2:00'],
];

function Effects({ title, kind, list }) {
  return <div className={`card effects ${kind}`}><h3>{title}</h3>
    {list.map(([icon, name, time], i) => <div className="effect" key={icon} style={{ animationDelay: `${i * 60}ms` }}>
      <span className="slot"><img src={`/icons/fx_${icon}.png`} alt="" /></span>
      <b>{name}</b><time>{time}</time>
    </div>)}
  </div>;
}

export default function Redeem() {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  const [typed, setTyped] = useState(0);
  const [log, setLog] = useState([]);
  useEffect(() => {
    if (!result?.key) return;
    setTyped(0);
    const id = setInterval(() => setTyped((t) => t + 1), 35);
    return () => clearInterval(id);
  }, [result]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setResult(null); setLog((l) => [`> ${code.toUpperCase()} transmitted`, ...l].slice(0, 5));
    await new Promise((r) => setTimeout(r, 1200));
    try {
      const res = await fetch('/api/redeem', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) });
      setResult(await res.json());
    } catch {
      setResult({ error: 'Transmission failed. Try again.' });
    }
    setBusy(false);
  }

  return <>
    <p className="tag">SECURE TERMINAL</p><h1>Code terminal</h1>
    <p className="sub">Enter the code from your paper. The Capitol returns a 32 character key. Use it in game with <code>/redeem</code> for a random blessing or curse.</p>
    <form onSubmit={submit}>
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="ENTER CODE" aria-label="Code" maxLength={40} required />
      <button disabled={busy}>Transmit</button>
    </form>
    <div aria-live="polite">
      {busy && <div className="scanning" />}
      {result?.error && <p className="output">{result.error}</p>}
      {result?.key && <div className="output">
        <p className="tag">DEMO OUTPUT — NOT A REAL KEY</p>
        <p><code className="key">/redeem {result.key.slice(0, typed)}<span className="caret">█</span></code></p>
        <button type="button" onClick={() => navigator.clipboard?.writeText(`/redeem ${result.key}`)}>Copy</button>
      </div>}
    </div>
    <h2>Possible outcomes</h2>
    <p className="sub">Each code works once. The effect is picked at random.</p>
    <div className="grid">
      <Effects title="Blessings" kind="good" list={GOOD} />
      <Effects title="Curses" kind="bad" list={BAD} />
    </div>
    <h2>Possible outcomes</h2>
    <p className="sub">Each code works once. The effect is picked at random.</p>
    <div className="grid">
      <Effects title="Blessings" kind="good" list={GOOD} />
      <Effects title="Curses" kind="bad" list={BAD} />
    </div>
    <div className="log">{log.map((l, i) => <p key={i}>{l}</p>)}</div>
  </>;
}
