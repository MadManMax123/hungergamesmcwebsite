import Link from 'next/link';
import Count from '@/components/Count';
import { Icon } from '@/components/Item';
import Join from '@/components/Join';

const DOORS = [['/schedule', 'Timeline', 'Scrub through all 22 hours.', 'Clock'], ['/arena', 'The arena', 'Watch the border close.', 'Compass'],
  ['/events', 'Events', 'What the Gamemakers can do to you.', 'TNT'], ['/items', 'Armoury', 'Custom items and recipes.', '@rain_charge'],
  ['/loot', 'Loot', 'Search every chest.', '@cornucopia_icon'], ['/redeem', 'Code terminal', 'Blessing or curse?', 'Paper']];

export default function Home() {
  return <>
    <section className="hero">
      <div className="radar" aria-hidden="true"><i /><i /><i /></div>
      <p className="tag">CAPITOL CONTROL SYSTEM // TRANSMISSION 01</p>
      <div className="orbit" aria-hidden="true">{['netherite_sword', 'bow', 'golden_apple', 'totem_of_undying', 'trident', 'mace', 'ender_pearl', 'diamond'].map((n, i) => <img key={n} src={`/icons/${n}.png`} alt="" style={{ '--i': i }} />)}</div>
      <h1 className="title" aria-label="The Hunger Games">{'The Hunger Games'.split(' ').map((w, j) => <span className="word" key={w} aria-hidden="true">{[...w].map((c, i) => <span key={i} style={{ '--i': j * 5 + i }}>{c}</span>)}</span>)}</h1>
      <p className="motto">May the odds be ever in your favour</p>
      <div className="cta"><Link className="btn" href="/schedule">Enter the arena</Link><a className="btn" href="#join">Join the server</a><Link className="btn ghost" href="/redeem">Redeem a code</Link></div>
    </section>
    <div className="stats">
      {[[40, 'Tributes'], [22, 'Hours'], [4100, 'Starting border'], [200, 'Final border']].map(([n, l]) =>
        <div className="card stat" key={l}><b><Count to={n} /></b>{l}</div>)}
    </div>
    <h2>Access channels</h2>
    <div className="grid">
      {DOORS.map(([href, title, text, icon]) => <Link className="card door" href={href} key={href}>
        <Icon name={icon.startsWith('@') ? title : icon} src={icon.startsWith('@') ? icon.slice(1) : undefined} big />
        <h3>{title}</h3><p>{text}</p><span className="arrow">OPEN →</span>
      </Link>)}
    </div>
    <Join />
  </>;
}
