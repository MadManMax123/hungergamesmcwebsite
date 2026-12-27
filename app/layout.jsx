import { Jersey_10, Outfit, VT323 } from 'next/font/google';
import Fx, { Nav } from '@/components/Fx';
import Motion from '@/components/Motion';
import './globals.css';

const head = Jersey_10({ weight: '400', subsets: ['latin'], variable: '--head' });
const body = Outfit({ subsets: ['latin'], variable: '--body' });
const mono = VT323({ weight: '400', subsets: ['latin'], variable: '--mono' });

export const metadata = { title: 'The Hunger Games | Capitol Control System', description: 'Panem Broadcast Network' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Fx />
        <Motion />
        <Nav />
        <main>{children}</main>
        <footer>CAPITOL CONTROL SYSTEM · PANEM // EST. 01 · MAY THE ODDS BE EVER IN YOUR FAVOUR<br />
          Fan-made event site. Minecraft textures © Mojang.</footer>
      </body>
    </html>
  );
}
