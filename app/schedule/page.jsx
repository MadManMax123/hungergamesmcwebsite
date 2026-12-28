import Table from '@/components/Table';
import Timeline from '@/components/Timeline';

export default function Schedule() {
  return <>
    <p className="tag">TIMELINE</p><h1>Schedule</h1>
    <p className="sub">Times are tournament time. The moment the Games start counts as 5:00 PM on Day 1.</p>
    <h2>Live simulator</h2>
    <Timeline />
    <h2>Windows</h2>
    <Table head={['Window', 'Time', 'PvP', 'Border']} rows={[
      ['Orientation', 'Day 1, 5:00 PM to Day 2, 9:00 AM', <span key="p" className="badge">No damage</span>, 'Adventure mode, explore freely. No border'],
      ['Main survival', 'Day 2, 9:00 AM to 3:00 PM', <span key="p" className="badge on">PvP on</span>, 'Closes from 4100 to 200 (650/hr)'],
      ['Ended', 'Day 2, 3:00 PM', <span key="p" className="badge">Off</span>, 'Holds at 200 (or earlier if 1 tribute remains)'],
    ]} />
    <h2>Key beats</h2>
    <ul>
      <li>When main survival begins, all inventories, armour, offhand and ender chests are cleared, and every living tribute receives a Totem of Undying.</li>
      <li>Code chests and cornucopia chests refill when main survival starts. No codes are pulled during orientation.</li>
      <li>Code chests refill every real hour during main survival, each with a random armour trim.</li>
      <li>At the end of the tournament, the fallen are listed in chat and their faces appear in the sky for one minute.</li>
      <li>Main survival starts at daybreak and holds at day. Night windows and phantom spawns have been removed.</li>
    </ul>
  </>;
}
