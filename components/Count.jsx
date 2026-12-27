'use client';
import { useEffect, useState } from 'react';

export default function Count({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame; const start = performance.now();
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - start - 1500) / 1400));
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return n;
}
