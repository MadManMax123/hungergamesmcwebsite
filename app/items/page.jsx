import { Icon } from '@/components/Item';

const _ = null;
const ITEMS = [
  { name: 'Rain Charge', src: 'rain_charge', ench: 'Trident: Riptide III', text: ['Calls rain for 5 minutes and gives a Riptide III trident. Using another restarts the timer.', 'Also found in purple drops and cornucopia chests.'],
    grid: ['Echo Shard', 'Echo Shard', 'Echo Shard', _, 'Diamond', _, _, 'Water Bucket', _] },
  { name: 'Sonic Charge', src: 'sonic_charge', text: ['Throw it: a Warden’s sonic shriek hits everything within 5 blocks of impact, except you.', 'Deals up to 5 hearts.', 'Shapeless recipe.'],
    grid: ['Echo Shard', 'Fire Charge', _, _, _, _, _, _, _] },
  { name: 'Fume Charge', src: 'fume_charge', text: ['Releases a toxic cloud spreading from 8 to 60 blocks wide over 1 minute. It lasts 2 minutes.', '1 heart every 2 seconds plus nausea. It can kill you too. No damage during orientation.'],
    grid: ['Spider Eye', 'Gunpowder', 'Spider Eye', 'Gunpowder', 'Slimeball', 'Gunpowder', 'Spider Eye', 'Gunpowder', 'Spider Eye'] },
  { name: 'Stasis Block', src: 'stasis_block', text: ['Place it, crouch and throw an ender pearl into it to receive a Stasis Rod.', 'Reel in to teleport there; the block breaks and returns a pearl.', 'Break it by hand and the pearl’s owner is teleported. With no pearl inside, it explodes like TNT.', 'Explosions can destroy it (cobblestone resistance).'],
    grid: ['Obsidian', _, 'Obsidian', _, 'Ender Pearl', _, 'Obsidian', _, 'Obsidian'] },
  { name: 'Totem of Undying', src: 'totem_of_undying', text: ['Works as normal, with a custom look. One is issued when main survival begins.'],
    grid: ['Amethyst Shard', 'Amethyst Shard', 'Amethyst Shard', _, 'Ender Pearl', _, 'Gold Nugget', 'Gold Nugget', 'Gold Nugget'] },
  { name: 'Mockingjay Wings', src: 'elytra', text: ['Granted only during the Mockingjay event. Cannot be crafted.'] },
  { name: 'Treasure Map', vanilla: 'Map', text: ['Rarely inside a supply crate. A red X marks the crate.', 'After the crate is opened, tributes in the map area show live for 20 minutes.'] },
  { name: 'Code paper', vanilla: 'Paper', text: ['Found in code chests. Enter it in the code terminal.'] },
  { name: 'Code chest', src: 'code_chest_icon', text: ['Oxidized copper chest with a spinning marker. Refills when main survival starts, then every real hour.'] },
  { name: 'Cornucopia chest', src: 'cornucopia_icon', text: ['Gold chest with the best loot. Refills when main survival starts.'] },
];

export default function CustomItems() {
  return <>
    <p className="tag">ARMOURY</p><h1>Custom items</h1>
    <div className="grid" style={{ marginTop: 20 }}>
      {ITEMS.map((i) => <div className="card" key={i.name}>
        <Icon name={i.vanilla || i.name} src={i.src} big /><h3>{i.name}</h3>
        {i.ench && <small className="ench">{i.ench}</small>}
        {i.text.map((t) => <p key={t}>{t}</p>)}
        {i.grid && <div className="recipe">{i.grid.map((g, k) => <div className="slot" key={k}>{g && <Icon name={g} />}</div>)}</div>}
      </div>)}
    </div>
  </>;
}
