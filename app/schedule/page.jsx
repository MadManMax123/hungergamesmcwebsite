import Table from '@/components/Table';
import Timeline from '@/components/Timeline';

export default function Schedule() {
  return <>
    <p className="tag">TIMELINE</p><h1>Schedule</h1>
    <p className="sub">Times are tournament time. The moment the Games start counts as 9:00 AM on Day 1.</p>
    <h2>Live simulator</h2>
    <Timeline />
    <h2>Windows</h2>
    <Table head={['Window', 'Time', 'PvP', 'Border']} rows={[
      ['Orientation', 'Day 1, 9:00 to 11:10 AM', <span key="p" className="badge">No damage</span>, 'Explore the arena. No border'],
      ['Main survival 1', 'Day 1, 11:10 AM to 10:00 PM', <span key="p" className="badge on">PvP on</span>, 'Shrinking'],
      ['Night 1', '10:00 PM to Day 2, 9:00 AM', <span key="p" className="badge on">PvP on</span>, 'Holds at about 3012'],
      ['Main survival 2', 'Day 2, 9:00 AM to 10:00 PM', <span key="p" className="badge on">PvP on</span>, 'Shrinking'],
      ['Night 2', '10:00 PM to Day 3, 9:00 AM', <span key="p" className="badge on">PvP on</span>, 'Holds at about 1706'],
      ['Main survival 3', 'Day 3, 9:00 AM to 10:00 PM', <span key="p" className="badge on">PvP on</span>, 'Shrinking'],
      ['Night 3', '10:00 PM to Day 4, 9:00 AM', <span key="p" className="badge on">PvP on</span>, 'Holds at about 401'],
      ['Final phase', 'Day 4, 9:00 to 11:00 AM', <span key="p" className="badge on">PvP on</span>, 'Closes to 200'],
    ]} />
    <h2>Daily beats</h2>
    <ul>
      <li>You receive a Totem of Undying before each main survival window.</li>
      <li>Cornucopia chests refill at 9:00 AM and 9:00 PM.</li>
      <li>Code chests refill every real hour, each with a random armour trim</li>
      <li>9:00 PM: the fallen are listed in chat and their faces appear in the sky for one minute.</li>
      <li>15 phantoms arrive over each night.</li>
      <li>Main survival starts at daybreak and holds at day. Night ramps to midnight.</li>
    </ul>
  </>;
}
