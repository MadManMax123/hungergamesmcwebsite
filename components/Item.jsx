'use client';
import { useEffect, useRef, useState } from 'react';
/* eslint-disable @next/next/no-img-element */
// Icons are stored in public/icons (vanilla) and public/pack (server resource pack).
export function local(name) {
  let n = name.toLowerCase().replace(/ o[’'] /, ' o ');
  if (n.includes('potion of')) n = 'potion';
  else if (n.endsWith('armor trim') || n === 'netherite upgrade') n += ' smithing template';
  return `/icons/${n.replaceAll(' ', '_')}.png`;
}

/** Falls back to a lettered tile if the image cannot load. */
export function Icon({ name, src, big }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const cls = big ? 'icon big' : 'icon';
  if (failed) return <span className={`${cls} tile`} role="img" aria-label={name} title={name}>{name[0]}</span>;
  return <img ref={ref} className={cls} src={src ? `/pack/${src}.png` : local(name)} alt={name} title={name} onError={() => setFailed(true)} />;
}

export function Items({ list }) {
  return <div className="items">{list.map((entry) => {
    const [label, icon = label] = entry.split('|');
    const custom = icon.startsWith('@');
    const [title, ...rest] = label.split(': ');
    const note = rest.join(': ');
    return <div className="item" key={entry}>
      <Icon name={custom ? label : icon} src={custom ? icon.slice(1) : undefined} />
      <span>{title}{note && <small className="ench">{note}</small>}</span></div>;
  })}</div>;
}
