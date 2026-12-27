/* eslint-disable @next/next/no-img-element */
import Timeline from '@/components/Timeline';
const RULES = [
  ['Starting placement', ['At the start of main survival 1, tributes are spaced equally on a ring 1750 blocks from the centre.', 'Later windows do not move you.']],
  ['World border', ['A square of side 4100 centred at X -1029, Z 1404, closing to 200 by 11:00 AM on Day 4.', 'It shrinks only during main survival and the final phase, about 100 blocks an hour.', 'You are warned within 20 blocks. Rejoin outside it and you are moved 5 blocks inside.']],
  ['Orientation', ['Explore the whole arena freely. There is no world border, PvP or damage (the void still kills).', 'You start at the centre. The border appears when main survival starts.']],
  ['Elimination', ['Die to anything during main survival or the final phase and you are out. Your items drop and a cannon sounds.', 'Eliminated tributes become spectators. Gamemakers can revive them at the centre.', 'Night deaths do not eliminate you.']],
  ['Nights', ['PvP and all damage stay on, from players and mobs.', 'Night deaths do not eliminate you. The border holds still.', 'The Nether is open.']],
  ['Kill trophies', ['Your victim’s head floats above you for 10 minutes, up to 5 at once. They vanish if you fall or leave.']],
  ['Districts', ['Gamemakers assign districts, shown in the tab list and chat. They are labels only.']],
  ['Mobs', ['Mobs are immune to fire and lava and cannot hurt you during orientation.']],
  ['Portals', ['The Nether is open only at night. Outside that you are sent to the edge of the arena.', 'The End is sealed.']],
  ['Status board', ['A floating board at the arena centre during main survival.']],
  ['Chests', ['Breaking a code, cornucopia or supply chest never drops the chest itself.']],
  ['Border grid', ['The border shows as a hexagonal grid from the server resource pack. If you cannot see it, enable the pack.']],
  ['Damage', ['Orientation: no damage.', 'PvP hurts in main survival, at night and in the final phase. Mobs can hurt you from main survival onwards.']],
  ['Respawning', ['After a night death you return to the centre. Eliminated tributes appear just above it.']],
  ['Kill feed', ['Eliminations show on screen. At 9 PM up to 12 of the fallen appear in the sky.']],
  ['On screen', ['A boss bar counts down the current window and titles announce each new one.', 'The status board shows phase, time left, alive, eliminated, border size, event and swarms.', 'Pop-ups tell you about Mockingjay and sealed portals.']],
  ['Crafting limits', ['Copper chests and trapped chests cannot be crafted.']],
  ['Winning', ['The Games end at 11:00 AM on Day 4, or earlier when only one tribute is left.']],
];

export default function Arena() {
  return <>
    <p className="tag">FIELD MANUAL</p><h1>Arena &amp; rules</h1>
    <img src="/pack/border.png" alt="Hex world border texture" width="160" height="160" />
    <h2>Border simulator</h2>
    <Timeline />
    <h2>Rules</h2>
    <div className="grid" style={{ marginTop: 20 }}>
      {RULES.map(([t, list]) => <div className="card" key={t}><h3>{t}</h3><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
    </div>
  </>;
}
