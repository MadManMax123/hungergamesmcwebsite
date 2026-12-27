'use client';
import { useEffect, useRef, useState } from 'react';
import { GAMEMAKERS } from '@/data/gamemakers';

function Skin({ name, role, skin }) {
  const canvas = useRef(null);
  const [url, setUrl] = useState(skin);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!url) return;
    let viewer, gone = false;
    (async () => {
      try {
        const s = await import('skinview3d');
        if (gone) return;
        viewer = new s.SkinViewer({ canvas: canvas.current, width: 200, height: 280 });
        viewer.animation = new s.WalkingAnimation();
        viewer.animation.speed = 0.6;
        viewer.controls.enableZoom = false;
        await viewer.loadSkin(url);
        setError('');
      } catch { setError('That skin could not be loaded.'); }
    })();
    return () => { gone = true; viewer?.dispose(); };
  }, [url]);

  return <div className="card gm">
    {url ? <canvas key={url} ref={canvas} aria-label={`${name}'s skin`} /> : <div className="noskin">?</div>}
    <h3>{name}</h3><p>{role}</p>
    <label className="chip">Preview a skin<input type="file" accept="image/png" hidden
      onChange={(e) => { const f = e.target.files[0]; if (f) setUrl(URL.createObjectURL(f)); }} /></label>
    {error && <p role="alert">{error}</p>}
  </div>;
}

export default function Credits() {
  return <>
    <h1>Gamemakers</h1>
    <p className="sub">The people running the Games. Drag a model to turn it. Previews are only visible to you.</p>
    <div className="grid">{GAMEMAKERS.map((g) => <Skin key={g.name} {...g} />)}</div>
  </>;
}
