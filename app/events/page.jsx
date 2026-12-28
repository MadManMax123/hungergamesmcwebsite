'use client';
import { useState } from 'react';
import { Icon, Items } from '@/components/Item';
import Table from '@/components/Table';

const EVENTS = [
  ['Supply drop', 'supply_icon_red', ['A crate descends by parachute over 120 seconds, with warnings at 60, 30 and 10 seconds.', 'Lands within about 20 blocks of the announced point, under a coloured beam.', 'Red is common (unenchanted diamond armour), green is rarer (enchanted diamond armour), purple is the best (netherite armour only). Rare items have a 5% chance.', 'A beacon and coloured glass mark the crate. Every real one holds an Echo Shard.', 'Opening or mining the crate ends the beam.']],
  ['Fake supply drop', 'supply_icon_purple', ['Looks exactly like a real drop.', 'Holds only 3 dirt. Two seconds after it is opened or mined: fire, or 3 TNT.']],
  ['Mob swarm', null, ['30 mobs including 2 endermen. No timer; several can run at once.', 'Zombies, husks, skeletons, spiders, cave spiders, witches, wolves, vindicators, evokers and pillagers.', 'Protection 0 to 4. Armed mobs gain enchants at 2 and above. All gear has Curse of Vanishing.', 'Tributes within 20 blocks of the spawn get a Totem of Undying.', 'Each mob wears 0 to 3 pieces of diamond or netherite armour. Half of the non-pillagers that can carry a weapon do.', 'Witches and evokers never share a swarm. Swarm mobs cannot hurt each other.'], 'Zombie Spawn Egg'],
  ['Fog', 'event_fog', ['Darkness, eerie sounds, and no natural regeneration.']],
  ['Volcanic eruption', null, ['Red sky, falling fireballs, random lava and nether mobs.', 'Lava and mobs are cleared when it ends.'], 'Lava Bucket'],
  ['Arrow shower', null, ['A volley falls every quarter second within 30 blocks of players.', '10% spawn primed TNT, 10% start fires, the rest are plain hits.', 'Every impact gives players within 6 blocks a random bad effect (slowness, weakness, nausea, blindness, mining fatigue, hunger) for 10 seconds.', 'Keep moving or get under a roof. Fires and arrows are cleared when it ends.'], 'Spectral Arrow'],
  ['Freezing point', null, ['A blizzard ices the arena and strays appear.', 'Find shelter: after 15 seconds exposed you start to freeze.', 'The ice melts when it ends.'], 'Snowball'],
  ['Bounty', null, ['A random tribute is marked. Their position (within 50 blocks) is broadcast every 30 seconds.', 'Killer earns a Protection III diamond chestplate and helmet.', 'At most 4 per Games.'], 'Diamond Chestplate'],
  ['Bane', 'event_bane', ['A red dusk sky settles over the arena.', 'Many more hostile mobs appear, each with 40 health (double).', 'Held tools and worn armour wear out fast (1 durability per armour piece every 2 seconds).', 'Golden apples (both kinds) deal 3 hearts of damage 70% of the time.', 'Netherite armour deals 1 heart every 10 seconds.', 'Random tributes are thrown across the map every 1.5 to 3 minutes.', 'Runs until the Gamemakers stop it.']],
  ['Curse of vanishing', 'event_curse', ['Lasts 1 minute. Every 20 seconds one random hotbar item of each tribute is destroyed.']],
  ['Mockingjay', 'mockingjay_effect', ['Black wings and flight for every living tribute. Sprint to boost.', 'Wings can disappear without warning, for under 3 minutes.']],
];

const KIND = { 'Supply drop': 'Loot', 'Fake supply drop': 'Trap', 'Mob swarm': 'Combat', 'Arrow shower': 'Hazard', 'Freezing point': 'Hazard', Fog: 'Hazard', 'Volcanic eruption': 'Hazard',
  Bounty: 'Combat', Bane: 'Hazard', 'Curse of vanishing': 'Hazard', Mockingjay: 'Boon' };

export default function Events() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  return <>
    <p className="tag">GAMEMAKER INTERVENTIONS</p><h1>Events</h1>
    <p className="sub">Timed events run one at a time, only during main survival; extra requests queue. Swarms run separately.</p>
    <div className="chips">{['All', 'Loot', 'Trap', 'Combat', 'Hazard', 'Boon'].map((k) =>
      <button key={k} className={filter === k ? 'chip sel' : 'chip'} onClick={() => setFilter(k)}>{k}</button>)}</div>
    <div className="grid">
      {EVENTS.filter(([n]) => filter === 'All' || KIND[n] === filter).map(([name, src, list, vanilla]) =>
        <button className={`card event ${KIND[name]} ${open === name ? 'open' : ''}`} key={name} aria-expanded={open === name} onClick={() => setOpen(open === name ? null : name)}>
          <span className="badge">{KIND[name]}</span>
          <Icon name={vanilla || name} src={src} big /><h3>{name}</h3>
          <div className="more"><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <span className="arrow">{open === name ? 'CLOSE ▲' : 'DECLASSIFY ▼'}</span>
        </button>)}
    </div>
    <h2>Swarm weapons</h2>
    <Table head={['Mob', 'Weapon', 'One random enchantment']} rows={[
      ['Zombie', 'Iron sword (sometimes)', 'Sharpness III, Fire Aspect I or Looting II'],
      ['Pillager', 'Crossbow (always)', 'Quick Charge II or Multishot'],
      ['Vindicator', 'Iron axe (sometimes)', 'Sharpness III or Efficiency III'],
      ['Skeleton', 'Bow (sometimes)', 'Power III or Flame'],
    ]} />
    <h2>Swarm armour</h2>
    <Items list={['Diamond armour|Diamond Chestplate', 'Netherite armour|Netherite Chestplate']} />
  </>;
}
