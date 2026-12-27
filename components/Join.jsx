'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SERVER } from '@/data/server';

export default function Join() {
  const [msg, setMsg] = useState('Copy address');
  async function copy() {
    try { await navigator.clipboard.writeText(SERVER.address); setMsg('Copied!'); }
    catch { setMsg('Select and copy it'); }
  }
  const K = ({ children }) => <span className="key">{children}</span>;
  const steps = [
    ['Get the right version', <>You need Minecraft Java <K>{SERVER.version}</K>. In the launcher open <K>Installations</K>, choose <K>New installation</K>, pick the version and press <K>Play</K>. No mods needed.</>],
    ['Add the server', <>Choose <K>Multiplayer</K>, then <K>Add Server</K>. Paste the address above into <K>Server Address</K> and press <K>Done</K>.</>],
    ['Accept the resource pack', <>Join and accept the pack. It is required. Declined it? Select the server, press <K>Edit</K> and set <K>Server Resource Packs</K> to <K>Enabled</K>.</>],
    ['Attend orientation', <>Explore the arena freely. There is no border, damage or PvP until main survival starts.</>],
  ];
  const errors = [
    ['Outdated server / client', 'You are on the wrong version.'],
    ['Can’t connect to server', 'Check the address for typos, and that the server is running.'],
    ['No hexagon grid on the border', 'Enable the resource pack as in step 3, and turn off any shaders.'],
    ['Missing icons or textures', 'Enable the resource pack, as in step 3.'],
    ['You are not white-listed', 'Ask a Gamemaker to add your username.'],
  ];
  return <section id="join">
    <h2>Join the Games</h2>
    <div className="card address">
      <span>Server address</span>
      <b>{SERVER.address ?? 'Coming soon'}</b>
      {SERVER.address && <button className="chip" onClick={copy}>{msg}</button>}
      {SERVER.discord && <a className="chip" href={SERVER.discord}>Join the Discord</a>}
    </div>
    <ol className="steps">{steps.map(([t, d]) => <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    <h2>Trouble joining?</h2>
    <div className="errors">{errors.map(([t, d]) => <div className="tooltip" key={t}><b>{t}</b><span>{d}</span></div>)}</div>
    <nav className="next" aria-label="Read next">
      <Link className="btn" href="/schedule">Schedule</Link><Link className="btn" href="/arena">Arena rules</Link><Link className="btn" href="/map">Map</Link>
    </nav>
  </section>;
}
