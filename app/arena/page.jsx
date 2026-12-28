/* eslint-disable @next/next/no-img-element */
import Timeline from '@/components/Timeline';
const RULES = [
  ['Starting placement', ['At the start of main survival, tributes are spaced equally on a ring 1750 blocks from the centre.']],
  ['World border', ['A square of side 4100 centred at X -1029, Z 1404, closing to 200 by 3:00 PM on Day 2.', 'It shrinks during main survival over 6 hours, at 650 blocks of diameter per hour.', 'You are warned within 20 blocks. Rejoin outside it and you are moved 5 blocks inside.']],
  ['Orientation', ['Adventure mode: explore the whole arena freely. No world border, PvP or damage (void and /kill still work).', 'No breaking, placing, containers, item use, pickups or entity interaction (doors, trapdoors and fence gates still open).', 'Mob griefing is off and food stays full. You start at X 762, Y -48, Z -823.']],
  ['Elimination', ['Die to anything during main survival and you are out. Your items drop and a cannon sounds.', 'Eliminated tributes become spectators. Gamemakers can revive them at the centre.']],
  ['Kill trophies', ['Your victim’s head floats above you for 10 minutes, up to 5 at once. They vanish if you fall or leave.']],
  ['Districts', ['Gamemakers assign districts, shown in the tab list and chat. They are labels only.']],
  ['Mobs', ['Mobs are immune to fire and lava and cannot hurt you during orientation.']],
  ['Portals', ['The Nether and End are closed at all times.', 'Entering the Nether during main survival sends you 3 blocks inside the border edge; during orientation or lobby you return to spawn.']],
  ['Status board', ['A floating board at the arena centre during main survival.']],
  ['Chests', ['Breaking a code, cornucopia or supply chest never drops the chest itself.']],
  ['Border grid', ['The border shows as a hexagonal grid from the server resource pack. If you cannot see it, enable the pack.']],
  ['Damage', ['Orientation: no damage.', 'Main survival: PvP and mob damage are on.']],
  ['Respawning', ['Main survival respawn is at X -1029, Y -25, Z 1404. Eliminated tributes appear just above it in spectator mode.']],
  ['Kill feed', ['Eliminations show on screen. At the end of the Games up to 12 of the fallen appear in the sky for one minute.']],
  ['On screen', ['A boss bar counts down the current window and titles announce each new one.', 'The status board shows phase, time left, alive, eliminated, border size, event and swarms.', 'Pop-ups tell you about Mockingjay and sealed portals.']],
  ['Crafting limits', ['Copper chests and trapped chests cannot be crafted.']],
  ['Winning', ['The Games end at 3:00 PM on Day 2, or earlier when only one tribute is left.']],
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
