import Table from '@/components/Table';

export default function Admin() {
  return <>
    <p className="tag">RESTRICTED // OPERATORS ONLY</p><h1>Gamemakers</h1>
    <p className="sub">In game, only operators can use /hg. <code>/hg menu</code> opens a button menu for running the Games, including reviving players, placing chests and starting events.</p>
    <h2>Commands</h2>
    <Table head={['Command', 'Effect']} rows={[
      ['/hg menu', 'Button menu for most of what is below'],
      ['/hg start · skip · status', 'Start the Games, jump a window, show live info'],
      ['/hg revive <player>', 'Heal and return a tribute to the centre'],
      ['/hg district set <player> <name>', 'Set a district (up to 16 characters)'],
      ['/hg fog · eruption · bane · curse · bounty · arrowshower · freezingpoint', 'Start an event (bounty: 4 per Games)'],
      ['/hg cancel', 'Stop the running event'],
      ['/hg test', '10 second test event'],
      ['/hg swarm [x y z] <0-4>', 'Swarm with that Protection level, near a player or at a point'],
      ['/hg swarm clear', 'Remove all swarm mobs'],
      ['/hg drop real <red|green|purple> <x y z> [map]', 'Supply drop, optionally with a Treasure Map'],
      ['/hg drop fake <tier> <x y z>', 'Trap drop'],
      ['/hg codechest add [waxed] · remove · refill', 'Manage code chests'],
      ['/hg cornucopia add · remove · refill', 'Manage cornucopia chests'],
      ['/hg supermap', 'Admin map of all tributes in main survival'],
      ['/hg supermap list', 'Player coordinates'],
      ['/hg raincharge [player] [count]', 'Give Rain Charges'],
      ['/hg soniccharge [player] [count]', 'Give Sonic Charges'],
      ['/hg stasisblock [player] [count]', 'Give Stasis Blocks'],
      ['/hg fumecharge', 'Give yourself a Fume Charge'],
      ['/redeem <code>', 'Player command for a 32 character code'],
    ].map(([c, e]) => [<code key={c}>{c}</code>, e])} />
    <h2>Menu only</h2>
    <ul><li>Start or stop Mockingjay.</li><li>Spawn 15 test phantoms.</li></ul>
    <h2>Server notes</h2>
    <ul><li>Tournament state is saved and survives restarts.</li><li>config/hungergames.properties holds redeem_url and codes_url.</li><li>Without codes_url, codes come from config/hungergames_codes.txt, each used once.</li></ul>
  </>;
}
